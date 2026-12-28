'use client'

import { useCallback, useRef, useState } from 'react'
import { toast } from 'sonner'
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Booking, BookingStatus, PaymentMethod, PaymentStatus } from './types'
import type { BookingEdit } from './EditBookingModal'
import { METHOD_LABELS, ledgerColumns, type PaymentEntry } from '@/lib/payments'

// Booking actions shared by the bookings list (BookingsClient) and the full
// booking page (BookingPageClient). Each caller decides how a change is
// reflected in its own state through `patch` and `onDuplicated`.
interface Options {
    supabase: SupabaseClient
    /** Current state of a booking, used for rollbacks and status emails. */
    getBooking: (id: string) => Booking | undefined
    /** Apply a partial update to the caller's local state. */
    patch: (id: string, data: Partial<Booking>) => void
    /** Called with the new row after "Duplicate". */
    onDuplicated?: (booking: Booking) => void
}

export function useBookingActions({ supabase, getBooking, patch, onDuplicated }: Options) {
    const [updatingId, setUpdatingId] = useState<string | null>(null)
    // Ref so a second click during an update is ignored without stale closures.
    const updatingRef = useRef<string | null>(null)

    const logAction = useCallback(async (bookingId: string, action: string, details?: string) => {
        try {
            await supabase.from('booking_logs').insert([{ booking_id: bookingId, action, details: details ?? null }])
        } catch { /* silently fail if table not yet created */ }
    }, [supabase])

    const handleStatusChange = useCallback(async (id: string, newStatus: BookingStatus) => {
        const prev = getBooking(id)
        if (!prev || prev.status === newStatus || updatingRef.current) return

        const prevStatus = prev.status

        // Optimistic update
        patch(id, { status: newStatus })
        updatingRef.current = id
        setUpdatingId(id)

        try {
            const { error } = await supabase
                .from('bookings')
                .update({ status: newStatus })
                .eq('id', id)

            if (error) throw error

            toast.success('Status updated', {
                description: `Booking marked as ${newStatus}`,
            })
            logAction(id, `Status changed to ${newStatus}`, `From ${prevStatus}`)

            // Fire status email (non-blocking)
            if (['confirmed', 'cancelled', 'completed'].includes(newStatus)) {
                fetch('/api/admin/send-status-email', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        bookingId: id,
                        status: newStatus,
                        customerEmail: prev.customer_email,
                        customerName: prev.customer_name,
                    }),
                }).catch(() => {})
            }
        } catch {
            // Rollback on failure
            patch(id, { status: prevStatus })
            toast.error('Update failed', { description: 'Could not update booking status' })
        } finally {
            updatingRef.current = null
            setUpdatingId(null)
        }
    }, [supabase, getBooking, patch, logAction])

    const handleDriverAssign = useCallback(async (id: string, driver: string) => {
        try {
            const { error } = await supabase.from('bookings').update({ driver_assigned: driver, status: 'confirmed' }).eq('id', id)
            if (error) throw error
            patch(id, { driver_assigned: driver, status: 'confirmed' })
            toast.success('Driver assigned', { description: `${driver} — status set to Confirmed` })
            logAction(id, `Driver assigned: ${driver}`)
        } catch { toast.error('Failed to assign driver') }
    }, [supabase, patch, logAction])

    const handlePriceUpdate = useCallback(async (id: string, price: number) => {
        try {
            const { error } = await supabase.from('bookings').update({ total_price: price }).eq('id', id)
            if (error) throw error
            patch(id, { total_price: price })
            toast.success('Price updated', { description: `SAR ${price.toLocaleString()}` })
            logAction(id, `Price set to SAR ${price.toLocaleString()}`)
        } catch { toast.error('Failed to update price') }
    }, [supabase, patch, logAction])

    /** Change pickup date/time. Resets the reminder so it goes out again for the new time. */
    const handleScheduleUpdate = useCallback(async (id: string, data: { pickup_date: string; pickup_time: string }): Promise<boolean> => {
        const prev = getBooking(id)
        try {
            const { error } = await supabase.from('bookings')
                .update({ ...data, reminder_sent_at: null })
                .eq('id', id)
            if (error) throw error
            patch(id, data)
            toast.success('Pickup updated', { description: `${data.pickup_date} at ${data.pickup_time}` })
            logAction(id, `Pickup changed to ${data.pickup_date} ${data.pickup_time}`, prev ? `From ${prev.pickup_date} ${prev.pickup_time}` : undefined)
            return true
        } catch {
            toast.error('Failed to update pickup date/time')
            return false
        }
    }, [supabase, getBooking, patch, logAction])

    /** Save edited booking details (only changed fields are passed in). */
    const handleDetailsUpdate = useCallback(async (id: string, data: BookingEdit): Promise<boolean> => {
        const timeChanged = 'pickup_date' in data || 'pickup_time' in data
        try {
            const { error } = await supabase.from('bookings')
                .update(timeChanged ? { ...data, reminder_sent_at: null } : data)
                .eq('id', id)
            if (error) throw error
            patch(id, Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v ?? undefined])) as Partial<Booking>)
            toast.success('Booking updated')
            logAction(id, 'Details edited', Object.keys(data).join(', '))
            return true
        } catch (e) {
            toast.error('Failed to update booking', { description: e instanceof Error ? e.message : undefined })
            return false
        }
    }, [supabase, patch, logAction])

    /** Replace the booking's payment ledger and refresh the summary columns. */
    const handleLedgerSave = useCallback(async (id: string, payments: PaymentEntry[]): Promise<boolean> => {
        const b = getBooking(id)
        const prevCount = b?.payments?.length ?? 0
        const cols = ledgerColumns(b?.total_price, payments)
        try {
            const { error } = await supabase.from('bookings').update(cols).eq('id', id)
            if (error) throw error
            patch(id, { ...cols, payment_method: cols.payment_method ?? undefined } as Partial<Booking>)
            const last = payments[payments.length - 1]
            if (payments.length > prevCount && last) {
                toast.success('Payment recorded', { description: `SAR ${(last.amount + last.vat).toLocaleString()} · ${METHOD_LABELS[last.method]}` })
                logAction(id, `Payment SAR ${(last.amount + last.vat).toLocaleString()} via ${METHOD_LABELS[last.method]}`, last.vat ? `incl. VAT SAR ${last.vat}` : last.note)
            } else {
                toast.success('Payments updated')
                logAction(id, 'Payment removed')
            }
            return true
        } catch (e) {
            const msg = e instanceof Error ? e.message : ''
            toast.error('Failed to save payment', { description: /payments/.test(msg) ? 'Run the payment ledger SQL migration first.' : msg || undefined })
            return false
        }
    }, [supabase, getBooking, patch, logAction])

    const handleNoteSave = useCallback(async (id: string, note: string) => {
        try {
            const { error } = await supabase.from('bookings').update({ admin_notes: note || null }).eq('id', id)
            if (error) throw error
            patch(id, { admin_notes: note || undefined })
            toast.success('Note saved')
        } catch { toast.error('Failed to save note') }
    }, [supabase, patch])

    const handlePaymentUpdate = useCallback(async (id: string, data: { payment_status: PaymentStatus; payment_method?: PaymentMethod; amount_paid?: number }) => {
        try {
            const { error } = await supabase.from('bookings').update(data).eq('id', id)
            if (error) throw error
            patch(id, data)
            toast.success('Payment updated')
            logAction(id, `Payment: ${data.payment_status}${data.payment_method ? ` via ${data.payment_method}` : ''}`, data.amount_paid ? `SAR ${data.amount_paid} paid` : undefined)
        } catch { toast.error('Failed to update payment') }
    }, [supabase, patch, logAction])

    const handleRoundTripUpdate = useCallback(async (id: string, data: { is_round_trip: boolean; return_date?: string; return_time?: string }) => {
        try {
            const { error } = await supabase.from('bookings').update(data).eq('id', id)
            if (error) throw error
            patch(id, data)
            toast.success(data.is_round_trip ? 'Round trip enabled' : 'Set to one-way')
            logAction(id, data.is_round_trip ? `Round trip set — return ${data.return_date} ${data.return_time}` : 'Changed to one-way trip')
        } catch { toast.error('Failed to update trip type') }
    }, [supabase, patch, logAction])

    const handleDuplicate = useCallback(async (booking: Booking) => {
        try {
            const payload = {
                customer_name: booking.customer_name,
                customer_email: booking.customer_email,
                customer_phone: booking.customer_phone,
                pickup_location: booking.pickup_location,
                destination: booking.destination,
                pickup_date: booking.pickup_date,
                pickup_time: booking.pickup_time,
                vehicle_type: booking.vehicle_type,
                passengers: booking.passengers,
                luggage: booking.luggage,
                special_requests: booking.special_requests,
                total_price: booking.total_price,
                is_round_trip: booking.is_round_trip,
                return_date: booking.return_date,
                return_time: booking.return_time,
                ...(booking.booking_type === 'hourly' ? { booking_type: 'hourly', hours: booking.hours, hourly_rate: booking.hourly_rate } : {}),
                status: 'pending' as const,
            }
            const { data, error } = await supabase.from('bookings').insert([payload]).select().single()
            if (error) throw error
            toast.success('Booking duplicated', { description: `New booking for ${booking.customer_name}` })
            if (data) onDuplicated?.(data as Booking)
        } catch { toast.error('Failed to duplicate booking') }
    }, [supabase, onDuplicated])

    const handleResendEmail = useCallback(async (booking: Booking) => {
        try {
            const res = await fetch('/api/admin/send-confirmation-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ booking }),
            })
            if (!res.ok) throw new Error()
            toast.success('Confirmation email sent', { description: booking.customer_email })
        } catch { toast.error('Failed to send email') }
    }, [])

    return {
        updatingId,
        handleStatusChange,
        handleDriverAssign,
        handlePriceUpdate,
        handleScheduleUpdate,
        handleDetailsUpdate,
        handleLedgerSave,
        handleNoteSave,
        handlePaymentUpdate,
        handleRoundTripUpdate,
        handleDuplicate,
        handleResendEmail,
    }
}
