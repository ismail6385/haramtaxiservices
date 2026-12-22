import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { notFound } from 'next/navigation'
import BookingPageClient from './BookingPageClient'
import type { Booking } from '../types'

// Full-page view of one booking (/admin/bookings/<id>). Same features as the
// old slide-over drawer: it renders BookingDetailSheet with variant="page".
export const dynamic = 'force-dynamic'

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default async function BookingPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    if (!UUID_RE.test(id)) notFound()

    const cookieStore = await cookies()
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        cookieStore.set(name, value, options)
                    )
                },
            },
        }
    )

    const { data: booking, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('id', id)
        .maybeSingle()

    if (error) console.error('[BookingPage] Failed to fetch booking:', error.message)
    if (!booking) notFound()

    // Other bookings by the same customer (matched by email or phone), for the
    // "customer history" panel. Two simple queries avoid escaping user data
    // inside a PostgREST .or() filter.
    const [byEmail, byPhone] = await Promise.all([
        booking.customer_email
            ? supabase.from('bookings').select('*').eq('customer_email', booking.customer_email)
                .order('created_at', { ascending: false }).limit(6)
            : Promise.resolve({ data: [] as Booking[] }),
        booking.customer_phone
            ? supabase.from('bookings').select('*').eq('customer_phone', booking.customer_phone)
                .order('created_at', { ascending: false }).limit(6)
            : Promise.resolve({ data: [] as Booking[] }),
    ])
    const history = new Map<string, Booking>()
    for (const b of [...(byEmail.data ?? []), ...(byPhone.data ?? [])] as Booking[]) history.set(b.id, b)

    return (
        <BookingPageClient
            initialBooking={booking as Booking}
            customerBookings={Array.from(history.values())}
        />
    )
}
