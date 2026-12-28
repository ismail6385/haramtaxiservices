// Payment ledger shared by the admin UI, PDFs and emails (client + server safe).
//
// Prices (total_price) are the fare WITHOUT VAT. Cash and bank transfer carry no
// VAT. When the customer pays by card / online / POS, 15% VAT is added on top
// of the fare portion paid that way (the admin can switch it off per payment).

export const VAT_RATE = 0.15

/** Shown on invoices and receipts when set. Leave empty if not VAT-registered. */
export const VAT_NUMBER = ''

export type LedgerMethod = 'cash' | 'bank_transfer' | 'online' | 'pos'

export const METHOD_LABELS: Record<LedgerMethod | 'other', string> = {
    cash: 'Cash',
    bank_transfer: 'Bank transfer',
    online: 'Online / card',
    pos: 'POS machine',
    other: 'Other',
}

/** Methods that attract VAT by default. */
export const VAT_METHODS: LedgerMethod[] = ['online', 'pos']

export interface PaymentEntry {
    id: string
    /** YYYY-MM-DD */
    date: string
    method: LedgerMethod
    /** Fare amount this payment settles (excl. VAT). */
    amount: number
    /** VAT charged on top of `amount` (0 for cash / bank transfer). */
    vat: number
    note?: string
}

type PaymentFields = {
    total_price?: number | null
    amount_paid?: number | null
    payment_status?: string | null
    payment_method?: string | null
    payments?: PaymentEntry[] | null
}

const round2 = (n: number) => Math.round(n * 100) / 100

export const vatFor = (amount: number) => round2(amount * VAT_RATE)

/**
 * The booking's payments. Bookings saved before the ledger existed only have
 * amount_paid / payment_method — they show up as one "recorded earlier" entry.
 */
export function ledger(b: PaymentFields): PaymentEntry[] {
    if (Array.isArray(b.payments) && b.payments.length) return b.payments
    const legacy = Number(b.amount_paid) > 0
        ? Number(b.amount_paid)
        : b.payment_status === 'paid' ? Number(b.total_price) || 0 : 0
    if (!legacy) return []
    const m = b.payment_method
    return [{
        id: 'legacy',
        date: '',
        method: m === 'cash' || m === 'bank_transfer' || m === 'online' || m === 'pos' ? m : 'cash',
        amount: legacy,
        vat: 0,
        note: 'Recorded earlier',
    }]
}

export function summarize(b: PaymentFields) {
    const entries = ledger(b)
    const fare = Number(b.total_price) > 0 ? Number(b.total_price) : 0
    const paidFare = round2(entries.reduce((s, p) => s + (Number(p.amount) || 0), 0))
    const vat = round2(entries.reduce((s, p) => s + (Number(p.vat) || 0), 0))
    const received = round2(paidFare + vat)
    const balance = round2(Math.max(0, fare - paidFare))
    const status: 'unpaid' | 'partial' | 'paid' =
        fare > 0 && paidFare >= fare ? 'paid' : paidFare > 0 ? 'partial' : 'unpaid'
    return { entries, fare, paidFare, vat, received, balance, status, balanceWithVat: round2(balance + vatFor(balance)) }
}

/** Columns to write after the ledger changes (keeps the old summary columns in sync). */
export function ledgerColumns(total: number | null | undefined, payments: PaymentEntry[]) {
    const s = summarize({ total_price: total, payments })
    const last = payments[payments.length - 1]
    return {
        payments,
        amount_paid: s.paidFare,
        payment_status: s.status,
        // The old column only knows cash / bank_transfer / online / other.
        payment_method: last ? (last.method === 'pos' ? 'online' : last.method) : null,
    }
}
