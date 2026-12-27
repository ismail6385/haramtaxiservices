'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck } from 'lucide-react';

// Sits centred above the floating WhatsApp button (64px wide at right-6, bottom-8).
// Desktop/tablet only: on mobile the bottom CTA bar carries the same link.
export default function BookingFloatButton() {
    const [isVisible, setIsVisible] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const toggle = () => setIsVisible(window.scrollY > 100);
        toggle();
        window.addEventListener('scroll', toggle, { passive: true });
        return () => window.removeEventListener('scroll', toggle);
    }, []);

    if (pathname && (pathname.startsWith('/admin') || pathname.startsWith('/booking'))) return null;

    return (
        <Link
            href="/booking"
            aria-label="Open the booking form"
            tabIndex={isVisible ? undefined : -1}
            aria-hidden={!isVisible}
            className={`group fixed bottom-[108px] right-[28px] z-50 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-brand-navy shadow-xl ring-2 ring-brand-navy transition-all duration-300 hover:bg-brand-navy hover:text-brand-gold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-navy/40 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}
        >
            <CalendarCheck className="h-6 w-6" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-white px-3 py-1 text-sm font-bold text-gray-800 shadow-md opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Booking form
            </span>
        </Link>
    );
}
