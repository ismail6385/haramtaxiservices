'use client'

import { useEffect, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loader2, Pencil } from 'lucide-react'
import { toast } from 'sonner'
import { vehicles } from '@/lib/supabase'
import { HOURLY_RATES, hourlyTotal } from './hourly'
import type { Booking } from './types'

export type BookingEdit = Partial<Pick<Booking,
    'customer_name' | 'customer_email' | 'customer_phone' | 'pickup_location' | 'destination' |
    'pickup_date' | 'pickup_time' | 'vehicle_type' | 'passengers' | 'luggage' | 'special_requests' |
    'is_round_trip' | 'return_date' | 'return_time' | 'hours' | 'hourly_rate' | 'total_price'>>

interface Props {
    booking: Booking | null
    open: boolean
    onClose: () => void
    /** Saves the changed fields. Resolves true on success. */
    onSave: (id: string, data: BookingEdit) => Promise<boolean>
    /** Called after a successful save when the admin asked to email the updated PDF. */
    onSavedSendUpdate: () => void
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Form = {
    customer_name: string; customer_email: string; customer_phone: string
    pickup_location: string; destination: string; pickup_date: string; pickup_time: string
    vehicle_type: string; passengers: string; luggage: string; special_requests: string
    is_round_trip: boolean; return_date: string; return_time: string
    hours: string; hourly_rate: string
}

function toForm(b: Booking): Form {
    return {
        customer_name: b.customer_name ?? '', customer_email: b.customer_email ?? '', customer_phone: b.customer_phone ?? '',
        pickup_location: b.pickup_location ?? '', destination: b.destination ?? '',
        pickup_date: b.pickup_date ?? '', pickup_time: (b.pickup_time ?? '').slice(0, 5),
        vehicle_type: b.vehicle_type ?? '', passengers: String(b.passengers ?? 1), luggage: String(b.luggage ?? 0),
        special_requests: b.special_requests ?? '',
        is_round_trip: !!b.is_round_trip, return_date: b.return_date ?? '', return_time: (b.return_time ?? '').slice(0, 5),
        hours: b.hours ? String(b.hours) : '', hourly_rate: b.hourly_rate ? String(b.hourly_rate) : '',
    }
}

export default function EditBookingModal({ booking, open, onClose, onSave, onSavedSendUpdate }: Props) {
    const [form, setForm] = useState<Form | null>(null)
    const [saving, setSaving] = useState(false)
    const [sendUpdate, setSendUpdate] = useState(true)
    const [syncPrice, setSyncPrice] = useState(true)

    useEffect(() => {
        if (open && booking) { setForm(toForm(booking)); setSendUpdate(true); setSyncPrice(true) }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, booking?.id])

    if (!booking || !form) return null

    const isHourly = booking.booking_type === 'hourly'
    const isConfirmed = booking.status === 'confirmed'
    const set = <K extends keyof Form>(k: K, v: Form[K]) => setForm(f => (f ? { ...f, [k]: v } : f))
    const calc = hourlyTotal(parseFloat(form.hours), parseFloat(form.hourly_rate))

    const vehicleOptions = vehicles.some(v => v.name === form.vehicle_type) || !form.vehicle_type
        ? vehicles.map(v => v.name)
        : [form.vehicle_type, ...vehicles.map(v => v.name)]

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.pickup_location.trim() || !form.destination.trim() || !form.pickup_date || !form.pickup_time || !form.vehicle_type) {
            toast.error('Fill in name, phone, pickup, drop-off/plan, date, time and vehicle')
            return
        }
        if (form.customer_email.trim() && !EMAIL_RE.test(form.customer_email.trim())) {
            toast.error('That email address does not look right')
            return
        }

        const next: BookingEdit = {
            customer_name: form.customer_name.trim(),
            customer_email: form.customer_email.trim(),
            customer_phone: form.customer_phone.trim(),
            pickup_location: form.pickup_location.trim(),
            destination: form.destination.trim(),
            pickup_date: form.pickup_date,
            pickup_time: form.pickup_time,
            vehicle_type: form.vehicle_type,
            passengers: Math.max(1, parseInt(form.passengers) || 1),
            luggage: Math.max(0, parseInt(form.luggage) || 0),
            special_requests: form.special_requests.trim() || undefined,
        }
        if (isHourly) {
            next.hours = parseFloat(form.hours) || null
            next.hourly_rate = parseFloat(form.hourly_rate) || null
            if (syncPrice && calc) next.total_price = calc
        } else {
            next.is_round_trip = form.is_round_trip
            next.return_date = form.is_round_trip && form.return_date ? form.return_date : undefined
            next.return_time = form.is_round_trip && form.return_time ? form.return_time : undefined
        }

        // Only send what changed.
        const original = toForm(booking)
        const changed: BookingEdit = {}
        for (const [k, v] of Object.entries(next) as [keyof BookingEdit, unknown][]) {
            const before = k === 'total_price' ? booking.total_price
                : k in original ? (original as Record<string, unknown>)[k] : undefined
            const norm = (x: unknown) => (x === undefined || x === null ? '' : String(x))
            if (norm(v) !== norm(before)) (changed as Record<string, unknown>)[k] = v === undefined ? null : v
        }
        if (Object.keys(changed).length === 0) { toast.info('Nothing changed'); onClose(); return }

        setSaving(true)
        const ok = await onSave(booking.id, changed)
        setSaving(false)
        if (!ok) return
        onClose()
        if (isConfirmed && sendUpdate) onSavedSendUpdate()
    }

    const inputCls = 'bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-600 mt-1'
    const labelCls = 'text-neutral-400 text-xs'
    const selectCls = 'mt-1 w-full h-10 rounded-md bg-neutral-800 border border-neutral-700 text-white text-sm px-3'

    return (
        <Dialog open={open} onOpenChange={o => !o && onClose()}>
            <DialogContent className="w-[calc(100vw-1rem)] max-w-2xl max-h-[calc(100dvh-1rem)] overflow-y-auto overflow-x-hidden overscroll-contain bg-neutral-950 border-neutral-800 text-white p-4 sm:p-6 gap-3 rounded-xl">
                <DialogHeader>
                    <DialogTitle className="text-white flex items-center gap-2">
                        <Pencil className="w-4 h-4 text-yellow-400" /> Edit {isHourly ? 'hourly job' : 'booking'} details
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSave} className="space-y-4 pt-1 [&_input]:min-w-0 [&_textarea]:min-w-0 [&_select]:min-w-0 [&_.grid>*]:min-w-0" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div><Label className={labelCls}>Name *</Label>
                            <Input value={form.customer_name} onChange={e => set('customer_name', e.target.value)} className={inputCls} /></div>
                        <div><Label className={labelCls}>Phone / WhatsApp *</Label>
                            <Input value={form.customer_phone} onChange={e => set('customer_phone', e.target.value)} className={inputCls} /></div>
                        <div><Label className={labelCls}>Email</Label>
                            <Input type="email" value={form.customer_email} onChange={e => set('customer_email', e.target.value)} className={inputCls} /></div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div><Label className={labelCls}>{isHourly ? 'Start location *' : 'Pickup location *'}</Label>
                            <Input value={form.pickup_location} onChange={e => set('pickup_location', e.target.value)} className={inputCls} /></div>
                        <div><Label className={labelCls}>{isHourly ? 'Plan / area *' : 'Drop-off *'}</Label>
                            <Input value={form.destination} onChange={e => set('destination', e.target.value)} className={inputCls} /></div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <div><Label className={labelCls}>Date *</Label>
                            <Input type="date" value={form.pickup_date} onChange={e => set('pickup_date', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                        <div><Label className={labelCls}>{isHourly ? 'Start time *' : 'Time *'}</Label>
                            <Input type="time" value={form.pickup_time} onChange={e => set('pickup_time', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                        <div><Label className={labelCls}>Passengers</Label>
                            <Input type="number" min={1} value={form.passengers} onChange={e => set('passengers', e.target.value)} className={inputCls} /></div>
                        <div><Label className={labelCls}>Bags</Label>
                            <Input type="number" min={0} value={form.luggage} onChange={e => set('luggage', e.target.value)} className={inputCls} /></div>
                    </div>

                    <div>
                        <Label className={labelCls}>Vehicle *</Label>
                        <select value={form.vehicle_type} onChange={e => {
                            set('vehicle_type', e.target.value)
                            if (isHourly && !form.hourly_rate && HOURLY_RATES[e.target.value]) set('hourly_rate', String(HOURLY_RATES[e.target.value]))
                        }} className={selectCls}>
                            {!form.vehicle_type && <option value="">Choose…</option>}
                            {vehicleOptions.map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>

                    {isHourly ? (
                        <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-3 space-y-2">
                            <div className="grid grid-cols-2 gap-3">
                                <div><Label className={labelCls}>Hours</Label>
                                    <Input type="number" min={1} step={0.5} value={form.hours} onChange={e => set('hours', e.target.value)} className={inputCls} /></div>
                                <div><Label className={labelCls}>Rate per hour (SAR)</Label>
                                    <Input type="number" min={0} value={form.hourly_rate} onChange={e => set('hourly_rate', e.target.value)} className={inputCls} /></div>
                            </div>
                            <label className="flex items-center gap-2 text-xs text-neutral-300">
                                <input type="checkbox" checked={syncPrice} onChange={e => setSyncPrice(e.target.checked)} />
                                Set price to hours × rate {calc ? <strong className="text-green-400">= SAR {calc.toLocaleString()}</strong> : null}
                            </label>
                        </div>
                    ) : (
                        <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-3 space-y-2">
                            <label className="flex items-center gap-2 text-xs text-neutral-300">
                                <input type="checkbox" checked={form.is_round_trip} onChange={e => set('is_round_trip', e.target.checked)} />
                                Round trip
                            </label>
                            {form.is_round_trip && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div><Label className={labelCls}>Return date</Label>
                                        <Input type="date" value={form.return_date} onChange={e => set('return_date', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                                    <div><Label className={labelCls}>Return time</Label>
                                        <Input type="time" value={form.return_time} onChange={e => set('return_time', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                                </div>
                            )}
                        </div>
                    )}

                    <div><Label className={labelCls}>Customer notes / special requests</Label>
                        <Textarea rows={3} value={form.special_requests} onChange={e => set('special_requests', e.target.value)} className={inputCls} /></div>

                    {isConfirmed && (
                        <label className="flex items-start gap-2 text-xs text-neutral-300 rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-3">
                            <input type="checkbox" className="mt-0.5" checked={sendUpdate} onChange={e => setSendUpdate(e.target.checked)} />
                            <span>Email the <strong>updated booking PDF</strong> to the customer after saving{form.customer_email.trim() ? ` (${form.customer_email.trim()})` : ' — no email on file'}.</span>
                        </label>
                    )}

                    <div className="sticky bottom-0 z-10 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 px-4 sm:px-6 py-3 bg-neutral-950/95 backdrop-blur border-t border-neutral-800 flex gap-2 sm:justify-end">
                        <Button type="button" variant="ghost" onClick={onClose} className="flex-1 sm:flex-none text-neutral-400">Cancel</Button>
                        <Button type="submit" disabled={saving} className="flex-1 sm:flex-none bg-yellow-500 text-black hover:bg-yellow-400 font-bold gap-2">
                            {saving && <Loader2 className="w-4 h-4 animate-spin" />} Save changes
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}
