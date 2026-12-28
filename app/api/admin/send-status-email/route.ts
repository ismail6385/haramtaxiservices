import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { isEmail, sendEmail } from '@/lib/email/core';
import { customerCancelled, customerConfirmed, customerThankYou, type BookingRow } from '@/lib/email/templates';

export const dynamic = 'force-dynamic';

const TEMPLATES = {
    confirmed: customerConfirmed,
    cancelled: customerCancelled,
    completed: customerThankYou,
} as const;

// Protected by middleware.ts (matches /api/admin/:path*) — requires an admin session.
// Recipient and details come from the database, not from the request body.
export async function POST(request: NextRequest) {
    let bookingId: unknown;
    let status: unknown;
    try {
        ({ bookingId, status } = await request.json());
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    if (typeof bookingId !== 'string' || typeof status !== 'string') {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    const template = TEMPLATES[status as keyof typeof TEMPLATES];
    if (!template) return NextResponse.json({ message: 'No email for this status' });

    const { data, error } = await supabaseAdmin.from('bookings').select('*').eq('id', bookingId).maybeSingle();
    if (error || !data) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });

    const b = data as BookingRow;
    if (!isEmail(b.customer_email)) return NextResponse.json({ message: 'Customer has no email address' });

    try {
        await sendEmail({ to: b.customer_email!.trim(), ...template(b) });
        return NextResponse.json({ success: true });
    } catch (e) {
        console.error('Status email failed:', e);
        return NextResponse.json({ error: 'Failed to send status email' }, { status: 500 });
    }
}
