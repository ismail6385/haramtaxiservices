import type { Metadata } from 'next';

// The page itself is a client component, so its metadata lives here.
// A per-customer confirmation screen should never appear in search results.
export const metadata: Metadata = {
    title: 'Booking Confirmed',
    robots: { index: false, follow: false },
};

export default function BookingConfirmedLayout({ children }: { children: React.ReactNode }) {
    return children;
}
