import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import HourlyClient from './HourlyClient'
import type { Booking } from '../bookings/types'

export const dynamic = 'force-dynamic'

export default async function HourlyJobsPage() {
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

    const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('booking_type', 'hourly')
        .order('pickup_date', { ascending: false })
        .order('pickup_time', { ascending: false })

    // 42703 = column does not exist → the hourly migration has not been run yet.
    const setupNeeded = error?.code === '42703'
    if (error && !setupNeeded) console.error('[HourlyJobsPage] Failed to fetch:', error.message)

    return <HourlyClient initialJobs={(data as Booking[]) || []} setupNeeded={setupNeeded} />
}
