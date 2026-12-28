'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { createBrowserClient } from '@supabase/ssr'
import { toast } from 'sonner'
import { AlertCircle, Clock, Loader2, Plus, Timer, Wallet, CalendarDays } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { vehicles } from '@/lib/supabase'
import StatusBadge from '../bookings/StatusBadge'
import BookingDocumentModal, { type DocKind } from '../bookings/BookingDocumentModal'
import { HOURLY_RATES, HOUR_OPTIONS, hourlyTotal } from '../bookings/hourly'
import type { Booking, BookingStatus } from '../bookings/types'

interface Props {
    initialJobs: Booking[]
    setupNeeded: boolean
}

type Filter = 'upcoming' | 'past' | 'all'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const todayRiyadh = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' })

const EMPTY = {
    customer_name: '', customer_phone: '', customer_email: '',
    pickup_location: '', destination: '',
    pickup_date: '', pickup_time: '09:00',
    vehicle_type: 'Toyota Camry', passengers: '2',
    hours: '4', hourly_rate: String(HOURLY_RATES['Toyota Camry']),
    status: 'confirmed' as BookingStatus,
    special_requests: '', admin_notes: '',
    sendEmail: true,
}

export default function HourlyClient({ initialJobs, setupNeeded }: Props) {
    const supabase = useMemo(() => createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    ), [])

    const [jobs, setJobs] = useState<Booking[]>(initialJobs)
    const [filter, setFilter] = useState<Filter>('upcoming')
    const [createOpen, setCreateOpen] = useState(false)
    const [form, setForm] = useState(EMPTY)
    const [saving, setSaving] = useState(false)
    const [doc, setDoc] = useState<{ booking: Booking; kind: DocKind; auto?: boolean } | null>(null)

    const today = todayRiyadh()
    const month = today.slice(0, 7)

    const visible = useMemo(() => {
        const list = jobs.filter(j =>
            filter === 'all' ? true : filter === 'upcoming' ? j.pickup_date >= today : j.pickup_date < today)
        return filter === 'upcoming'
            ? [...list].sort((a, b) => (a.pickup_date + a.pickup_time).localeCompare(b.pickup_date + b.pickup_time))
            : list
    }, [jobs, filter, today])

    const stats = useMemo(() => {
        const live = jobs.filter(j => j.status !== 'cancelled')
        const thisMonth = live.filter(j => j.pickup_date.startsWith(month))
        return {
            upcoming: live.filter(j => j.pickup_date >= today && j.status !== 'completed').length,
            hoursMonth: thisMonth.reduce((s, j) => s + (Number(j.hours) || 0), 0),
            revenueMonth: thisMonth.reduce((s, j) => s + (Number(j.total_price) || 0), 0),
            unpaid: live.filter(j => j.payment_status !== 'paid' && (j.total_price ?? 0) > 0).length,
        }
    }, [jobs, today, month])

    const set = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) => setForm(f => ({ ...f, [k]: v }))
    const total = hourlyTotal(parseFloat(form.hours), parseFloat(form.hourly_rate))

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!form.customer_name.trim() || !form.customer_phone.trim() || !form.pickup_location.trim() || !form.pickup_date || !form.pickup_time) {
            toast.error('Fill in name, phone, start location, date and start time')
            return
        }
        if (!(parseFloat(form.hours) > 0)) { toast.error('Enter the number of hours'); return }
        const email = form.customer_email.trim()
        if (email && !EMAIL_RE.test(email)) { toast.error('That email address does not look right'); return }

        setSaving(true)
        try {
            const payload = {
                booking_type: 'hourly',
                customer_name: form.customer_name.trim(),
                customer_phone: form.customer_phone.trim(),
                customer_email: email,
                pickup_location: form.pickup_location.trim(),
                destination: form.destination.trim() || 'As directed (hourly hire)',
                pickup_date: form.pickup_date,
                pickup_time: form.pickup_time,
                vehicle_type: form.vehicle_type,
                passengers: Math.max(1, parseInt(form.passengers) || 1),
                luggage: 0,
                hours: parseFloat(form.hours),
                hourly_rate: parseFloat(form.hourly_rate) || null,
                total_price: total || null,
                status: form.status,
                special_requests: form.special_requests.trim() || null,
                admin_notes: form.admin_notes.trim() || null,
            }
            const { data, error } = await supabase.from('bookings').insert([payload]).select().single()
            if (error) throw error
            const job = data as Booking
            setJobs(j => [job, ...j])
            await supabase.from('booking_logs').insert([{ booking_id: job.id, action: 'Hourly job created', details: `${payload.hours} h · ${payload.vehicle_type}` }])
                .then(() => undefined, () => undefined)
            toast.success('Hourly job created', { description: `${job.customer_name} · ${payload.hours} h` })
            setCreateOpen(false)
            setForm(EMPTY)
            // Email the right document straight away when asked.
            if (form.sendEmail && email && (job.status === 'pending' || job.status === 'confirmed')) {
                setDoc({ booking: job, kind: job.status === 'pending' ? 'quotation' : 'confirmation', auto: true })
            }
        } catch (err) {
            toast.error('Could not create the job', { description: err instanceof Error ? err.message : undefined })
        } finally {
            setSaving(false)
        }
    }

    const inputCls = 'bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-600 mt-1'
    const labelCls = 'text-neutral-400 text-xs'
    const selectCls = 'mt-1 w-full h-10 rounded-md bg-neutral-800 border border-neutral-700 text-white text-sm px-3'

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                    <h1 className="text-2xl font-bold flex items-center gap-2"><Timer className="w-6 h-6 text-yellow-400" /> Hourly Jobs</h1>
                    <p className="text-sm text-neutral-500 mt-1">Car with driver by the hour. Quotation, booking, invoice and receipt PDFs work the same as bookings.</p>
                </div>
                <Button onClick={() => setCreateOpen(true)} disabled={setupNeeded} className="w-full sm:w-auto bg-yellow-500 text-black hover:bg-yellow-400 font-bold gap-2">
                    <Plus className="w-4 h-4" /> New hourly job
                </Button>
            </div>

            {setupNeeded && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold">One-time setup needed</p>
                        <p className="text-amber-200/80 mt-1">Run <code className="font-mono">supabase/migrations/20261229_hourly_jobs.sql</code> in the Supabase SQL editor, then reload this page.</p>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                    { label: 'Upcoming jobs', value: String(stats.upcoming), icon: CalendarDays },
                    { label: 'Hours this month', value: `${stats.hoursMonth.toLocaleString()} h`, icon: Clock },
                    { label: 'Value this month', value: `SAR ${stats.revenueMonth.toLocaleString()}`, icon: Wallet },
                    { label: 'Not fully paid', value: String(stats.unpaid), icon: AlertCircle },
                ].map(s => (
                    <div key={s.label} className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                        <div className="flex items-center justify-between text-neutral-500 text-xs">{s.label}<s.icon className="w-4 h-4" /></div>
                        <div className="text-xl font-bold mt-2">{s.value}</div>
                    </div>
                ))}
            </div>

            <div className="flex gap-1.5">
                {(['upcoming', 'past', 'all'] as Filter[]).map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                        className={`h-8 px-3 rounded-lg text-xs font-semibold border capitalize transition-colors ${filter === f ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white'}`}>
                        {f}
                    </button>
                ))}
            </div>

            {/* Mobile: cards */}
            <div className="md:hidden space-y-2">
                {visible.length === 0 && (
                    <div className="rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-8 text-center text-sm text-neutral-500">
                        {setupNeeded ? 'Finish the setup above to start adding hourly jobs.' : `No ${filter === 'all' ? '' : filter + ' '}hourly jobs yet.`}
                    </div>
                )}
                {visible.map(j => (
                    <div key={j.id} className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 space-y-2">
                        <Link href={`/admin/bookings/${j.id}`} className="block">
                            <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                    <div className="font-semibold">{j.customer_name}</div>
                                    <div className="text-xs text-neutral-500">{j.pickup_date} · {(j.pickup_time || '').slice(0, 5)} · {j.hours ? `${j.hours} h` : '—'}</div>
                                    <div className="text-xs text-neutral-500 truncate">{j.vehicle_type} · {j.pickup_location}</div>
                                </div>
                                <div className="text-right shrink-0">
                                    <div className="font-semibold text-green-400">{j.total_price ? `SAR ${j.total_price.toLocaleString()}` : '—'}</div>
                                    <div className="mt-1"><StatusBadge status={j.status} /></div>
                                </div>
                            </div>
                        </Link>
                        <div className="grid grid-cols-4 gap-1">
                            {([['quotation', 'Quote'], ['confirmation', 'Booking'], ['invoice', 'Invoice'], ['receipt', 'Receipt']] as [DocKind, string][]).map(([k, l]) => (
                                <button key={k} onClick={() => setDoc({ booking: j, kind: k })}
                                    className="h-8 rounded-md text-[11px] border border-neutral-700 text-neutral-300 active:border-yellow-500/50 active:text-yellow-400">
                                    {l}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Desktop: table */}
            <div className="hidden md:block rounded-xl border border-neutral-800 bg-neutral-900 overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left text-[11px] uppercase tracking-wider text-neutral-500 border-b border-neutral-800">
                            <th className="px-4 py-3">Date &amp; start</th>
                            <th className="px-4 py-3">Customer</th>
                            <th className="px-4 py-3">Vehicle</th>
                            <th className="px-4 py-3">Hours</th>
                            <th className="px-4 py-3">Total</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Documents</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visible.length === 0 && (
                            <tr><td colSpan={7} className="px-4 py-10 text-center text-neutral-500">
                                {setupNeeded ? 'Finish the setup above to start adding hourly jobs.' : `No ${filter === 'all' ? '' : filter + ' '}hourly jobs yet.`}
                            </td></tr>
                        )}
                        {visible.map(j => (
                            <tr key={j.id} className="border-b border-neutral-800/70 hover:bg-neutral-800/40">
                                <td className="px-4 py-3 whitespace-nowrap">
                                    <Link href={`/admin/bookings/${j.id}`} className="font-semibold hover:text-yellow-400">{j.pickup_date}</Link>
                                    <div className="text-xs text-neutral-500">{(j.pickup_time || '').slice(0, 5)} · {j.pickup_location}</div>
                                </td>
                                <td className="px-4 py-3">
                                    <Link href={`/admin/bookings/${j.id}`} className="hover:text-yellow-400">{j.customer_name}</Link>
                                    <div className="text-xs text-neutral-500">{j.customer_phone}</div>
                                </td>
                                <td className="px-4 py-3 text-neutral-300 whitespace-nowrap">{j.vehicle_type}</td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                    {j.hours ? `${j.hours} h` : '—'}
                                    {j.hourly_rate ? <div className="text-xs text-neutral-500">SAR {j.hourly_rate}/h</div> : null}
                                </td>
                                <td className="px-4 py-3 font-semibold text-green-400 whitespace-nowrap">
                                    {j.total_price ? `SAR ${j.total_price.toLocaleString()}` : '—'}
                                    <div className="text-[10px] font-normal uppercase tracking-wider text-neutral-500">{j.payment_status ?? 'unpaid'}</div>
                                </td>
                                <td className="px-4 py-3"><StatusBadge status={j.status} /></td>
                                <td className="px-4 py-3">
                                    <div className="flex flex-wrap gap-1">
                                        {([['quotation', 'Quote'], ['confirmation', 'Booking'], ['invoice', 'Invoice'], ['receipt', 'Receipt']] as [DocKind, string][]).map(([k, l]) => (
                                            <button key={k} onClick={() => setDoc({ booking: j, kind: k })}
                                                className="h-6 px-2 rounded-md text-[11px] border border-neutral-700 text-neutral-300 hover:border-yellow-500/50 hover:text-yellow-400">
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p className="text-xs text-neutral-600">Open a job to edit details, change status, assign a driver or record payment. Confirmed jobs get the automatic pickup reminder email.</p>

            {/* New hourly job */}
            <Dialog open={createOpen} onOpenChange={o => !o && setCreateOpen(false)}>
                <DialogContent className="w-[calc(100vw-1rem)] max-w-2xl max-h-[calc(100dvh-1rem)] overflow-y-auto overflow-x-hidden overscroll-contain bg-neutral-950 border-neutral-800 text-white p-4 sm:p-6 gap-3 rounded-xl">
                    <DialogHeader>
                        <DialogTitle className="text-white flex items-center gap-2"><Plus className="w-4 h-4 text-yellow-400" /> New hourly job</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleCreate} className="space-y-4 pt-1 [&_input]:min-w-0 [&_textarea]:min-w-0 [&_select]:min-w-0 [&_.grid>*]:min-w-0" noValidate>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div><Label className={labelCls}>Name *</Label>
                                <Input value={form.customer_name} onChange={e => set('customer_name', e.target.value)} className={inputCls} /></div>
                            <div><Label className={labelCls}>Phone / WhatsApp *</Label>
                                <Input value={form.customer_phone} onChange={e => set('customer_phone', e.target.value)} placeholder="+966…" className={inputCls} /></div>
                            <div><Label className={labelCls}>Email</Label>
                                <Input type="email" value={form.customer_email} onChange={e => set('customer_email', e.target.value)} className={inputCls} /></div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div><Label className={labelCls}>Start location *</Label>
                                <Input value={form.pickup_location} onChange={e => set('pickup_location', e.target.value)} placeholder="Hotel / address" className={inputCls} /></div>
                            <div><Label className={labelCls}>Plan / area</Label>
                                <Input value={form.destination} onChange={e => set('destination', e.target.value)} placeholder="e.g. Ziyarat + shopping, Jeddah city" className={inputCls} /></div>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div><Label className={labelCls}>Date *</Label>
                                <Input type="date" value={form.pickup_date} onChange={e => set('pickup_date', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                            <div><Label className={labelCls}>Start time *</Label>
                                <Input type="time" value={form.pickup_time} onChange={e => set('pickup_time', e.target.value)} className={`${inputCls} [color-scheme:dark] appearance-none min-h-10 text-left`} /></div>
                            <div><Label className={labelCls}>Passengers</Label>
                                <Input type="number" min={1} value={form.passengers} onChange={e => set('passengers', e.target.value)} className={inputCls} /></div>
                            <div><Label className={labelCls}>Status</Label>
                                <select value={form.status} onChange={e => set('status', e.target.value as BookingStatus)} className={selectCls}>
                                    <option value="pending">Pending (send quote)</option>
                                    <option value="confirmed">Confirmed</option>
                                </select></div>
                        </div>
                        <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-3 space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div><Label className={labelCls}>Vehicle</Label>
                                    <select value={form.vehicle_type} onChange={e => {
                                        const v = e.target.value
                                        setForm(f => ({ ...f, vehicle_type: v, hourly_rate: HOURLY_RATES[v] ? String(HOURLY_RATES[v]) : f.hourly_rate }))
                                    }} className={selectCls}>
                                        {vehicles.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
                                    </select></div>
                                <div><Label className={labelCls}>Hours *</Label>
                                    <Input type="number" min={1} step={0.5} list="hourly-hours" value={form.hours} onChange={e => set('hours', e.target.value)} className={inputCls} />
                                    <datalist id="hourly-hours">{HOUR_OPTIONS.map(h => <option key={h} value={h} />)}</datalist></div>
                                <div><Label className={labelCls}>Rate per hour (SAR)</Label>
                                    <Input type="number" min={0} value={form.hourly_rate} onChange={e => set('hourly_rate', e.target.value)} className={inputCls} /></div>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-neutral-500">Total = hours × rate</span>
                                <span className="font-bold text-green-400">{total ? `SAR ${total.toLocaleString()}` : '—'}</span>
                            </div>
                            {!HOURLY_RATES[form.vehicle_type] && <p className="text-[11px] text-amber-400">No saved hourly rate for this vehicle — enter one.</p>}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div><Label className={labelCls}>Customer notes</Label>
                                <Textarea rows={2} value={form.special_requests} onChange={e => set('special_requests', e.target.value)} className={inputCls} /></div>
                            <div><Label className={labelCls}>Admin notes (internal)</Label>
                                <Textarea rows={2} value={form.admin_notes} onChange={e => set('admin_notes', e.target.value)} className={inputCls} /></div>
                        </div>
                        <label className="flex items-start gap-2 text-xs text-neutral-300 rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-3">
                            <input type="checkbox" className="mt-0.5" checked={form.sendEmail} onChange={e => set('sendEmail', e.target.checked)} />
                            <span>After saving, email the customer the <strong>{form.status === 'pending' ? 'quotation' : 'booking confirmation'} PDF</strong>{form.customer_email.trim() ? '' : ' (needs an email above)'}.</span>
                        </label>
                        <div className="sticky bottom-0 z-10 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 px-4 sm:px-6 py-3 bg-neutral-950/95 backdrop-blur border-t border-neutral-800 flex gap-2 sm:justify-end">
                            <Button type="button" variant="ghost" onClick={() => setCreateOpen(false)} className="flex-1 sm:flex-none text-neutral-400">Cancel</Button>
                            <Button type="submit" disabled={saving} className="flex-1 sm:flex-none bg-yellow-500 text-black hover:bg-yellow-400 font-bold gap-2">
                                {saving && <Loader2 className="w-4 h-4 animate-spin" />} Create job
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <BookingDocumentModal booking={doc?.booking ?? null} open={!!doc} onClose={() => setDoc(null)}
                kind={doc?.kind ?? 'quotation'} autoSend={!!doc?.auto} />
        </div>
    )
}
