import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { ADMIN_RECIPIENTS, isEmail, sendEmail } from '@/lib/email/core';
import { adminNewBooking, customerRequestReceived, type BookingRow } from '@/lib/email/templates';

export const dynamic = 'force-dynamic';

// Called by the booking form right after it inserts a booking.
// The client sends ONLY the booking id — every value in the emails is read
// from the database, so this route cannot be used to send arbitrary email.
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const MAX_AGE_MS = 30 * 60 * 1000; // only for bookings created in the last 30 minutes

export async function POST(request: NextRequest) {
    let bookingId: unknown;
    try {
        ({ bookingId } = await request.json());
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    if (typeof bookingId !== 'string' || !UUID_RE.test(bookingId)) {
        return NextResponse.json({ error: 'Invalid booking id' }, { status: 400 });
    }

    const { data: booking, error } = await supabaseAdmin
        .from('bookings')
        .select('*')
        .eq('id', bookingId)
        .maybeSingle();

    if (error || !booking) {
        return NextResponse.json({ error: 'Booking not found' }, { status: 404 });
    }

    const b = booking as BookingRow & { request_emails_sent_at?: string | null };
    const created = b.created_at ? new Date(b.created_at).getTime() : 0;
    if (!created || Date.now() - created > MAX_AGE_MS) {
        return NextResponse.json({ error: 'Booking is too old for automatic emails' }, { status: 409 });
    }
    if (b.request_emails_sent_at) {
        return NextResponse.json({ ok: true, skipped: 'already sent' });
    }

    // Claim the send first so a double request cannot email twice.
    // (If the column does not exist yet, the claim fails quietly and we still send once.)
    const { data: claimed, error: claimError } = await supabaseAdmin
        .from('bookings')
        .update({ request_emails_sent_at: new Date().toISOString() })
        .eq('id', bookingId)
        .is('request_emails_sent_at', null)
        .select('id');
    if (!claimError && (!claimed || claimed.length === 0)) {
        return NextResponse.json({ ok: true, skipped: 'already sent' });
    }
    if (claimError) console.warn('request_emails_sent_at claim failed (run the email migration):', claimError.message);

    const result: Record<string, string> = {};

    try {
        const a = adminNewBooking(b);
        await sendEmail({ to: ADMIN_RECIPIENTS, ...a, replyTo: isEmail(b.customer_email) ? b.customer_email!.trim() : undefined });
        result.admin = 'sent';
    } catch (e) {
        console.error('Admin booking email failed:', e);
        result.admin = 'failed';
    }

    if (isEmail(b.customer_email)) {
        try {
            await sendEmail({ to: b.customer_email!.trim(), ...customerRequestReceived(b) });
            result.customer = 'sent';
        } catch (e) {
            console.error('Customer booking email failed:', e);
            result.customer = 'failed';
        }
    } else {
        result.customer = 'no email';
    }

    const ok = result.admin === 'sent';
    return NextResponse.json({ ok, ...result }, { status: ok ? 200 : 502 });
}
