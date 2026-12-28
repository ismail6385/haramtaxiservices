import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import JeddahQuote from './JeddahQuote';
import { JEDDAH_TRIPS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/jeddah';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Hello Haram Taxi Service, I would like a quote for a taxi in Jeddah.')}`;

const TITLE = 'Taxi in Jeddah | Jeddah Airport to Makkah from SAR 300 | Haram Taxi';
const DESCRIPTION =
    'Taxi in Jeddah: Jeddah Airport (KAIA) to Makkah from SAR 300, airport to Jeddah hotel from SAR 200, Madinah, Taif and hourly hire. Price before you book.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const sar = (n: number | null) => (n ? `SAR ${n.toLocaleString('en-US')}` : '—');

const ARRIVAL = [
    ['Send your flight details', 'Add your flight number and landing time when you book. If your flight changes, message us on WhatsApp so we can adjust the pickup.'],
    ['We confirm the meeting point', 'Before you land, we confirm on WhatsApp where to meet the driver and share the driver’s contact.'],
    ['Count your luggage', 'Umrah travellers often carry more than they expect — tell us your bags, and on the way home include Zamzam containers, so we send a vehicle that fits.'],
    ['Straight to your hotel', 'About 100 km and around 1 hour 15 minutes to Makkah, or 30–45 minutes to most Jeddah hotels, depending on traffic.'],
];

const AREAS = [
    { h: 'Jeddah Airport (KAIA)', d: 'Arrivals and departures, transfers to Makkah, Madinah and Jeddah hotels.', href: '/locations/jeddah/kaia-airport' },
    { h: 'Al Balad', d: 'Historic Jeddah — coral-stone houses and the old souq. Half-day visits by car.', href: '/locations/jeddah/al-balad' },
    { h: 'Corniche', d: 'The Red Sea waterfront and King Fahd Fountain.', href: '/locations/jeddah/corniche' },
    { h: 'Al Hamra & Al Rawdah', d: 'Central districts with many hotels, offices and consulates.', href: '/locations/jeddah/al-hamra' },
    { h: 'North Jeddah & Obhur', d: 'Newer districts, Obhur waterfront and the road north.', href: '/locations/jeddah/north-jeddah' },
    { h: 'KAEC', d: 'King Abdullah Economic City, north of Jeddah on the coast.', href: '/locations/jeddah/kaec' },
];

const FROM_JEDDAH = [
    { to: 'Makkah', d: '≈ 100 km', t: '≈ 1 hr 15 min', href: '/routes/jeddah-to-makkah' },
    { to: 'Taif', d: '≈ 170 km', t: '≈ 2.5 hrs', href: '/routes/jeddah-to-taif' },
    { to: 'Yanbu', d: '≈ 350 km', t: '≈ 3.5 hrs', href: '/routes/jeddah-to-yanbu' },
    { to: 'Madinah', d: '≈ 400 km', t: '≈ 4 hrs', href: '/routes/jeddah-to-madinah' },
    { to: 'Al Baha', d: '≈ 390 km', t: '≈ 4.5 hrs', href: '/routes/jeddah-to-al-baha' },
    { to: 'Abha', d: '≈ 610–650 km', t: '≈ 7–8.5 hrs', href: '/routes/jeddah-to-abha' },
    { to: 'Riyadh', d: '≈ 950 km', t: '≈ 9–10 hrs', href: '/routes/jeddah-to-riyadh' },
];

const CHOOSE = [
    { h: 'Ride-hailing apps', d: 'Fine for short rides around the city with light bags.' },
    { h: 'A pre-booked private car', d: 'Better for airport arrivals with luggage, trips to Makkah or Madinah, families, groups, and when you want the price agreed before you travel.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', kind: 'SUV · up to 7', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', kind: 'Van · up to 7', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', kind: 'Group van · up to 11', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How much is a taxi from Jeddah Airport to Makkah?', a: 'From SAR 300 in a Toyota Camry and SAR 450 in a GMC Yukon, per vehicle, to your Makkah hotel. The price is confirmed on WhatsApp before you book.' },
    { q: 'How much is a taxi from Jeddah Airport to a Jeddah hotel?', a: 'From SAR 200 in a Toyota Camry and SAR 300 in a GMC Yukon. From a Jeddah hotel to the airport, a GMC Yukon is from SAR 250.' },
    { q: 'How long is the drive from Jeddah Airport to Makkah?', a: 'About 100 km and around 1 hour 15 minutes, depending on traffic and where your hotel is. Allow more time in Ramadan and other busy periods.' },
    { q: 'How do I meet the driver at Jeddah Airport?', a: 'Share your flight number and landing time when you book. We confirm the meeting point and the driver’s contact on WhatsApp before your pickup.' },
    { q: 'Can I go from Jeddah Airport straight to Madinah?', a: 'Yes. Jeddah Airport to a Madinah hotel is from SAR 400 in a Toyota Camry and SAR 1,000 in a GMC Yukon — about 410 km and 4 to 4.5 hours.' },
    { q: 'Can non-Muslims travel to Makkah?', a: 'No. Entry to Makkah is for Muslims only. Non-Muslim travellers can book trips within Jeddah and to other cities such as Taif, Yanbu or AlUla.' },
    { q: 'Can I hire a car with a driver by the hour in Jeddah?', a: 'Yes — from SAR 100 per hour in a Toyota Camry and SAR 130 per hour in a GMC Yukon. Good for shopping, meetings or visiting Al Balad and the Corniche.' },
    { q: 'Should I use a ride-hailing app or book a private car?', a: 'Apps work well for short city rides. For airport arrivals with luggage, trips to Makkah or Madinah, families and groups, a pre-booked private car with the price agreed in advance is usually easier.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book.' },
    { q: 'Do you have child seats?', a: 'Child seats are subject to availability. Add it to your request and we confirm with your quote.' },
];

/* ---------------------------------------------------------------- schema */

const priced = JEDDAH_TRIPS.filter(t => t.sedan || t.gmc);
const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Private taxi in Jeddah',
        description: 'Private taxi and chauffeur transfers in Jeddah: Jeddah Airport (KAIA) to Makkah, Madinah and Jeddah hotels, Taif trips and hourly hire.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Jeddah' }, { '@type': 'Airport', name: 'King Abdulaziz International Airport', iataCode: 'JED' }],
        offers: priced.map(t => ({ '@type': 'Offer', name: t.label, priceSpecification: { '@type': 'PriceSpecification', minPrice: (t.sedan ?? t.gmc)!, priceCurrency: 'SAR' } })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-display text-3xl md:text-[2.4rem] font-black leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center min-h-[44px] font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function JeddahPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — Corniche photo + rate card */}
            <section className="relative overflow-hidden bg-gray-900 text-white">
                <Image src="/jeddah-fountain.webp" alt="Jeddah Corniche and King Fahd Fountain at sunset" fill priority sizes="100vw" className="object-cover opacity-45" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
                <div className={`${wrap} relative pt-6 pb-16 md:pb-24`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/locations" className="hover:text-white underline-offset-4 hover:underline">Locations</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Jeddah</li>
                        </ol>
                    </nav>
                    <div className="mt-12 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>Jeddah · Makkah Region</p>
                            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-black">
                                Taxi in Jeddah — Airport, City &amp; Makkah Transfers
                            </h1>
                            <p className="mt-5 text-lg text-white/85 leading-relaxed max-w-xl">
                                Private cars with a driver from Jeddah Airport (KAIA), your hotel or home — to Makkah, Madinah, Taif or anywhere
                                in Jeddah. One price for the whole vehicle, agreed on WhatsApp before you travel.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href="#quote" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-7 font-black text-brand-navy hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Get a price</a>
                                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">WhatsApp {PHONE_DISPLAY}</a>
                            </div>
                            <p className="mt-5 text-sm text-white/70">Card payments accepted · English-speaking drivers available</p>
                        </div>

                        {/* Rate card */}
                        <div className="rounded-2xl bg-white/95 text-gray-900 p-5 sm:p-6 backdrop-blur">
                            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gray-500">Jeddah starting prices</h2>
                            <table className="mt-3 w-full text-left text-[15px]">
                                <caption className="sr-only">Starting prices per vehicle from Jeddah, in SAR</caption>
                                <thead>
                                    <tr className="border-b border-gray-300 text-[11px] uppercase tracking-wider text-gray-500">
                                        <th scope="col" className="py-2 font-bold">Trip</th>
                                        <th scope="col" className="py-2 font-bold text-right">Camry</th>
                                        <th scope="col" className="py-2 font-bold text-right">Yukon</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {priced.map(t => {
                                        const i = JEDDAH_TRIPS.indexOf(t);
                                        return (
                                            <tr key={t.label} className="border-b border-gray-100 last:border-0">
                                                <th scope="row" className="py-2.5 pr-2 font-semibold">
                                                    <a href={`#trip-${i}`} className="hover:underline underline-offset-4 decoration-brand-gold decoration-2">{t.label}</a>
                                                </th>
                                                <td className="py-2.5 text-right font-bold tabular-nums whitespace-nowrap">{sar(t.sedan)}</td>
                                                <td className="py-2.5 text-right font-bold tabular-nums whitespace-nowrap">{sar(t.gmc)}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                            <p className="mt-2 text-xs text-gray-500">Per vehicle. Hourly prices are per hour. Tap a trip to get a quote.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== QUOTE */}
            <section id="quote" className="scroll-mt-24 bg-gray-50 border-b border-gray-200" aria-labelledby="quote-h">
                <div className={`${wrap} py-14 md:py-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 items-start`}>
                    <div>
                        <p className={`${kicker} text-[#8A6A00]`}>Quote</p>
                        <h2 id="quote-h" className={`mt-2 ${h2}`}>Book a taxi in Jeddah</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Choose the trip, add your date and passengers, and we reply on WhatsApp with the price for your vehicle.
                            Nothing is booked until you accept it.
                        </p>
                        <ul className="mt-6 space-y-2 text-gray-800">
                            {['Private car — never shared', 'Price per vehicle, not per person', 'Card payments accepted', 'Child seats subject to availability'].map(x => (
                                <li key={x} className="flex gap-3"><span aria-hidden="true" className="font-bold text-[#8A6A00]">✓</span>{x}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="rounded-3xl bg-white p-5 sm:p-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] border border-gray-200">
                        <JeddahQuote />
                    </div>
                </div>
            </section>

            {/* ============================== ARRIVING AT KAIA */}
            <section className="py-16 md:py-20" aria-labelledby="kaia">
                <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-14 items-center`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200">
                        <Image src="/jeddah-airport-terminal-taxi.webp" alt="King Abdulaziz International Airport terminal in Jeddah" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div>
                        <p className={`${kicker} text-[#8A6A00]`}>Jeddah Airport</p>
                        <h2 id="kaia" className={`mt-2 ${h2}`}>Arriving at Jeddah Airport (KAIA)</h2>
                        <ol className="mt-8 space-y-6">
                            {ARRIVAL.map(([h, d], i) => (
                                <li key={h} className="grid grid-cols-[2.5rem_1fr] gap-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-navy font-black text-brand-gold">{i + 1}</span>
                                    <span>
                                        <span className="block text-lg font-bold">{h}</span>
                                        <span className="mt-1 block text-gray-600 leading-relaxed">{d}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-6"><Link href="/locations/jeddah/kaia-airport" className={textLink}>More about Jeddah Airport transfers →</Link></p>
                    </div>
                </div>
            </section>

            {/* ============================== AREAS */}
            <section className="bg-brand-navy text-white py-16 md:py-20" aria-labelledby="areas">
                <div className={wrap}>
                    <p className={`${kicker} text-brand-gold`}>Around Jeddah</p>
                    <h2 id="areas" className="mt-2 font-display text-3xl md:text-[2.4rem] font-black leading-[1.1]">Jeddah districts and places</h2>
                    <ul className="mt-10 grid gap-px bg-white/15 border border-white/15 sm:grid-cols-2 lg:grid-cols-3">
                        {AREAS.map(a => (
                            <li key={a.href} className="bg-brand-navy">
                                <Link href={a.href} className="group block h-full p-6 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className="flex items-center justify-between text-xl font-bold group-hover:text-brand-gold">{a.h}<span aria-hidden="true">→</span></span>
                                    <span className="mt-2 block text-white/70 leading-relaxed">{a.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FROM JEDDAH */}
            <section className="py-16 md:py-20" aria-labelledby="from">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.75fr_1.25fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>Intercity</p>
                        <h2 id="from" className={`mt-2 ${h2}`}>Travel times from Jeddah</h2>
                        <p className="mt-4 text-gray-700">Approximate driving distance and time by private car. Each route has its own page with details and a quote.</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[480px] text-left">
                            <caption className="sr-only">Driving distance and time from Jeddah to other cities</caption>
                            <thead>
                                <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.14em] text-gray-600">
                                    <th scope="col" className="py-3 font-bold">Jeddah to</th>
                                    <th scope="col" className="py-3 font-bold">Distance</th>
                                    <th scope="col" className="py-3 font-bold">Driving time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FROM_JEDDAH.map(r => (
                                    <tr key={r.to} className="border-b border-gray-200">
                                        <th scope="row" className="py-3.5"><Link href={r.href} className="font-bold hover:underline underline-offset-4 decoration-brand-gold decoration-2">{r.to}</Link></th>
                                        <td className="py-3.5 text-gray-700 tabular-nums">{r.d}</td>
                                        <td className="py-3.5 text-gray-700 tabular-nums">{r.t}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== APP OR PRIVATE CAR + VEHICLES */}
            <section className="bg-gray-50 border-y border-gray-200 py-16 md:py-20" aria-labelledby="choose">
                <div className={wrap}>
                    <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
                        <div>
                            <p className={`${kicker} text-gray-500`}>Choosing</p>
                            <h2 id="choose" className={`mt-2 ${h2}`}>App ride or private car?</h2>
                        </div>
                        <dl className="grid gap-6 sm:grid-cols-2">
                            {CHOOSE.map(c => (
                                <div key={c.h} className="border-t-2 border-gray-900 pt-4">
                                    <dt className="text-lg font-bold">{c.h}</dt>
                                    <dd className="mt-2 text-gray-700 leading-relaxed">{c.d}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <ul className="mt-14 grid gap-6 grid-cols-2 lg:grid-cols-4">
                        {VEHICLES.map(v => (
                            <li key={v.name}>
                                <Link href={v.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-xl">
                                    <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
                                        <Image src={v.img} alt={`${v.name} for taxi trips in Jeddah`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                    </span>
                                    <span className="mt-3 block font-bold group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">{v.name}</span>
                                    <span className="block text-sm text-gray-600">{v.kind}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6"><Link href="/fleet" className={textLink}>Compare all vehicles →</Link></p>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq" className={`mt-2 ${h2}`}>Jeddah taxi questions</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a></p>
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

            {/* ============================== RELATED */}
            <section className="bg-gray-50 border-t border-gray-200 py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-display text-2xl font-black">More from Jeddah and the Makkah Region</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Jeddah Airport to Makkah', '/routes/jeddah-airport-to-makkah'],
                            ['Jeddah Airport to Jeddah hotel', '/routes/jeddah-airport-to-jeddah-hotel'],
                            ['Jeddah Airport to Madinah', '/routes/jeddah-airport-to-madinah'],
                            ['Makkah to Jeddah Airport', '/routes/makkah-to-jeddah-airport'],
                            ['Jeddah city tour', '/services/jeddah-city-tour'],
                            ['Makkah taxi', '/locations/makkah'],
                            ['Taif taxi', '/locations/taif'],
                            ['Makkah Region', '/locations/makkah-region'],
                            ['Hourly chauffeur', '/services/hourly-chauffeur'],
                            ['Price list', '/pricing'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>
        </div>
    );
}
