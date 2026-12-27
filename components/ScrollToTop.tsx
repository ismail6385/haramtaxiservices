'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const toggleVisibility = () => setIsVisible(window.scrollY > 300);
        toggleVisibility();
        window.addEventListener('scroll', toggleVisibility, { passive: true });
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    if (!isVisible || (pathname && pathname.startsWith('/admin'))) {
        return null;
    }

    // Sits centred above the booking button, which sits above the WhatsApp button (64px wide at right-6).
    // Hidden on mobile, where the bottom CTA bar is already shown.
    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            title="Back to top"
            className="group fixed bottom-[176px] right-[32px] z-40 hidden md:flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-navy bg-white text-brand-navy shadow-lg transition-colors hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
        >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg bg-white px-3 py-1 text-sm font-bold text-gray-800 shadow-md opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                Back to top
            </span>
        </button>
    );
}
