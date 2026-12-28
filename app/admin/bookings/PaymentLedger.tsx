'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { FileText, Loader2, Plus, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    METHOD_LABELS, VAT_METHODS, VAT_RATE, ledger, summarize, vatFor,
    type LedgerMethod, type PaymentEntry,
} from '@/lib/payments'
import type { Booking } from './types'
import type { DocKind } from './BookingDocumentModal'

interface Props {
    booking: Booking
    /** Persist the full ledger. Resolves true on success. */
    onSave: (payments: PaymentEntry[]) => Promise<boolean>
    onOpenDoc: (kind: DocKind, autoSend?: boolean) => void
}

const METHODS: LedgerMethod[] = ['cash', 'bank_transfer', 'online', 'pos']
const todayRiyadh = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' })
const sar = (n: number) => `SAR ${n.toLocaleString('en-US', { maximumFractionDigits: 2 })}`
const newId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Date.now()))

export default function PaymentLedger({ booking, onSave, onOpenDoc }: Props) {
    const s = summarize(booking)
    const [method, setMethod] = useState<LedgerMethod>('cash')
    const [amount, setAmount] = useState('')
    const [withVat, setWithVat] = useState(false)
    const [date, setDate] = useState(todayRiyadh())
    const [note, setNote] = useState('')
    const [emailReceipt, setEmailReceipt] = useState(true)
    const [saving, setSaving] = useState(false)

    useEffect(() => { setAmount(''); setNote(''); setMethod('cash'); setWithVat(false); setDate(todayRiyadh()) }, [booking.id])

    const pickMethod = (m: LedgerMethod) => { setMethod(m); setWithVat(VAT_METHODS.includes(m)) }
    const fareAmount = Math.round((parseFloat(amount) || 0) * 100) / 100
    const vat = withVat ? vatFor(fareAmount) : 0
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((booking.customer_email || '').trim())

    const save = async (payments: PaymentEntry[], sendReceipt: boolean) => {
        setSaving(true)
        const ok = await onSave(payments)
        setSaving(false)
        if (ok && sendReceipt) onOpenDoc('receipt', true)
        return ok
    }

    const handleAdd = async () => {
        if (!(fareAmount > 0)) { toast.error('Enter the amount'); return }
        if (s.fare && fareAmount > s.balance + 0.001) {
            toast.error(`More than the balance (${sar(s.balance)})`)
            return
        }
        const entry: PaymentEntry = { id: newId(), date, method, amount: fareAmount, vat, ...(note.trim() ? { note: note.trim() } : {}) }
        // Keep a legacy "recorded earlier" amount as a real entry once the ledger is used.
        const base = ledger(booking).map(p => (p.id === 'legacy' ? { ...p, id: newId() } : p))
        const ok = await save([...base, entry], emailReceipt && hasEmail)
        if (ok) { setAmount(''); setNote('') }
    }

    const handleRemove = async (id: string) => {
        if (!window.confirm('Remove this payment?')) return
        const next = ledger(booking).filter(p => p.id !== id).map(p => (p.id === 'legacy' ? { ...p, id: newId() } : p))
        await save(next, false)
    }

    const fill = (fraction: number) => {
        if (!s.balance) return
        setAmount(String(Math.round(s.balance * fraction * 100) / 100))
    }

    return (
        <div className="p-4 space-y-5">
            {/* Summary */}
            <div className="bg-neutral-800 rounded-xl p-4 space-y-2 border border-neutral-700 text-sm">
                <div className="flex justify-between"><span className="text-neutral-400">Fare (excl. VAT)</span><span className="text-white font-semibold">{s.fare ? sar(s.fare) : 'Price not set'}</span></div>
                <div className="flex justify-between"><span className="text-neutral-400">Paid towards fare</span><span className="text-green-400 font-semibold">{sar(s.paidFare)}</span></div>
                {s.vat > 0 && <div className="flex justify-between"><span className="text-neutral-400">VAT collected (card / POS)</span><span className="text-white font-semibold">{sar(s.vat)}</span></div>}
                <div className="flex justify-between"><span className="text-neutral-400">Total received</span><span className="text-white font-semibold">{sar(s.received)}</span></div>
                <div className="border-t border-neutral-700 pt-2 flex justify-between font-bold">
                    <span className="text-neutral-300">Balance</span>
                    <span className={s.balance > 0 ? 'text-red-400' : 'text-green-400'}>
                        {sar(s.balance)}
                    </span>
                </div>
                {s.balance > 0 && <p className="text-[11px] text-neutral-500">By card / online / POS: {sar(s.balanceWithVat)} incl. {Math.round(VAT_RATE * 100)}% VAT</p>}
                <div className="pt-1">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest border ${s.status === 'paid' ? 'bg-green-500/15 text-green-400 border-green-500/30' : s.status === 'partial' ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30' : 'bg-red-500/15 text-red-400 border-red-500/30'}`}>
                        {s.status === 'partial' ? 'Part paid' : s.status}
                    </span>
                </div>
            </div>

            {/* Payments list */}
            <div>
                <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider mb-2">Payments</p>
                {s.entries.length === 0 ? (
                    <p className="text-xs text-neutral-600">No payments recorded yet.</p>
                ) : (
                    <div className="space-y-1.5">
                        {s.entries.map(p => (
                            <div key={p.id} className="flex items-center gap-3 rounded-lg border border-neutral-800 bg-neutral-900 px-3 py-2">
                                <div className="flex-1 min-w-0">
                                    <div className="text-sm font-semibold text-white">
                                        {sar(p.amount + p.vat)} <span className="text-xs font-normal text-neutral-400">· {METHOD_LABELS[p.method]}</span>
                                    </div>
                                    <div className="text-[11px] text-neutral-500 truncate">
                                        {p.date || '—'}{p.vat ? ` · fare ${sar(p.amount)} + VAT ${sar(p.vat)}` : ''}{p.note ? ` · ${p.note}` : ''}
                                    </div>
                                </div>
                                <button onClick={() => handleRemove(p.id)} disabled={saving} className="text-neutral-600 hover:text-red-400" aria-label="Remove payment">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add payment */}
            <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-3 space-y-3">
                <p className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">Add payment</p>
                <div className="grid grid-cols-2 gap-2">
                    {METHODS.map(m => (
                        <button key={m} type="button" onClick={() => pickMethod(m)}
                            className={`py-2 rounded-xl text-xs font-semibold border transition-all ${method === m
                                ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40'
                                : 'bg-neutral-800 text-neutral-400 border-neutral-700 hover:border-neutral-500'}`}>
                            {METHOD_LABELS[m]}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <label className="text-[11px] text-neutral-500">Fare amount (SAR, excl. VAT)</label>
                        <Input type="number" min={0} step="0.01" placeholder="0" value={amount} onChange={e => setAmount(e.target.value)}
                            className="mt-1 bg-neutral-800 border-neutral-700 text-white font-bold" />
                    </div>
                    <div>
                        <label className="text-[11px] text-neutral-500">Date</label>
                        <Input type="date" value={date} onChange={e => setDate(e.target.value)}
                            className="mt-1 bg-neutral-800 border-neutral-700 text-white [color-scheme:dark]" />
                    </div>
                </div>
                {s.balance > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {[[1, 'Full balance'], [0.5, '50% advance'], [0.3, '30% advance'], [0.25, '25% advance']].map(([f, l]) => (
                            <button key={String(l)} type="button" onClick={() => fill(f as number)}
                                className="h-6 px-2 rounded-md text-[11px] border border-neutral-700 text-neutral-300 hover:border-yellow-500/50 hover:text-yellow-400">
                                {l}
                            </button>
                        ))}
                    </div>
                )}
                <Input placeholder="Note (optional) — e.g. advance, transfer ref, POS slip no." value={note} onChange={e => setNote(e.target.value)}
                    className="bg-neutral-800 border-neutral-700 text-white text-sm" />
                <label className="flex items-center gap-2 text-xs text-neutral-300">
                    <input type="checkbox" checked={withVat} onChange={e => setWithVat(e.target.checked)} />
                    Add {Math.round(VAT_RATE * 100)}% VAT {VAT_METHODS.includes(method) ? '(card / online / POS)' : ''}
                </label>
                {fareAmount > 0 && (
                    <div className="rounded-lg bg-neutral-800 px-3 py-2 text-xs text-neutral-300 flex justify-between">
                        <span>Customer pays</span>
                        <span className="font-bold text-white">{withVat ? `${sar(fareAmount)} + VAT ${sar(vat)} = ${sar(fareAmount + vat)}` : sar(fareAmount)}</span>
                    </div>
                )}
                <label className="flex items-center gap-2 text-xs text-neutral-300">
                    <input type="checkbox" checked={emailReceipt && hasEmail} disabled={!hasEmail} onChange={e => setEmailReceipt(e.target.checked)} />
                    Email the receipt PDF to the customer {hasEmail ? '' : '(no email on file)'}
                </label>
                <Button onClick={handleAdd} disabled={saving} className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold gap-2">
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} Record payment
                </Button>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <Button type="button" onClick={() => onOpenDoc('invoice')} variant="outline"
                    className="border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:text-purple-200 gap-2 h-9 text-xs">
                    <FileText className="w-3.5 h-3.5" /> Invoice PDF / email
                </Button>
                <Button type="button" onClick={() => onOpenDoc('receipt')} variant="outline"
                    className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 hover:text-emerald-200 gap-2 h-9 text-xs">
                    <FileText className="w-3.5 h-3.5" /> Receipt PDF / email
                </Button>
            </div>
        </div>
    )
}
