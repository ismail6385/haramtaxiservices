'use client'

import { useCallback, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createBrowserClient } from '@supabase/ssr'
import { ArrowLeft } from 'lucide-react'
import BookingDetailSheet from '../BookingDetailSheet'
import { useBookingActions } from '../useBookingActions'
import type { Booking } from '../types'

interface Props {
    initialBooking: Booking
    /** Other bookings by the same customer, for the history panel. */
    customerBookings: Booking[]
}

export default function BookingPageClient({ initialBooking, customerBookings }: Props) {
    const router = useRouter()
    const [booking, setBooking] = useState<Booking>(initialBooking)
    const bookingRef = useRef(booking)
    bookingRef.current = booking

    const supabase = useMemo(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ), [])

    const getBooking = useCallback(
        (id: string) => (bookingRef.current.id === id ? bookingRef.current : undefined),
        []
    )
    const patch = useCallback((id: string, data: Partial<Booking>) => {
        setBooking((b) => (b.id === id ? ({ ...b, ...data } as Booking) : b))
    }, [])
    // A duplicate is a new booking: open it on its own page.
    const onDuplicated = useCallback((created: Booking) => {
        router.push(`/admin/bookings/${created.id}`)
    }, [router])

    const actions = useBookingActions({ supabase, getBooking, patch, onDuplicated })

    // The detail view filters out the current booking itself.
    const allBookings = useMemo(
        () => [booking, ...customerBookings.filter((b) => b.id !== booking.id)],
        [booking, customerBookings]
    )

    return (
        <div className="text-white space-y-4 max-w-3xl mx-auto">
            <Link
                href="/admin/bookings"
                className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white transition-colors"
            >
                <ArrowLeft className="w-4 h-4" /> All bookings
            </Link>

            <BookingDetailSheet
                variant="page"
                booking={booking}
                onStatusChange={actions.handleStatusChange}
                onDriverAssign={actions.handleDriverAssign}
                onPriceUpdate={actions.handlePriceUpdate}
                onScheduleUpdate={actions.handleScheduleUpdate}
                onDetailsUpdate={actions.handleDetailsUpdate}
                onLedgerSave={actions.handleLedgerSave}
                onNoteSave={actions.handleNoteSave}
                onPaymentUpdate={actions.handlePaymentUpdate}
                onRoundTripUpdate={actions.handleRoundTripUpdate}
                onDuplicate={actions.handleDuplicate}
                onResendEmail={actions.handleResendEmail}
                allBookings={allBookings}
                updatingId={actions.updatingId}
            />
        </div>
    )
}
