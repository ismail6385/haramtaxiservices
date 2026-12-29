import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/terms';
const EMAIL = 'booking@haramtaxiservice.com';
const PHONE_DISPLAY = '+966 57 580 6733';
const UPDATED = '29 December 2026';
const UPDATED_ISO = '2026-12-29';

const TITLE = 'Terms & Conditions | Haram Taxi Service';
const DESCRIPTION =
    'The terms for booking a private transfer with Haram Taxi Service: quotes and confirmation, payment and VAT, changes and cancellation, pickup and waiting, luggage, delays and complaints.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: { index: true, follow: true },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
};

/* ------------------------------------------------------------------ data
 * Each clause has a plain-language "in short" line and the full wording.
 * Policies the owner sets per booking (cancellation, waiting time, advance)
 * are deliberately NOT given fixed numbers here — they are stated in the
 * quotation / confirmation for each trip.
 */

interface Clause { id: string; stage: string; t: string; short: string; body: (string | string[])[] }

const CLAUSES: Clause[] = [
    {
        id: 'about',
        stage: 'Before you book',
        t: 'About these terms',
        short: 'These terms apply to every trip you book with us.',
        body: [
            'These terms apply when you ask for a price or book a trip with Haram Taxi Service ("we", "us") through this website, WhatsApp, phone or email. By confirming a booking you accept them.',
            'We arrange private transfers with a driver in Saudi Arabia: airport transfers, hotel and city transfers, intercity journeys, Ziyarat trips and hourly hire. Some longer and cross-border routes are offered on request; whether we can do a particular trip is confirmed when we quote it.',
        ],
    },
    {
        id: 'quotes',
        stage: 'Booking',
        t: 'Requests, quotes and confirmation',
        short: 'A message or form is only a request. The trip is booked when we confirm the price and you accept it.',
        body: [
            'A booking form, quote form or message is a request, not a booking. We reply with a price and the vehicle for the trip as you described it.',
            'Your trip is booked once we have confirmed it and you have accepted the price — on WhatsApp, by email, or using the link in a quotation email. If you gave an email address, you receive a confirmation by email.',
            'Please check the details in your confirmation: pickup place, date and time, drop-off, passengers and luggage. Tell us straight away if anything is wrong.',
        ],
    },
    {
        id: 'prices',
        stage: 'Booking',
        t: 'Prices',
        short: 'Prices are for the whole vehicle, not per person, and cover the trip as quoted.',
        body: [
            'Prices are in Saudi riyals (SAR) for the whole vehicle and the trip as quoted. Prices shown on the website are for the routes and vehicles named.',
            'If the trip changes — for example extra stops, a different pickup or drop-off, more passengers or luggage than booked, extra waiting, or extra hours on an hourly booking — the price may change. We tell you before the change is made.',
            [
                'Arrivals at Jeddah Airport on a tourist visa or an Umrah visa pay an additional SAR 90 airport parking fee.',
                'Umrah visa holders are transported in a Nusuk-registered vehicle.',
            ],
        ],
    },
    {
        id: 'payment',
        stage: 'Paying',
        t: 'Payment and VAT',
        short: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT. Some bookings need an advance.',
        body: [
            'You can pay by cash, bank transfer or card.',
            'Card, online and POS payments have 15% VAT added to the fare. Cash and bank transfer are charged at the fare quoted.',
            'Some bookings need an advance payment, usually by bank transfer, with the balance paid later; other bookings are paid on the day. Whether an advance is needed, how much and when the balance is due are stated in your quotation or confirmation.',
            'Invoices, receipts and quotations are available as PDF on request.',
        ],
    },
    {
        id: 'changes',
        stage: 'Before the trip',
        t: 'Changes and cancellation',
        short: 'Tell us as early as you can. The cancellation terms for your trip are in your quotation or confirmation.',
        body: [
            'To change or cancel, contact us on WhatsApp or by email with your booking reference (the 8-character code in your confirmation email) as early as possible.',
            'We try to accommodate changes but cannot promise that a new time, date or vehicle will be available.',
            'The cancellation terms for your trip, including whether any advance payment is refundable, are stated in your quotation or booking confirmation. If they are not stated, ask us before you confirm.',
        ],
    },
    {
        id: 'pickup',
        stage: 'On the day',
        t: 'Pickup and waiting time',
        short: 'Be ready at the agreed place and time. Waiting time and any extra-waiting charge are given when you book.',
        body: [
            'Please be ready at the agreed pickup place and time, and keep your phone or WhatsApp reachable so the driver can contact you.',
            'For airport pickups, give us your flight number and landing time when you book, and tell us if your flight changes.',
            'The waiting time included with your trip, and any charge for waiting longer, are given when you book. If you cannot find your driver, message us on WhatsApp.',
        ],
    },
    {
        id: 'passengers',
        stage: 'On the day',
        t: 'Passengers and luggage',
        short: 'Book a vehicle that fits everyone and every bag. Tell us about large items in advance.',
        body: [
            'The number of passengers may not exceed the seats in the vehicle booked. Tell us the number and size of suitcases — luggage often decides the vehicle on long trips.',
            'Large or unusual items, such as wheelchairs, prams or extra Zamzam, must be mentioned when booking so we can confirm they fit.',
            'Child seats can be requested and are subject to availability.',
            'Please treat the driver and vehicle with respect. The driver may refuse or end a trip if passengers behave in a way that is unsafe or unlawful.',
        ],
    },
    {
        id: 'delays',
        stage: 'On the day',
        t: 'Delays and things outside our control',
        short: 'Traffic, checkpoints, road closures and weather can cause delays. Leave a margin before flights.',
        body: [
            'Journey times on this website are estimates. Traffic, checkpoints, road closures (including around the Haram in Makkah), weather and events outside our control can cause delays.',
            'Please allow enough time when you have a flight, train or appointment to make. We are not responsible for missed connections caused by such events.',
            'Cars cannot drive up to Masjid al-Haram, and roads near it often close; the driver drops you as close to your destination as the rules allow at that time.',
        ],
    },
    {
        id: 'after',
        stage: 'After the trip',
        t: 'Lost property and complaints',
        short: 'Tell us quickly about anything left in the car or anything that went wrong.',
        body: [
            'If you leave something in the vehicle, contact us as soon as possible. We will check with the driver and help arrange its return where we can, but we cannot guarantee it will be found.',
            `If something was not right — the vehicle, the driver, the route or the price — tell us at ${EMAIL} or on WhatsApp with your booking reference, and we will look into it.`,
        ],
    },
    {
        id: 'legal',
        stage: 'Legal',
        t: 'Your information, law and changes',
        short: 'Saudi law applies. How we handle your details is in our privacy policy.',
        body: [
            'How we use your personal information is explained in our privacy policy.',
            'These terms are governed by the laws of the Kingdom of Saudi Arabia.',
            'We may update these terms. The version that applies to your trip is the one on this page when you confirm your booking.',
        ],
    },
];

const STAGES = Array.from(new Set(CLAUSES.map(c => c.stage)));

const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    dateModified: UPDATED_ISO,
    publisher: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', email: EMAIL },
};

/* ------------------------------------------------------------------ page */

export default function TermsPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Header with the booking journey ── */}
            <header className="bg-[#0a1428] text-white">
                <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-14 lg:pt-12">
                    <nav aria-label="Breadcrumb" className="text-xs text-white/50">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white/80">Terms</span>
                    </nav>
                    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                        <div>
                            <h1 className="font-display text-4xl sm:text-5xl">Terms &amp; conditions</h1>
                            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
                                What you can expect from us, and what we ask of you, from the first message to the end of the trip.
                            </p>
                        </div>
                        <p className="text-sm text-white/50 lg:text-right">Last updated <time dateTime={UPDATED_ISO}>{UPDATED}</time></p>
                    </div>

                    <ol aria-label="Sections by stage of your booking" className="mt-10 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                        {STAGES.map((s, i) => {
                            const first = CLAUSES.find(c => c.stage === s)!;
                            return (
                                <li key={s} className="shrink-0">
                                    <a href={`#${first.id}`} className="flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 text-sm transition hover:border-brand-gold hover:text-brand-gold">
                                        <span className="text-xs tabular-nums text-brand-gold">{i + 1}</span>{s}
                                    </a>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </header>

            {/* ── Clauses: "in short" on the left, full wording on the right ── */}
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <p className="border-b border-gray-200 py-6 text-sm text-gray-500">
                    Each section starts with a short summary. The full wording underneath is what applies.
                </p>
                {CLAUSES.map((c, i) => {
                    const newStage = i === 0 || CLAUSES[i - 1].stage !== c.stage;
                    return (
                        <section key={c.id} aria-labelledby={c.id} className="grid grid-cols-1 gap-4 border-b border-gray-200 py-10 lg:grid-cols-[17rem_1fr] lg:gap-12">
                            <div>
                                {newStage && <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">{c.stage}</p>}
                                <h2 id={c.id} className="mt-1 scroll-mt-28 font-display text-2xl">{c.t}</h2>
                                <p className="mt-3 rounded-lg bg-brand-gold-pale/60 p-3 text-sm font-medium leading-relaxed text-gray-800">
                                    <span className="sr-only">In short: </span>{c.short}
                                </p>
                            </div>
                            <div className="space-y-4 text-[16px] leading-[1.75] text-gray-700 lg:pt-6">
                                {c.body.map((b, j) =>
                                    Array.isArray(b) ? (
                                        <ul key={j} className="list-disc space-y-1.5 pl-5">{b.map(x => <li key={x}>{x}</li>)}</ul>
                                    ) : c.id === 'legal' && j === 0 ? (
                                        <p key={j}>How we use your personal information is explained in our <Link href="/privacy" className="font-semibold text-brand-navy underline underline-offset-4">privacy policy</Link>.</p>
                                    ) : (
                                        <p key={j}>{b}</p>
                                    ),
                                )}
                            </div>
                        </section>
                    );
                })}
            </div>

            {/* ── Contact ── */}
            <section aria-labelledby="questions" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-6 rounded-2xl bg-[#f6f3ec] p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                        <h2 id="questions" className="font-display text-2xl">Questions about these terms?</h2>
                        <p className="mt-2 text-gray-700">
                            Ask before you confirm — email <a href={`mailto:${EMAIL}`} className="font-semibold text-brand-navy underline underline-offset-4">{EMAIL}</a> or
                            WhatsApp {PHONE_DISPLAY}.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold text-white transition-colors hover:bg-[#1a9a49]">WhatsApp</a>
                        <Link href="/privacy" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#0a1428] px-6 font-bold transition hover:bg-[#0a1428] hover:text-white">Privacy policy</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
