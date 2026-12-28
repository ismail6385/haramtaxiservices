import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { isEmail, ref, sendEmail } from '@/lib/email/core';
import {
    amountReceived, customerBookingDocument, customerInvoice, customerQuotation, customerReceipt, type BookingRow,
} from '@/lib/email/templates';

export const dynamic = 'force-dynamic';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_PDF_BYTES = 8 * 1024 * 1024;

// Emails a PDF the admin generated in the browser (quotation or booking
// confirmation) to the customer on file.
// Protected by middleware.ts (/api/admin/:path*, verified admin session).
// The recipient and email text come from the database, never from the request.
export async function POST(request: NextRequest) {
    let body: { bookingId?: unknown; kind?: unknown; revised?: unknown; pdf?: unknown };
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    const { bookingId, kind, revised, pdf } = body;

    if (typeof bookingId !== 'string' || !UUID_RE.test(bookingId)) {
        return NextResponse.json({ error: 'Invalid booking id' }, { status: 400 });
    }
    if (kind !== 'quotation' && kind !== 'confirmation' && kind !== 'invoice' && kind !== 'receipt') {
        return NextResponse.json({ error: 'Invalid document type' }, { status: 400 });
    }
    if (typeof pdf !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(pdf)) {
        return NextResponse.json({ error: 'Invalid PDF' }, { status: 400 });
    }
    const bytes = Buffer.from(pdf, 'base64');
    if (bytes.length > MAX_PDF_BYTES || bytes.subarray(0, 5).toString('latin1') !== '%PDF-') {
        return NextResponse.json({ error: 'Invalid PDF' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin.from('bookings').select('*').eq('id', bookingId).maybeSingle();
    if (error || !data) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });

    const b = data as BookingRow;
    if (!isEmail(b.customer_email)) {
        return NextResponse.json({ error: 'This booking has no valid customer email' }, { status: 422 });
    }
    if ((kind === 'quotation' || kind === 'invoice') && !(Number(b.total_price) > 0)) {
        return NextResponse.json({ error: 'Set a price on the booking first' }, { status: 422 });
    }
    if (kind === 'receipt' && !(amountReceived(b) > 0)) {
        return NextResponse.json({ error: 'Record a payment on the Payment tab first' }, { status: 422 });
    }

    const code = ref(b.id).slice(1);
    const isRevised = kind === 'confirmation' && revised === true;
    const email =
        kind === 'quotation' ? customerQuotation(b)
            : kind === 'invoice' ? customerInvoice(b)
                : kind === 'receipt' ? customerReceipt(b)
                    : customerBookingDocument(b, isRevised);
    const filename =
        kind === 'quotation' ? `Quotation-${code}.pdf`
            : kind === 'invoice' ? `Invoice-${code}.pdf`
                : kind === 'receipt' ? `Receipt-${code}.pdf`
                    : `Booking-${isRevised ? 'Updated-' : ''}${code}.pdf`;

    try {
        await sendEmail({ to: b.customer_email!.trim(), ...email, attachments: [{ filename, content: pdf }] });
    } catch (e) {
        console.error('Document email failed:', e);
        return NextResponse.json({ error: 'Email could not be sent' }, { status: 502 });
    }

    const label = { quotation: 'Quotation', invoice: 'Invoice', receipt: 'Receipt', confirmation: isRevised ? 'Updated booking confirmation' : 'Booking confirmation' }[kind];
    await supabaseAdmin.from('booking_logs')
        .insert([{ booking_id: b.id, action: `${label} PDF emailed`, details: b.customer_email }])
        .then(() => undefined, () => undefined);

    return NextResponse.json({ ok: true, to: b.customer_email });
}
