import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import FleetMatcher from './FleetMatcher';
import { FLEET, MATCH_FLEET } from './fleetData';

const URL = 'https://haramtaxiservice.com/fleet';
const TITLE = 'Our Fleet: Camry, GMC Yukon, Staria, Hiace & Coaster | Haram Taxi';
const DESCRIPTION =
    'Private taxi vehicles in Saudi Arabia: Toyota Camry (4 seats), Staria and GMC Yukon (7), Hiace (11) and Coaster (17). Find the right fit for your group.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const waFor = (name: string) => `https://wa.me/966575806733?text=${encodeURIComponent(`Hello Haram Taxi Service, I would like a quote for a ${name}.\nPickup: ___\nDrop-off: ___\nDate: ___\nPassengers: ___`)}`;

const EVERY = [
    ['Private, never shared', 'The whole vehicle is yours — no other passengers are picked up on the way.'],
    ['Price per vehicle', 'One price for the car, not per seat, agreed on WhatsApp before you book.'],
    ['Air-conditioned', 'Every vehicle is air-conditioned — essential for Saudi summers and long highway drives.'],
    ['Card payments', 'Card payments are accepted. Payment details are confirmed with your booking.'],
    ['English-speaking drivers', 'Available on request — mention it when you book.'],
    ['Child seats', 'Subject to availability. Add it to your request and we confirm with the quote.'],
];

const BY_TRIP = [
    { trip: 'Umrah arrival at Jeddah Airport', pick: 'Camry for 1–3 people; Staria or Yukon for families', href: '/routes/jeddah-airport-to-makkah' },
    { trip: 'Makkah ↔ Madinah', pick: 'Staria or Yukon for a 4–5 hour drive with luggage', href: '/routes/makkah-to-madinah' },
    { trip: 'Ziyarat in Makkah or Madinah', pick: 'Camry for couples; Hiace for big families', href: '/services/makkah-ziyarat' },
    { trip: 'Group Umrah or delegation', pick: 'Hiace (up to 11) or Coaster (up to 17)', href: '/fleet/toyota-coaster' },
    { trip: 'Business and hourly hire', pick: 'Camry or GMC Yukon with a driver by the hour', href: '/services/hourly-chauffeur' },
];

const FAQS = [
    { q: 'Which vehicles do you have?', a: 'Toyota Camry sedan (up to 4 passengers), Hyundai Staria family van and GMC Yukon SUV (up to 7 each), Toyota Hiace group van (up to 11) and Toyota Coaster minibus (up to 17). For bigger groups we can arrange more than one vehicle.' },
    { q: 'Which vehicle is best for a family of five with luggage?', a: 'A 7-seat Hyundai Staria or GMC Yukon. A sedan seats four at most, and five people with suitcases need the extra room.' },
    { q: 'How many suitcases fit in each vehicle?', a: 'As a guide, a Camry takes 2–3 suitcases, and a Staria or Yukon about 5–6 with all seats in use. In a Hiace or Coaster it depends on how many seats are filled. Tell us your bags and we confirm the right vehicle.' },
    { q: 'How much does each vehicle cost?', a: 'Prices are per vehicle and depend on the trip. For example, Jeddah Airport to a Makkah hotel starts from SAR 300 in a Toyota Camry and SAR 450 in a GMC Yukon, and Makkah to Madinah from SAR 400 and SAR 1,000. See the price list for more trips.' },
    { q: 'Can I request a specific vehicle?', a: 'Yes. Choose the vehicle in the quote or booking form. We confirm availability for your date with your quote.' },
    { q: 'Do you have child seats?', a: 'Child seats are subject to availability. Add it to your request and we confirm when we send the price.' },
    { q: 'Can I pay by card?', a: 'Yes, card payments are accepted. English-speaking drivers are also available on request.' },
];

export default function FleetPage() {
    const schema = [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Haram Taxi Service vehicles',
            itemListElement: FLEET.map((v, i) => ({ '@type': 'ListItem', position: i + 1, name: `${v.name} (${v.kind}, up to ${v.seats} passengers)`, url: `https://haramtaxiservice.com${v.href}` })),
        },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ];

    const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
    const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
    const h2 = 'font-display text-3xl md:text-[2.4rem] font-black leading-[1.1] text-gray-900';
    const textLink = 'inline-flex items-center min-h-[44px] font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — lineup + matcher */}
            <section className="bg-[#F3F1EC]">
                <div className={`${wrap} pt-6 pb-14 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Fleet</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-start">
                        <div>
                            <p className={`${kicker} text-[#8A6A00]`}>Our vehicles</p>
                            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] font-black">
                                Sedan, SUV, Van or Minibus — Pick the Right Vehicle for Your Trip
                            </h1>
                            <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-xl">
                                Five vehicle types, from a Toyota Camry for two to a Toyota Coaster for seventeen. Every trip is a private car
                                with your own driver, and the price is for the whole vehicle.
                            </p>

                            {/* Seat-count lineup */}
                            <ol className="mt-10 grid grid-cols-5 items-end gap-2 sm:gap-4 max-w-2xl" aria-label="Vehicles by number of seats">
                                {FLEET.map(v => (
                                    <li key={v.value}>
                                        <a href={`#${v.value.toLowerCase().replace(/\s+/g, '-')}`} className="group block text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                            <span aria-hidden="true" className="mx-auto block w-full rounded-t-md bg-brand-navy group-hover:bg-brand-gold transition-colors" style={{ height: `${28 + v.seats * 6}px` }} />
                                            <span className="mt-2 block font-display text-2xl font-black tabular-nums">{v.seats}</span>
                                            <span className="block text-[11px] sm:text-xs font-semibold text-gray-600 leading-tight">{v.name.replace('Toyota ', '').replace('Hyundai ', '')}</span>
                                        </a>
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-3 text-xs text-gray-500">Maximum passengers per vehicle.</p>
                        </div>

                        <div id="match" className="scroll-mt-24 rounded-3xl bg-white p-5 sm:p-7 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.35)]">
                            <h2 className="font-display text-xl sm:text-2xl font-black text-brand-navy">Which vehicle do I need?</h2>
                            <p className="mt-1 mb-5 text-sm text-gray-600">Set your group and bags — we suggest a fit.</p>
                            <FleetMatcher fleet={MATCH_FLEET} />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== SPEC SHEET */}
            <section className="py-16 md:py-20" aria-labelledby="compare">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-gray-500`}>Compare</p>
                            <h2 id="compare" className={`mt-2 ${h2}`}>All vehicles side by side</h2>
                        </div>
                        <p className="text-gray-700 max-w-md">Luggage is a guide — it depends on bag sizes and how many seats are in use.</p>
                    </div>
                    <div className="mt-8 overflow-x-auto">
                        <table className="w-full min-w-[760px] text-left">
                            <caption className="sr-only">Vehicle comparison: type, seats, luggage, best use and starting price</caption>
                            <thead>
                                <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.14em] text-gray-600">
                                    <th scope="col" className="py-3 pr-4 font-bold">Vehicle</th>
                                    <th scope="col" className="py-3 pr-4 font-bold">Seats</th>
                                    <th scope="col" className="py-3 pr-4 font-bold">Luggage</th>
                                    <th scope="col" className="py-3 pr-4 font-bold">Best for</th>
                                    <th scope="col" className="py-3 font-bold text-right">Example price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {FLEET.map(v => (
                                    <tr key={v.value} className="border-b border-gray-200 align-top">
                                        <th scope="row" className="py-4 pr-4">
                                            <Link href={v.href} className="font-bold hover:underline underline-offset-4 decoration-brand-gold decoration-2">{v.name}</Link>
                                            <span className="block text-sm font-normal text-gray-500">{v.kind}</span>
                                        </th>
                                        <td className="py-4 pr-4 font-display text-xl font-black tabular-nums">{v.seats}</td>
                                        <td className="py-4 pr-4 text-gray-700">{v.bags}</td>
                                        <td className="py-4 pr-4 text-gray-700 max-w-xs">{v.bestFor}</td>
                                        <td className="py-4 text-right">
                                            {v.from ? (
                                                <><span className="font-display text-lg font-black">{v.from.price}</span><span className="block text-xs text-gray-500">{v.from.trip}</span></>
                                            ) : <span className="text-gray-600">On quote</span>}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">Starting prices per vehicle. <Link href="/pricing" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Full price list →</Link></p>
                </div>
            </section>

            {/* ============================== PROFILES */}
            <section className="bg-gray-50 border-y border-gray-200" aria-labelledby="profiles">
                <h2 id="profiles" className="sr-only">Vehicle profiles</h2>
                {FLEET.map((v, i) => (
                    <article key={v.value} id={v.value.toLowerCase().replace(/\s+/g, '-')} className={`scroll-mt-24 ${i ? 'border-t border-gray-200' : ''}`}>
                        <div className={`${wrap} py-14 md:py-16 grid gap-8 lg:gap-14 lg:grid-cols-2 items-center`}>
                            <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl bg-gray-200 ${i % 2 ? 'lg:order-2' : ''}`}>
                                <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for private taxi trips in Saudi Arabia`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                            </div>
                            <div>
                                <p className={`${kicker} text-[#8A6A00]`}>{v.kind}</p>
                                <h3 className="mt-2 font-display text-3xl md:text-4xl font-black">{v.name}</h3>
                                <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-gray-200 bg-gray-200 max-w-md">
                                    <div className="flex flex-col-reverse bg-white p-4"><dt className="text-xs uppercase tracking-wider text-gray-500">Passengers</dt><dd className="font-display text-2xl font-black">Up to {v.seats}</dd></div>
                                    <div className="flex flex-col-reverse bg-white p-4"><dt className="text-xs uppercase tracking-wider text-gray-500">Luggage</dt><dd className="font-display text-lg font-black leading-tight">{v.bags}</dd></div>
                                </dl>
                                <p className="mt-5 text-gray-800"><span className="font-semibold">Best for:</span> {v.bestFor}.</p>
                                <p className="mt-2 text-gray-600 leading-relaxed">{v.note}</p>
                                {v.from && <p className="mt-3 text-gray-800">{v.from.trip} from <strong>{v.from.price}</strong></p>}
                                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                    <Link href={v.href} className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-brand-navy px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        {v.name} details
                                    </Link>
                                    <a href={waFor(v.name)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-[#1FAF54] px-6 font-bold text-[#137A3A] hover:bg-[#1FAF54] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        Quote this vehicle
                                    </a>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
                <div className={`${wrap} pb-14`}>
                    <p className="rounded-xl border border-gray-200 bg-white p-5 text-gray-700">
                        Looking for the older <Link href="/fleet/hyundai-starex" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Hyundai Starex</Link>?
                        It also seats up to 7 — ask us about availability, or choose the Hyundai Staria.
                    </p>
                </div>
            </section>

            {/* ============================== BY TRIP */}
            <section className="py-16 md:py-20" aria-labelledby="bytrip">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>By trip</p>
                        <h2 id="bytrip" className={`mt-2 ${h2}`}>What people usually book</h2>
                        <p className="mt-4 text-gray-700">A quick guide for the most common journeys.</p>
                    </div>
                    <ul className="border-t border-gray-300">
                        {BY_TRIP.map(t => (
                            <li key={t.trip} className="border-b border-gray-300">
                                <Link href={t.href} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span>
                                        <span className="block font-bold text-[17px] group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">{t.trip}</span>
                                        <span className="mt-1 block text-gray-600">{t.pick}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-xl text-gray-400 group-hover:text-brand-navy">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== EVERY VEHICLE */}
            <section className="bg-brand-navy text-white py-16 md:py-20" aria-labelledby="every">
                <div className={wrap}>
                    <p className={`${kicker} text-brand-gold`}>In every vehicle</p>
                    <h2 id="every" className="mt-2 font-display text-3xl md:text-[2.4rem] font-black leading-[1.1]">Whichever car you choose</h2>
                    <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                        {EVERY.map(([k, v]) => (
                            <div key={k} className="border-t border-brand-gold/60 pt-4">
                                <dt className="text-lg font-bold">{k}</dt>
                                <dd className="mt-1.5 text-white/70 leading-relaxed">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq" className={`mt-2 ${h2}`}>Questions about our vehicles</h2>
                        <p className="mt-4 text-gray-700">Not sure which to pick? <a href="#match" className={textLink}>Use the vehicle finder</a></p>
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
