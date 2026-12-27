import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import LocationFinder from './LocationFinder';
import { REGIONS, TOP } from './locationsData';

const URL = 'https://haramtaxiservice.com/locations';
const CITY_COUNT = REGIONS.reduce((n, r) => n + r.cities.length, 0);
const TITLE = 'Taxi Service Locations in Saudi Arabia | Cities & Regions';
const DESCRIPTION =
    `Private taxi in ${CITY_COUNT} Saudi cities across ${REGIONS.length} regions — Makkah, Madinah, Jeddah, Riyadh, Taif, Dammam, Abha, Tabuk and more. Price before you book.`;

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Hello Haram Taxi Service, I need a taxi.\nPickup city: ___\nDrop-off: ___\nDate: ___\nPassengers: ___')}`;

const ROUTES = [
    { h: 'Jeddah Airport → Makkah', href: '/routes/jeddah-airport-to-makkah' },
    { h: 'Makkah → Madinah', href: '/routes/makkah-to-madinah' },
    { h: 'Makkah → Taif', href: '/routes/makkah-to-taif' },
    { h: 'Riyadh → Makkah', href: '/routes/riyadh-to-makkah' },
    { h: 'Riyadh → Jeddah', href: '/routes/riyadh-to-jeddah' },
    { h: 'Riyadh → Dammam', href: '/routes/riyadh-to-dammam' },
    { h: 'Riyadh → Buraidah', href: '/routes/riyadh-to-buraidah' },
    { h: 'Dammam → Bahrain', href: '/routes/dammam-to-bahrain' },
];

const FAQS = [
    { q: 'Which cities in Saudi Arabia do you cover?', a: `We have pages for ${CITY_COUNT} cities and towns across ${REGIONS.length} regions, including Makkah, Madinah, Jeddah, Riyadh, Taif, Dammam, Khobar, Abha, Tabuk, AlUla and Buraidah. Trips to other places can usually be arranged too — ask on WhatsApp.` },
    { q: 'Can I book a taxi from one city to another?', a: 'Yes. Intercity trips are door to door in a private car — for example Makkah to Madinah, Riyadh to Dammam or Jeddah to Taif. See the routes page for distances and travel times.' },
    { q: 'How much is a taxi in Saudi Arabia?', a: 'Prices are per vehicle and depend on the trip. For example, Jeddah Airport to a Makkah hotel starts from SAR 300 in a Toyota Camry, and Madinah Airport to a Madinah hotel from SAR 150. The full list is on the pricing page.' },
    { q: 'Do you go to airports outside the main cities?', a: 'Yes, we arrange pickups at regional airports such as Taif, Abha, Tabuk, AlUla, Qassim and Hail. Share your flight details when you book.' },
    { q: 'How do I book?', a: 'Send your pickup, drop-off, date and number of passengers on WhatsApp (+966 57 580 6733) or use the quote form. We reply with a price, and nothing is booked until you accept it.' },
];

export default function LocationsPage() {
    const items = REGIONS.flatMap(r => r.cities.map(c => ({ name: c.name, slug: c.slug, region: r.name }))).sort((a, b) => a.name.localeCompare(b.name));

    const schema = [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Haram Taxi Service locations in Saudi Arabia',
            itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${URL}/${c.slug}` })),
        },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ];

    const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
    const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
    const h2 = 'font-display text-3xl md:text-[2.4rem] font-black leading-[1.1] text-gray-900';
    const anchor = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');

    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — finder + most booked */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} pt-6 pb-16 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Locations</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>{CITY_COUNT} cities · {REGIONS.length} regions</p>
                            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] font-black">
                                Taxi Service Locations Across Saudi Arabia
                            </h1>
                            <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-xl">
                                From the holy cities and Jeddah Airport to Riyadh, the Eastern Province, the Asir mountains and the far north —
                                private cars with a driver, door to door, with one price for the whole vehicle.
                            </p>
                            <div className="mt-8 max-w-lg">
                                <LocationFinder items={items} />
                            </div>
                            <p className="mt-4 text-sm text-white/60">
                                Or jump to a region:{' '}
                                {REGIONS.slice(0, 6).map((r, i) => (
                                    <span key={r.name}>{i ? ' · ' : ''}<a href={`#${anchor(r.name)}`} className="underline underline-offset-4 hover:text-white">{r.name.replace(' Region', '')}</a></span>
                                ))}
                                {' · '}<a href="#regions" className="underline underline-offset-4 hover:text-white">all</a>
                            </p>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">Most booked</h2>
                            <ul className="mt-4 border-t border-white/15">
                                {TOP.map(t => (
                                    <li key={t.slug} className="border-b border-white/15">
                                        <Link href={`/locations/${t.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                            <span>
                                                <span className="block font-display text-2xl font-black group-hover:text-brand-gold">{t.name}</span>
                                                <span className="block text-sm text-white/60">{t.line}</span>
                                            </span>
                                            <span className="text-right">
                                                <span className="block text-[11px] uppercase tracking-wider text-white/50">from</span>
                                                <span className="font-display text-xl font-black text-brand-gold">{t.price}</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-3 text-xs text-white/50">Starting prices per vehicle (Toyota Camry). <Link href="/pricing" className="underline underline-offset-4 hover:text-white">Full price list</Link></p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== ATLAS */}
            <section id="regions" className="scroll-mt-24 py-16 md:py-20" aria-labelledby="regions-h">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-gray-500`}>By region</p>
                            <h2 id="regions-h" className={`mt-2 ${h2}`}>Every city we cover</h2>
                        </div>
                        <p className="text-gray-700 max-w-md">Not listed? Most journeys in Saudi Arabia can still be arranged — <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">ask us</a>.</p>
                    </div>

                    <div className="mt-12 grid gap-x-12 gap-y-14 lg:grid-cols-2">
                        {REGIONS.map((r, i) => (
                            <section key={r.name} id={anchor(r.name)} aria-labelledby={`${anchor(r.name)}-h`} className="scroll-mt-24">
                                <div className="flex items-baseline justify-between gap-4 border-b-2 border-gray-900 pb-3">
                                    <h3 id={`${anchor(r.name)}-h`} className="font-display text-2xl font-black">
                                        <span className="mr-3 text-base text-gray-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>{r.name}
                                    </h3>
                                    {r.hub && (
                                        <Link href={`/locations/${r.hub}`} className="shrink-0 text-sm font-bold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Region guide</Link>
                                    )}
                                </div>
                                <p className="mt-3 text-gray-600">{r.note}</p>
                                <ul className="mt-3 grid sm:grid-cols-2 gap-x-6">
                                    {r.cities.map(c => (
                                        <li key={c.slug} className="border-b border-gray-200">
                                            <Link href={`/locations/${c.slug}`} className="group block py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                <span className="flex items-center justify-between font-bold group-hover:text-brand-navy group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">
                                                    {c.name}<span aria-hidden="true" className="text-gray-300 group-hover:text-brand-navy">→</span>
                                                </span>
                                                <span className="block text-sm text-gray-500">{c.desc}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== BETWEEN CITIES */}
            <section className="bg-brand-gold-pale border-y border-brand-gold/30 py-14 md:py-16" aria-labelledby="between">
                <div className={`${wrap} grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-center`}>
                    <div>
                        <p className={`${kicker} text-[#8A6A00]`}>Between cities</p>
                        <h2 id="between" className={`mt-2 ${h2}`}>Popular intercity routes</h2>
                        <p className="mt-3 text-gray-700">Distances, travel times and prices for each route.</p>
                    </div>
                    <ul className="grid gap-2 sm:grid-cols-2">
                        {ROUTES.map(r => (
                            <li key={r.href}>
                                <Link href={r.href} className="flex min-h-[52px] items-center justify-between rounded-xl bg-white px-5 font-bold border border-transparent hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy">
                                    {r.h}<span aria-hidden="true" className="text-gray-400">→</span>
                                </Link>
                            </li>
                        ))}
                        <li className="sm:col-span-2">
                            <Link href="/routes" className="inline-flex min-h-[44px] items-center font-semibold text-brand-navy underline decoration-2 underline-offset-4">All routes →</Link>
                        </li>
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq" className={`mt-2 ${h2}`}>Questions about where we go</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Ask on WhatsApp</a></p>
                    </div>
                    <div className="border-t border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-gray-300">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="text-lg font-bold">{f.q}</h3>
                                    <span aria-hidden="true" className="mt-0.5 text-xl font-bold text-gray-500 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
