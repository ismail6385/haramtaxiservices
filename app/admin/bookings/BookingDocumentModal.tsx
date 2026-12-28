'use client'

import { useEffect, useRef, useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Download, Loader2, Send } from 'lucide-react'
import { toast } from 'sonner'
import { downloadPDF, pdfToBase64, renderPDF } from './downloadPDF'
import type { Booking } from './types'
import { METHOD_LABELS, VAT_NUMBER, VAT_RATE, summarize } from '@/lib/payments'

export type DocKind = 'quotation' | 'confirmation' | 'invoice' | 'receipt'

interface Props {
    booking: Booking | null
    open: boolean
    onClose: () => void
    kind: DocKind
    /** Confirmation only: marks the document as an update that replaces an earlier one. */
    revised?: boolean
    /** Generate and email the PDF as soon as the document is on screen. */
    autoSend?: boolean
}

const NAVY = '#001f3f'
const GOLD = '#d4af37'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/


function formatDate(d?: string | null) {
    if (!d) return '—'
    const dt = new Date(`${d}T12:00:00`)
    if (Number.isNaN(dt.getTime())) return d
    return dt.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
}
const formatTime = (t?: string | null) => (t ? t.slice(0, 5) : '—')
const code = (id: string) => id.replace(/-/g, '').slice(0, 8).toUpperCase()
const sar = (n: number) => `SAR ${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`


const META: Record<DocKind, { title: string; prefix: string; file: string }> = {
    quotation: { title: 'Quotation', prefix: 'QT', file: 'Quotation' },
    confirmation: { title: 'Booking Confirmation', prefix: 'BK', file: 'Booking' },
    invoice: { title: 'Invoice', prefix: 'INV', file: 'Invoice' },
    receipt: { title: 'Payment Receipt', prefix: 'RCP', file: 'Receipt' },
}

export default function BookingDocumentModal({ booking, open, onClose, kind, revised = false, autoSend = false }: Props) {
    const ref = useRef<HTMLDivElement>(null)
    const [busy, setBusy] = useState<'download' | 'email' | null>(null)
    const autoSentFor = useRef<string | null>(null)

    const isRevised = kind === 'confirmation' && revised
    const total = booking?.total_price && booking.total_price > 0 ? booking.total_price : 0
    const pay = summarize(booking ?? {})
    const received = pay.received
    const balance = pay.balance
    const vatPct = `${Math.round(VAT_RATE * 100)}%`
    const hasEmail = !!booking && EMAIL_RE.test((booking.customer_email || '').trim())

    const blocker =
        !hasEmail ? 'No valid customer email on this booking.'
            : (kind === 'quotation' || kind === 'invoice') && !total ? 'Set a price on the booking first.'
                : kind === 'receipt' && !received ? 'Record a payment on the Payment tab first.'
                    : null

    const meta = META[kind]
    const docTitle = isRevised ? 'Updated Booking' : meta.title
    const docNo = booking ? `${meta.prefix}-${code(booking.id)}` : ''
    const filename = booking ? `${isRevised ? 'Booking-Updated' : meta.file}-${code(booking.id)}.pdf` : 'document.pdf'

    const handleDownload = async () => {
        if (!ref.current) return
        setBusy('download')
        try { await downloadPDF(ref.current, filename) }
        catch { toast.error('Download failed') }
        setBusy(null)
    }

    const handleEmail = async () => {
        if (!ref.current || !booking || busy) return
        if (blocker) { toast.error(blocker); return }
        setBusy('email')
        try {
            const pdf = await renderPDF(ref.current)
            const res = await fetch('/api/admin/send-document', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bookingId: booking.id, kind, revised: isRevised, pdf: pdfToBase64(pdf) }),
            })
            const json = await res.json().catch(() => ({}))
            if (!res.ok) throw new Error(json.error || 'Email failed')
            toast.success(`${docTitle} emailed`, { description: json.to || booking.customer_email })
        } catch (e) {
            toast.error('Email not sent', { description: e instanceof Error ? e.message : undefined })
        }
        setBusy(null)
    }

    // "Save & email update": send once the updated document has rendered.
    useEffect(() => {
        if (!open) { autoSentFor.current = null; return }
        if (!autoSend || !booking) return
        const key = `${kind}|${booking.id}|${booking.pickup_date}|${booking.pickup_time}`
        if (autoSentFor.current === key) return
        autoSentFor.current = key
        const t = setTimeout(() => { void handleEmail() }, 450)
        return () => clearTimeout(t)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [open, autoSend, kind, booking?.id, booking?.pickup_date, booking?.pickup_time])

    if (!booking) return null

    const isHourly = booking.booking_type === 'hourly'
    const hours = Number(booking.hours) || 0
    const rate = Number(booking.hourly_rate) || 0
    const issued = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

    const rows: [string, string][] = isHourly
        ? [
            ['Service', 'Hourly hire — car with driver'],
            ['Start location', booking.pickup_location],
            ['Plan / area', booking.destination],
            ['Date', formatDate(booking.pickup_date)],
            ['Start time', formatTime(booking.pickup_time)],
            ['Hours booked', hours ? `${hours} hour${hours === 1 ? '' : 's'}` : '—'],
            ...(rate ? [['Rate', `${sar(rate)} per hour`] as [string, string]] : []),
            ['Vehicle', booking.vehicle_type],
            ['Passengers', String(booking.passengers)],
        ]
        : [
            ['Pickup location', booking.pickup_location],
            ['Drop-off', booking.destination],
            ['Pickup date', formatDate(booking.pickup_date)],
            ['Pickup time', formatTime(booking.pickup_time)],
            ['Vehicle', booking.vehicle_type],
            ['Passengers', String(booking.passengers)],
            ['Bags', String(booking.luggage)],
            ...(booking.is_round_trip ? [['Trip type', 'Round trip'] as [string, string]] : []),
            ...(booking.return_date ? [['Return', `${formatDate(booking.return_date)}${booking.return_time ? ' at ' + formatTime(booking.return_time) : ''}`] as [string, string]] : []),
        ]
    if ((kind === 'confirmation' || kind === 'receipt') && booking.driver_assigned) rows.push(['Driver', booking.driver_assigned])

    const lineDescription = isHourly
        ? `Hourly hire · ${booking.vehicle_type} · ${formatDate(booking.pickup_date)} from ${formatTime(booking.pickup_time)}`
        : `Private transfer · ${booking.pickup_location} → ${booking.destination} · ${formatDate(booking.pickup_date)} at ${formatTime(booking.pickup_time)} · ${booking.vehicle_type}${booking.is_round_trip ? ' · round trip' : ''}`
    const lineQty = isHourly && hours && rate ? `${hours} h × ${sar(rate)}` : '1 trip'

    const payNote = total
        ? `Cash or bank transfer: ${sar(total)}. Card, online or POS: ${vatPct} VAT is added (${sar(Math.round(total * (1 + VAT_RATE) * 100) / 100)}).`
        : `Cash and bank transfer carry no VAT. Card, online or POS payments: ${vatPct} VAT is added.`
    const notes: Record<DocKind, string[]> = {
        quotation: [
            isHourly ? 'The price is for the vehicle with driver for the hours shown. Extra hours are charged at the hourly rate.' : 'The price is for the whole vehicle, in Saudi Riyal, for the trip described above.',
            'Nothing is booked until you accept this quotation and we confirm it.',
            'If the date, time, route, stops or vehicle change, the price may change — we will send a new quotation.',
            payNote,
        ],
        confirmation: [
            'Please check the date, time and pickup point above.',
            'Be ready at the pickup point a few minutes early.',
            'Flight, hotel or plans changed? Message us on WhatsApp with your reference as soon as you can.',
            payNote,
        ],
        invoice: [
            `Please quote reference #${code(booking.id)} with your payment.`,
            payNote,
        ],
        receipt: [
            'Please keep this receipt for your records.',
            'Questions about a payment? Message us on WhatsApp with your reference.',
        ],
    }

    const payBadge = pay.status === 'paid' ? { label: 'PAID', bg: '#16a34a' }
        : pay.status === 'partial' ? { label: 'PART PAID', bg: '#d97706' }
            : { label: 'UNPAID', bg: '#dc2626' }

    const label9: React.CSSProperties = { fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#888' }

    return (
        <Dialog open={open} onOpenChange={o => !o && onClose()}>
            <DialogContent className="inset-0 left-0 top-0 translate-x-0 translate-y-0 w-screen max-w-none h-[100dvh] max-h-none rounded-none sm:rounded-none border-0 content-start overflow-auto bg-neutral-950 text-white p-4 sm:p-8 data-[state=open]:slide-in-from-left-0 data-[state=open]:slide-in-from-top-0 data-[state=closed]:slide-out-to-left-0 data-[state=closed]:slide-out-to-top-0">
                <DialogHeader className="w-full max-w-[210mm] mx-auto flex flex-row flex-wrap items-center justify-between gap-3 pr-8 shrink-0">
                    <div>
                        <DialogTitle className="text-white">{docTitle}</DialogTitle>
                        <p className="text-[11px] text-neutral-500 mt-0.5 font-mono">
                            {filename}{hasEmail ? ` → ${booking.customer_email}` : ''}
                        </p>
                        {blocker && <p className="text-[11px] text-amber-400 mt-1">{blocker}</p>}
                    </div>
                    <div className="flex gap-2">
                        <Button onClick={handleDownload} disabled={!!busy} variant="outline" size="sm"
                            className="gap-2 border-neutral-700 bg-neutral-900 text-white hover:bg-neutral-800 hover:text-white">
                            {busy === 'download' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                            Download PDF
                        </Button>
                        <Button onClick={handleEmail} disabled={!!busy || !!blocker} size="sm"
                            className="bg-yellow-500 text-black hover:bg-yellow-400 font-bold gap-2">
                            {busy === 'email' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                            {busy === 'email' ? 'Sending…' : 'Email to customer'}
                        </Button>
                    </div>
                </DialogHeader>

                {/* A4 document — captured by html2canvas */}
                <div ref={ref} className="mx-auto shrink-0 bg-white text-gray-900 rounded-lg text-sm"
                    style={{ fontFamily: '"Segoe UI", Arial, sans-serif', width: '210mm', minHeight: '297mm', padding: '16mm 18mm', display: 'flex', flexDirection: 'column' }}>

                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: `3px solid ${NAVY}`, paddingBottom: '20px', marginBottom: '22px' }}>
                        <div>
                            <div style={{ fontSize: '28px', fontWeight: 900, color: NAVY, letterSpacing: '-0.5px' }}>
                                Haram<span style={{ color: GOLD }}>Taxi</span> Service
                            </div>
                            <div style={{ fontSize: '11px', color: '#888', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '2px' }}>
                                Taxi &amp; private transfers · Saudi Arabia
                            </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '22px', fontWeight: 800, color: GOLD, letterSpacing: '2px', textTransform: 'uppercase' }}>{docTitle}</div>
                            <div style={{ fontSize: '12px', color: '#555', fontFamily: 'monospace', marginTop: '4px' }}>{docNo}</div>
                            <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>Booking ref #{code(booking.id)}</div>
                            <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>{isRevised ? 'Updated' : 'Date'}: {issued}</div>
                            {(kind === 'invoice' || kind === 'receipt') && (
                                <div style={{ display: 'inline-block', marginTop: '6px', background: payBadge.bg, color: '#fff', fontSize: '10px', fontWeight: 800, letterSpacing: '2px', padding: '3px 10px', borderRadius: '4px' }}>
                                    {payBadge.label}
                                </div>
                            )}
                        </div>
                    </div>

                    {isRevised && (
                        <div style={{ background: '#fff7ed', border: '1px solid #fdba74', borderRadius: '8px', padding: '10px 14px', marginBottom: '18px', fontSize: '12px', color: '#9a3412', fontWeight: 600 }}>
                            This updated confirmation replaces any earlier confirmation for booking #{code(booking.id)}. Please check the details below.
                        </div>
                    )}

                    {/* Parties */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '22px' }}>
                        <div style={{ background: '#f8f9fb', borderLeft: `4px solid ${NAVY}`, padding: '14px 18px', borderRadius: '0 8px 8px 0' }}>
                            <div style={{ ...label9, marginBottom: '6px' }}>
                                {kind === 'quotation' ? 'Quoted to' : kind === 'invoice' ? 'Bill to' : kind === 'receipt' ? 'Received from' : 'Passenger'}
                            </div>
                            <div style={{ fontSize: '15px', fontWeight: 700, color: '#1a1a2e' }}>{booking.customer_name}</div>
                            <div style={{ fontSize: '12px', color: '#555', marginTop: '3px' }}>{booking.customer_phone}</div>
                            <div style={{ fontSize: '12px', color: '#555' }}>{booking.customer_email}</div>
                        </div>
                        <div style={{ background: '#f8f9fb', borderLeft: `4px solid ${GOLD}`, padding: '14px 18px', borderRadius: '0 8px 8px 0' }}>
                            <div style={{ ...label9, marginBottom: '6px' }}>Service provider</div>
                            <div style={{ fontSize: '15px', fontWeight: 700, color: '#1a1a2e' }}>Haram Taxi Service</div>
                            <div style={{ fontSize: '12px', color: '#555', marginTop: '3px' }}>WhatsApp +966 57 580 6733</div>
                            <div style={{ fontSize: '12px', color: '#555' }}>booking@haramtaxiservice.com</div>
                            {VAT_NUMBER && (kind === 'invoice' || kind === 'receipt') && (
                                <div style={{ fontSize: '12px', color: '#555' }}>VAT No. {VAT_NUMBER}</div>
                            )}
                        </div>
                    </div>

                    {kind === 'invoice' || kind === 'receipt' ? (
                        <>
                            {/* Line item */}
                            <div style={{ ...label9, borderBottom: '1px solid #e5e7eb', paddingBottom: '6px', marginBottom: '10px' }}>
                                {kind === 'invoice' ? 'Services' : 'Payment for'}
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '18px', fontSize: '12px' }}>
                                <thead>
                                    <tr style={{ background: NAVY, color: '#fff' }}>
                                        <th style={{ textAlign: 'left', padding: '9px 13px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Description</th>
                                        <th style={{ textAlign: 'left', padding: '9px 13px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', width: '22%' }}>Qty</th>
                                        <th style={{ textAlign: 'right', padding: '9px 13px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', width: '20%' }}>Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td style={{ padding: '11px 13px', color: '#333', borderBottom: '1px solid #f0f0f0', lineHeight: 1.6 }}>{lineDescription}</td>
                                        <td style={{ padding: '11px 13px', color: '#555', borderBottom: '1px solid #f0f0f0' }}>{lineQty}</td>
                                        <td style={{ padding: '11px 13px', borderBottom: '1px solid #f0f0f0', textAlign: 'right', fontWeight: 700, color: '#1a1a2e' }}>{total ? sar(total) : 'TBC'}</td>
                                    </tr>
                                </tbody>
                            </table>

                            {/* Totals */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', marginBottom: '22px' }}>
                                <div style={{ fontSize: '12px', color: '#555', lineHeight: 1.7 }}>
                                    {pay.entries.length > 0 && (
                                        <table style={{ borderCollapse: 'collapse', fontSize: '11.5px', minWidth: '300px' }}>
                                            <thead>
                                                <tr style={{ color: '#888', textAlign: 'left' }}>
                                                    <th style={{ padding: '4px 10px 4px 0', fontWeight: 600 }}>Date</th>
                                                    <th style={{ padding: '4px 10px 4px 0', fontWeight: 600 }}>Method</th>
                                                    <th style={{ padding: '4px 0', fontWeight: 600, textAlign: 'right' }}>Paid</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {pay.entries.map(p => (
                                                    <tr key={p.id} style={{ borderTop: '1px solid #eee' }}>
                                                        <td style={{ padding: '5px 10px 5px 0' }}>{p.date || '—'}</td>
                                                        <td style={{ padding: '5px 10px 5px 0' }}>
                                                            {METHOD_LABELS[p.method]}{p.note ? <span style={{ color: '#999' }}> · {p.note}</span> : null}
                                                            {p.vat ? <div style={{ color: '#999', fontSize: '10.5px' }}>{sar(p.amount)} + VAT {sar(p.vat)}</div> : null}
                                                        </td>
                                                        <td style={{ padding: '5px 0', textAlign: 'right', fontWeight: 600 }}>{sar(p.amount + p.vat)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </div>
                                <div style={{ background: '#f8f9fb', borderRadius: '10px', padding: '16px 20px', minWidth: '250px' }}>
                                    {([
                                        ['Fare', total ? sar(total) : 'TBC'],
                                        ...(pay.vat ? [[`VAT ${vatPct} (card / POS)`, sar(pay.vat)]] : []),
                                        ...(pay.vat ? [['Total charged', sar((total || 0) + pay.vat)]] : []),
                                        ['Paid', sar(received)],
                                    ] as [string, string][]).map(([l, v]) => (
                                        <div key={l} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px' }}>
                                            <span style={{ color: '#666' }}>{l}</span><span style={{ fontWeight: 600 }}>{v}</span>
                                        </div>
                                    ))}
                                    <div style={{ borderTop: `2px solid ${NAVY}`, paddingTop: '8px', display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontWeight: 800, color: NAVY, fontSize: '13px' }}>{kind === 'receipt' ? 'Balance remaining' : 'Balance due'}</span>
                                        <span style={{ fontWeight: 900, color: NAVY, fontSize: '16px' }}>{total ? sar(balance) : 'TBC'}</span>
                                    </div>
                                    {balance > 0 && (
                                        <div style={{ fontSize: '10.5px', color: '#777', marginTop: '6px', textAlign: 'right' }}>
                                            By card / online / POS: {sar(pay.balanceWithVat)} incl. VAT
                                        </div>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Trip table */}
                            <div style={{ ...label9, borderBottom: '1px solid #e5e7eb', paddingBottom: '6px', marginBottom: '10px' }}>
                                {isHourly ? 'Hire details' : 'Trip details'}
                            </div>
                            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '22px', fontSize: '12.5px' }}>
                                <tbody>
                                    {rows.map(([label, value], i) => (
                                        <tr key={label} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                                            <td style={{ padding: '9px 13px', color: '#666', borderBottom: '1px solid #f0f0f0', width: '36%' }}>{label}</td>
                                            <td style={{ padding: '9px 13px', fontWeight: 600, color: '#222', borderBottom: '1px solid #f0f0f0' }}>{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {booking.special_requests && (
                                <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '12px 16px', marginBottom: '20px' }}>
                                    <div style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#92400e', marginBottom: '4px' }}>Notes from the customer</div>
                                    <div style={{ fontSize: '12px', color: '#78350f', whiteSpace: 'pre-line' }}>{booking.special_requests}</div>
                                </div>
                            )}

                            {/* Price */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', marginBottom: '22px' }}>
                                <div style={{ fontSize: '12px', color: '#555', lineHeight: 1.6, maxWidth: '55%' }}>
                                    {kind === 'quotation'
                                        ? <>To accept, reply to our email or message us on WhatsApp <strong>+966 57 580 6733</strong> with reference <strong>#{code(booking.id)}</strong>.</>
                                        : <>Your reference is <strong>#{code(booking.id)}</strong>. Quote it on WhatsApp <strong>+966 57 580 6733</strong> for any change.</>}
                                </div>
                                <div style={{ background: NAVY, color: '#fff', borderRadius: '12px', padding: '18px 28px', textAlign: 'right', minWidth: '220px' }}>
                                    <div style={{ fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginBottom: '6px' }}>
                                        {kind === 'quotation' ? 'Quoted price' : 'Agreed price'}
                                    </div>
                                    {total ? (
                                        <>
                                            <div style={{ fontSize: '30px', fontWeight: 900, color: GOLD }}>{sar(total)}</div>
                                            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', marginTop: '2px' }}>
                                                {isHourly && hours && rate ? `${hours} h × ${sar(rate)}` : 'for the whole vehicle'}
                                            </div>
                                        </>
                                    ) : (
                                        <div style={{ fontSize: '16px', fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>To be confirmed</div>
                                    )}
                                </div>
                            </div>
                        </>
                    )}

                    {/* Notes */}
                    <div style={{ background: '#f8f9fb', borderRadius: '8px', padding: '14px 18px', marginBottom: '22px' }}>
                        <div style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#888', marginBottom: '8px' }}>
                            {kind === 'receipt' ? 'Thank you' : 'Good to know'}
                        </div>
                        <ul style={{ paddingLeft: '16px', margin: 0 }}>
                            {notes[kind].map(t => <li key={t} style={{ fontSize: '11.5px', color: '#555', marginBottom: '4px', lineHeight: 1.5 }}>{t}</li>)}
                        </ul>
                    </div>

                    {/* Footer */}
                    <div style={{ marginTop: 'auto', borderTop: '2px solid #e5e7eb', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: NAVY }}>
                            Haram<span style={{ color: GOLD }}>Taxi</span> Service
                        </div>
                        <div style={{ fontSize: '11px', color: '#999', textAlign: 'right' }}>
                            WhatsApp +966 57 580 6733 · booking@haramtaxiservice.com · haramtaxiservice.com
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
