'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent, trackPage } from '@/lib/attribution';

// Records page views for the visit and counts WhatsApp / phone link clicks per page.
// Quote forms report themselves (lib/reportLead.ts), so their WhatsApp click is not counted twice.
export default function AttributionTracker() {
    const pathname = usePathname();

    useEffect(() => { if (!pathname.startsWith('/admin')) trackPage(pathname); }, [pathname]);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (window.location.pathname.startsWith('/admin')) return;
            const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
            if (!a) return;
            const href = a.getAttribute('href') || '';
            const w = window as unknown as { __htsLeadAt?: number };
            if (/wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(href)) {
                if (w.__htsLeadAt && Date.now() - w.__htsLeadAt < 3000) return; // counted as quote_form
                trackEvent('whatsapp_click');
            } else if (/^tel:/i.test(href)) {
                trackEvent('call_click');
            }
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);

    return null;
}
