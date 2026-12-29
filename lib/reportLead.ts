import { trackEvent } from './attribution';

// Fire-and-forget backup of a quote form to /api/lead, so the admin inbox gets
// the details even if the visitor never presses send in WhatsApp. Also counts
// the lead for the admin Sources report.
// Safe to call from client components; never throws, never blocks.
export function reportLead(message: string) {
    if (typeof window === 'undefined') return;
    try {
        (window as unknown as { __htsLeadAt?: number }).__htsLeadAt = Date.now();
        trackEvent('quote_form');
        const body = JSON.stringify({ page: window.location.pathname, message });
        if (navigator.sendBeacon && navigator.sendBeacon('/api/lead', new Blob([body], { type: 'application/json' }))) return;
        fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
    } catch {
        /* never block the WhatsApp hand-off */
    }
}
