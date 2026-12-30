import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HeroBookingForm from '@/components/HeroBookingForm';
import RouteFinder from './RouteFinder';
import { FARES, REGIONS, buildRouteIndex } from './routeIndex';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I need a taxi quote for an intercity trip.')}`;

const TITLE = 'Taxi Routes in Saudi Arabia & GCC | Intercity Fares, Makkah, Madinah, Riyadh';
const DESCRIPTION =
    'Find your taxi route: Jeddah Airport to Makkah SAR 300, Makkah to Madinah SAR 400, plus private intercity and cross-border trips from Riyadh, Dammam, Taif, AlUla and more. Search every route and book on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Saudi Arabia taxi routes',
        'intercity taxi Saudi Arabia',
        'Jeddah Airport to Makkah taxi price',
        'Makkah to Madinah taxi',
        'Riyadh to Makkah taxi',
        'Dammam to Riyadh taxi',
        'private driver intercity Saudi',
        'cross-border taxi Bahrain Qatar',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const STEPS = [
    { t: 'Send the route', d: 'Pickup, drop-off, date, time, passengers and suitcases, on WhatsApp or the form.' },
    { t: 'Get your quotation', d: 'Fare, vehicle, waiting time and payment terms for your trip, in writing.' },
    { t: 'Confirm', d: 'Some bookings need an advance by bank transfer; others pay on the day. Your quotation says which.' },
    { t: 'Travel', d: 'The driver collects you at the agreed time and place. On long roads, tell the driver when you want to stop.' },
];

const FAQS = [
    {
        q: 'How much is a taxi from Jeddah Airport to Makkah?',
        a: 'SAR 300 in a Toyota Camry or SAR 450 in a GMC Yukon, for the whole vehicle to your Makkah hotel. Arrivals on a tourist or Umrah visa pay a SAR 90 airport parking fee on top.',
    },
    {
        q: 'How much is a taxi from Makkah to Madinah?',
        a: 'SAR 400 in a Toyota Camry or SAR 1,000 in a GMC Yukon, hotel to hotel. Via Badr it is SAR 500 or SAR 1,200. Jeddah to Madinah is also SAR 400 or SAR 1,000.',
    },
    {
        q: 'Why do some routes say “quote on WhatsApp” instead of a price?',
        a: 'Long and less common routes, such as Riyadh to Makkah or Dammam to Madinah, are priced for your date, vehicle and number of passengers. Send the details and we reply with a quotation.',
    },
    {
        q: 'Is the fare per person or for the car?',
        a: 'For the whole vehicle. A Toyota Camry takes up to 4 passengers and a GMC Yukon up to 7, whether you fill every seat or not.',
    },
    {
        q: 'Do you do cross-border trips to Bahrain, Qatar or the UAE?',
        a: 'Routes to neighbouring countries are listed under Cross-border. Every passenger needs a valid passport and the right visa for the country you are entering. Availability and border requirements are confirmed when you book.',
    },
    {
        q: 'My route is not listed. Can you still do it?',
        a: 'Often, yes. Type it into the search; if there is no page for it, the search gives you a button to ask for a quote on WhatsApp.',
    },
    {
        q: 'How do I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted.',
    },
    {
        q: 'What happens if I need to cancel?',
        a: 'Cancellation terms are stated in your quotation. If we cancel a booking, any advance you paid is refunded in full. See the refund policy for details.',
    },
];

export default function RoutesIndexPage() {
    const routes = buildRouteIndex();
    const count = routes.length;

    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${URL}#webpage`,
                url: URL,
                name: TITLE,
                description: DESCRIPTION,
                inLanguage: 'en',
                breadcrumb: {
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
                        { '@type': 'ListItem', position: 2, name: 'Routes', item: URL },
                    ],
                },
                mainEntity: {
                    '@type': 'ItemList',
                    numberOfItems: count,
                    itemListElement: routes.map((r, i) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        name: r.to ? `${r.from} to ${r.to}` : r.from,
                        url: `https://haramtaxiservice.com/routes/${r.slug}`,
                    })),
                },
            },
            {
                '@type': 'TaxiService',
                '@id': `${URL}#service`,
                name: 'Private intercity taxi in Saudi Arabia',
                serviceType: 'Private taxi with driver',
                url: URL,
                areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
                provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: 'Published fares',
                    itemListElement: FARES.flatMap(f => [
                        { '@type': 'Offer', name: `${f.trip} — Toyota Camry`, price: f.camry, priceCurrency: 'SAR' },
                        { '@type': 'Offer', name: `${f.trip} — GMC Yukon`, price: f.gmc, priceCurrency: 'SAR' },
                    ]),
                },
            },
            {
                '@type': 'FAQPage',
                '@id': `${URL}#faq`,
                mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
            },
        ],
    };

    return (
        <div className="bg-[#fbf8f1] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: a departures board of published fares ── */}
            <section className="bg-[#0a1428] text-white">
                <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-end lg:pb-20 lg:pt-10">
                    <div>
                        <nav aria-label="Breadcrumb" className="text-xs text-white/55">
                            <Link href="/" className="hover:text-white">Home</Link>
                            <span className="mx-2">/</span>
                            <span className="text-white/85">Routes</span>
                        </nav>
                        <p className="mt-14 text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-gold sm:mt-20">{count} route pages · Saudi Arabia &amp; GCC</p>
                        <h1 className="mt-4 font-display text-[2.5rem] leading-[1.04] sm:text-6xl">Taxi routes across Saudi Arabia</h1>
                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
                            Private car and driver between cities, airports and the holy sites. The board shows our published fares; every other route
                            is quoted for your date and vehicle.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href="#find" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-7 font-bold text-[#0a1428] transition hover:brightness-105">
                                Find your route
                            </a>
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>

                    <div className="min-w-0 rounded-2xl border border-white/10 bg-[#060c1a] p-2 shadow-2xl">
                        <div className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                            <span>Published fares · SAR</span>
                            <span className="hidden sm:inline">Camry · GMC</span>
                        </div>
                        <ul className="divide-y divide-white/[0.06]">
                            {FARES.map(f => (
                                <li key={f.slug}>
                                    <Link href={`/routes/${f.slug}`} className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/[0.04]">
                                        <span className="min-w-0 flex-1 truncate font-mono text-[13px] text-white/90 group-hover:text-white sm:text-sm">{f.trip}</span>
                                        <span className="w-14 text-right font-mono text-sm font-bold tabular-nums text-brand-gold">{f.camry}</span>
                                        <span className="w-14 text-right font-mono text-sm tabular-nums text-white/60">{f.gmc.toLocaleString('en-US')}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="px-3 pb-2 pt-3 text-[11px] leading-relaxed text-white/45">
                            Whole vehicle. Card, online and POS payments add 15% VAT. JED arrivals on a tourist or Umrah visa add SAR 90 airport parking.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── Finder ── */}
            <section id="find" aria-labelledby="find-h" className="scroll-mt-20">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <h2 id="find-h" className="font-display text-3xl leading-tight sm:text-4xl">Every route, by departure city</h2>
                        <p className="text-sm text-gray-500">Distances and times are approximate.</p>
                    </div>
                    <div className="mt-6">
                        <RouteFinder routes={routes} regions={REGIONS} />
                    </div>
                </div>
            </section>

            {/* ── How it works + form ── */}
            <section aria-labelledby="how" className="border-y border-[#e6dcc6] bg-white">
                <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">Booking a long trip</p>
                        <h2 id="how" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">How an intercity booking works</h2>
                        <ol className="mt-8 space-y-6">
                            {STEPS.map((s, i) => (
                                <li key={s.t} className="grid grid-cols-[2.5rem_1fr] gap-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0a1428] font-display text-lg">{i + 1}</span>
                                    <div>
                                        <p className="font-bold">{s.t}</p>
                                        <p className="mt-1 text-gray-600">{s.d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-10 grid gap-4 sm:grid-cols-2">
                            <div className="border-l-2 border-brand-gold pl-4">
                                <p className="font-bold">Toyota Camry</p>
                                <p className="text-sm text-gray-600">Up to 4 passengers. Good for couples and small families.</p>
                            </div>
                            <div className="border-l-2 border-brand-gold pl-4">
                                <p className="font-bold">GMC Yukon</p>
                                <p className="text-sm text-gray-600">Up to 7 passengers, more room for luggage on long roads.</p>
                            </div>
                        </div>
                        <p className="mt-6 text-sm text-gray-500">
                            Larger groups: tell us the number of passengers and we tell you what is available for your date.
                            {' '}<Link href="/fleet" className="font-semibold text-[#0a1428] underline underline-offset-4">See the fleet</Link>
                        </p>
                    </div>
                    <div className="rounded-3xl bg-[#f5efe2] p-5 sm:p-8">
                        <h2 className="font-display text-2xl">Prefer a form?</h2>
                        <p className="mt-2 text-sm text-gray-600">Start with the basics, then finish on the booking form. We reply with a quotation; nothing is booked until you confirm.</p>
                        <HeroBookingForm className="mt-6" />
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq">
                <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
                    <h2 id="faq" className="font-display text-3xl leading-tight sm:text-4xl">Questions about routes and fares</h2>
                    <div className="mt-8 divide-y divide-[#e6dcc6] border-y border-[#e6dcc6]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group py-1">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                                    <span>{f.q}</span>
                                    <span aria-hidden="true" className="text-xl text-[#9a7b3f] transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                    <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <Link href="/locations/makkah" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Makkah taxi</Link>
                        <Link href="/locations/madinah" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Madinah taxi</Link>
                        <Link href="/locations/taif" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Taif taxi</Link>
                        <Link href="/terms" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Terms</Link>
                        <Link href="/refund-policy" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Refund policy</Link>
                    </p>
                </div>
            </section>

            {/* ── Closing CTA ── */}
            <section className="bg-[#0a1428] text-white">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="font-display text-3xl">Know where you are going?</p>
                        <p className="mt-2 text-white/75">Send the route, date and passengers. We reply with a quotation.</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                        <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/30 px-7 font-bold transition hover:bg-white/10">
                            Call us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
