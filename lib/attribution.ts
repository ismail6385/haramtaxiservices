// Remembers, for the current browser visit, where the visitor came from and
// which pages they saw, so bookings and WhatsApp leads can be credited to a page.
// Client-only; every function is a safe no-op on the server or if storage fails.

const KEY = 'hts_attr_v1';
const OWN_HOSTS = /(^|\.)haramtaxiservice\.com$|^localhost$|\.workers\.dev$/;

export interface Attribution {
    landing_page: string | null;
    source_page: string | null;
    referrer: string | null;
    utm: string | null;
}

interface Stored { landing: string; last: string; ref: string | null; utm: string | null }

function read(): Stored | null {
    try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; }
}

/** Call on every route change. The first call of a visit records landing page, referrer and UTM. */
export function trackPage(path: string) {
    if (typeof window === 'undefined') return;
    try {
        const s = read();
        if (!s) {
            let ref: string | null = null;
            try {
                const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
                if (host && !OWN_HOSTS.test(host)) ref = host;
            } catch { /* bad referrer */ }
            const q = new URLSearchParams(window.location.search);
            const utm = [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ')
                || (q.get('gclid') ? 'gclid' : '') || null;
            sessionStorage.setItem(KEY, JSON.stringify({ landing: path, last: path, ref, utm: utm?.slice(0, 120) ?? null }));
            return;
        }
        // /booking is where people convert, not what they were interested in.
        if (!path.startsWith('/booking')) {
            s.last = path;
            sessionStorage.setItem(KEY, JSON.stringify(s));
        }
    } catch { /* storage blocked */ }
}

export function getAttribution(): Attribution {
    const empty: Attribution = { landing_page: null, source_page: null, referrer: null, utm: null };
    if (typeof window === 'undefined') return empty;
    const s = read();
    const here = window.location.pathname;
    if (!s) return { ...empty, landing_page: here, source_page: here };
    return { landing_page: s.landing, source_page: here.startsWith('/booking') ? s.last : here, referrer: s.ref, utm: s.utm };
}

/** Fire-and-forget event to /api/track. Never throws. */
export function trackEvent(kind: 'whatsapp_click' | 'quote_form' | 'call_click') {
    if (typeof window === 'undefined') return;
    try {
        const a = getAttribution();
        const body = JSON.stringify({ kind, page: window.location.pathname, landing_page: a.landing_page, referrer: a.referrer, utm: a.utm });
        if (navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }))) return;
        fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
    } catch { /* never block navigation */ }
}
