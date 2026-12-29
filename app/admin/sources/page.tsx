import Link from 'next/link'
import { AlertCircle, MessageCircle, FileText, Phone, CalendarCheck, Globe } from 'lucide-react'
import { supabaseAdmin } from '@/lib/supabase-admin'

export const dynamic = 'force-dynamic'

// /admin is protected by middleware.ts (session required).

type Kind = 'whatsapp_click' | 'quote_form' | 'call_click' | 'booking'
interface Row { kind: Kind; page: string; landing: string | null; source: string; at: string }
interface Counts { whatsapp_click: number; quote_form: number; call_click: number; booking: number; total: number }

const RANGES = [{ d: 7, l: '7 days' }, { d: 30, l: '30 days' }, { d: 90, l: '90 days' }, { d: 0, l: 'All time' }]

function sourceName(referrer: string | null, utm: string | null) {
    if (utm === 'gclid') return 'Google Ads'
    if (utm) return `Campaign: ${utm}`
    if (!referrer) return 'Direct / WhatsApp / app'
    const r = referrer.toLowerCase()
    if (/(^|\.)google\./.test(r)) return 'Google'
    if (/bing\.com/.test(r)) return 'Bing'
    if (/yahoo\.|duckduckgo|yandex|ecosia|brave/.test(r)) return 'Other search'
    if (/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/.test(r)) return 'AI assistant'
    if (/facebook|fb\.|instagram|tiktok|twitter|x\.com|t\.co|snapchat|youtube|linkedin|reddit/.test(r)) return 'Social media'
    return referrer
}

const empty = (): Counts => ({ whatsapp_click: 0, quote_form: 0, call_click: 0, booking: 0, total: 0 })

function group(rows: Row[], key: (r: Row) => string) {
    const m = new Map<string, Counts>()
    for (const r of rows) {
        const k = key(r)
        const c = m.get(k) ?? empty()
        c[r.kind]++
        c.total++
        m.set(k, c)
    }
    return Array.from(m.entries()).sort((a, b) => b[1].booking - a[1].booking || b[1].total - a[1].total)
}

export default async function SourcesPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
    const sp = await searchParams
    const days = RANGES.some(r => String(r.d) === sp.days) ? Number(sp.days) : 30
    const since = days ? new Date(Date.now() - days * 864e5).toISOString() : null

    let setupNeeded = false

    let bq = supabaseAdmin.from('bookings').select('created_at, source_page, landing_page, referrer, utm')
    if (since) bq = bq.gte('created_at', since)
    const bookingsRes = await bq.limit(5000)
    if (bookingsRes.error) {
        if (bookingsRes.error.code === '42703') setupNeeded = true
        else console.error('[sources] bookings:', bookingsRes.error.message)
    }

    let eq = supabaseAdmin.from('site_events').select('created_at, kind, page, landing_page, referrer, utm')
    if (since) eq = eq.gte('created_at', since)
    const eventsRes = await eq.order('created_at', { ascending: false }).limit(20000)
    if (eventsRes.error) {
        if (eventsRes.error.code === '42P01' || eventsRes.error.code === 'PGRST205') setupNeeded = true
        else console.error('[sources] events:', eventsRes.error.message)
    }

    type B = { created_at: string; source_page: string | null; landing_page: string | null; referrer: string | null; utm: string | null }
    type E = { created_at: string; kind: Kind; page: string; landing_page: string | null; referrer: string | null; utm: string | null }
    const bookings = (bookingsRes.data as B[] | null) ?? []
    const events = (eventsRes.data as E[] | null) ?? []

    const tracked = bookings.filter(b => b.source_page)
    const untracked = bookings.length - tracked.length

    const rows: Row[] = [
        ...tracked.map(b => ({ kind: 'booking' as const, page: b.source_page!, landing: b.landing_page, source: sourceName(b.referrer, b.utm), at: b.created_at })),
        ...events.map(e => ({ kind: e.kind, page: e.page, landing: e.landing_page, source: sourceName(e.referrer, e.utm), at: e.created_at })),
    ]

    const totals = rows.reduce((c, r) => { c[r.kind]++; c.total++; return c }, empty())
    const byPage = group(rows, r => r.page)
    const bySource = group(rows, r => r.source)
    const byLanding = group(rows, r => r.landing || '(unknown)')

    const stats = [
        { label: 'Website bookings', value: totals.booking, icon: CalendarCheck, color: 'text-yellow-400' },
        { label: 'WhatsApp clicks', value: totals.whatsapp_click, icon: MessageCircle, color: 'text-green-400' },
        { label: 'Quote forms', value: totals.quote_form, icon: FileText, color: 'text-sky-400' },
        { label: 'Call clicks', value: totals.call_click, icon: Phone, color: 'text-purple-400' },
    ]

    return (
        <div className="space-y-5 text-white">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2"><Globe className="w-6 h-6 text-yellow-400" /> Sources</h1>
                    <p className="text-sm text-neutral-400 mt-1">Which pages and websites bring bookings and WhatsApp enquiries.</p>
                </div>
                <div className="flex gap-1.5 flex-wrap">
                    {RANGES.map(r => (
                        <Link key={r.d} href={`/admin/sources?days=${r.d}`}
                            className={`h-8 px-3 inline-flex items-center rounded-lg text-xs font-semibold border transition-colors ${days === r.d ? 'bg-yellow-500 text-black border-yellow-500' : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white'}`}>
                            {r.l}
                        </Link>
                    ))}
                </div>
            </div>

            {setupNeeded && (
                <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>Tracking is not switched on yet. Run <code className="text-amber-100">supabase/migrations/20261229_booking_sources.sql</code> in the Supabase SQL editor, then data starts collecting from new visits.</div>
                </div>
            )}

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {stats.map(s => (
                    <div key={s.label} className="rounded-xl border border-neutral-800 bg-neutral-900 p-4">
                        <div className="flex items-center gap-2 text-xs text-neutral-400"><s.icon className={`w-4 h-4 ${s.color}`} />{s.label}</div>
                        <div className="text-2xl font-bold mt-1">{s.value}</div>
                    </div>
                ))}
            </div>

            {untracked > 0 && (
                <p className="text-xs text-neutral-500">{untracked} booking{untracked === 1 ? '' : 's'} in this period {untracked === 1 ? 'was' : 'were'} made before tracking started or added by admin, so {untracked === 1 ? 'its' : 'their'} page is unknown and not counted above.</p>
            )}

            <Table title="By page (where the visitor clicked or booked)" rows={byPage} mono />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <Table title="By source (where the visitor came from)" rows={bySource} />
                <Table title="By landing page (first page of the visit)" rows={byLanding} mono />
            </div>

            <p className="text-xs text-neutral-600">
                WhatsApp and call clicks are counted when a visitor taps the button; they are enquiries, not confirmed bookings. &quot;Direct&quot; includes visitors who typed the address, opened a link shared in WhatsApp, or whose browser hid where they came from.
            </p>
        </div>
    )
}

function Table({ title, rows, mono }: { title: string; rows: [string, Counts][]; mono?: boolean }) {
    return (
        <section className="rounded-xl border border-neutral-800 bg-neutral-900 overflow-hidden">
            <h2 className="px-4 py-3 text-sm font-semibold border-b border-neutral-800">{title}</h2>
            {rows.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-neutral-500">No data for this period yet.</div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-[11px] uppercase tracking-wider text-neutral-500 border-b border-neutral-800">
                                <th className="px-4 py-2 font-medium">Name</th>
                                <th className="px-3 py-2 font-medium text-right">Bookings</th>
                                <th className="px-3 py-2 font-medium text-right">WhatsApp</th>
                                <th className="px-3 py-2 font-medium text-right">Quotes</th>
                                <th className="px-3 py-2 font-medium text-right">Calls</th>
                                <th className="px-4 py-2 font-medium text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.slice(0, 50).map(([k, c]) => (
                                <tr key={k} className="border-b border-neutral-800/70 last:border-0 hover:bg-neutral-800/40">
                                    <td className={`px-4 py-2 max-w-[22rem] truncate ${mono ? 'font-mono text-xs text-neutral-300' : ''}`} title={k}>
                                        {mono && k.startsWith('/') ? <a href={k} target="_blank" rel="noreferrer" className="hover:text-yellow-400">{k}</a> : k}
                                    </td>
                                    <td className="px-3 py-2 text-right font-semibold text-yellow-400">{c.booking || '–'}</td>
                                    <td className="px-3 py-2 text-right">{c.whatsapp_click || '–'}</td>
                                    <td className="px-3 py-2 text-right">{c.quote_form || '–'}</td>
                                    <td className="px-3 py-2 text-right">{c.call_click || '–'}</td>
                                    <td className="px-4 py-2 text-right font-semibold">{c.total}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}
