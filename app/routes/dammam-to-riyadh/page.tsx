import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CorridorQuote from './CorridorQuote';
import { EAST, TRIP_TYPES } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/dammam-to-riyadh';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Dammam to Riyadh.');

const TITLE = 'Dammam to Riyadh Taxi | Private Car from SAR 500 — Door to Door';
const DESCRIPTION =
    'Private taxi from Dammam, Al Khobar, Dhahran or DMM Airport to Riyadh, KAFD or RUH Airport. About 400 km, around 4 hours. Sedan from SAR 500. WhatsApp quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈400 km / ≈4 h (route data). Prices = existing Riyadh–Dammam "From"
   prices in lib/routesData.ts. EAST / TRIP_TYPES index order is used by
   the #from-n / #trip-n links. */

const PICKUP_NOTES: Record<string, string> = {
    'Dammam city': 'City centre, hotels, homes and offices',
    'Al Khobar': 'Corniche, hotels and business districts',
    'Dhahran': 'Including the university and business areas',
    'King Fahd International Airport (DMM)': 'Straight from arrivals to Riyadh',
    'Dammam railway station': 'Meet your train and continue by road',
    Jubail: 'A longer drive north of Dammam',
    Qatif: 'North of Dammam',
};

const TRIPS = [
    { h: 'One way', d: 'Door to door from the Eastern Province to your address in Riyadh. The usual choice for moving, visiting family or catching a flight from RUH.' },
    { h: 'Same-day return', d: 'For a meeting or appointment in Riyadh. Your driver waits and brings you back the same evening. Waiting time is part of the quote.' },
    { h: 'Return another day', d: 'Book both legs together so the return is planned around your schedule in Riyadh.' },
];

const PRICES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4', price: 'From SAR 500', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', kind: 'SUV · up to 7', price: 'From SAR 1,000', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', kind: 'Family van · up to 7', price: 'Quote on request', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', kind: 'Group van · up to 11', price: 'Quote on request', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const CHOOSE = [
    { if: 'You’re travelling with family, lots of luggage or several colleagues', then: 'A private car — one price for the whole vehicle, door to door.' },
    { if: 'You need to arrive at a specific Riyadh address, not a station or airport', then: 'A private car — no transfer at the other end.' },
    { if: 'You want to travel alone, light, and don’t mind getting to and from stations', then: 'The Riyadh–Dammam train can work well.' },
    { if: 'You’re connecting to a flight at RUH', then: 'A private car straight to King Khalid International Airport, timed to your departure.' },
];

const FAQS = [
    { q: 'How far is Dammam from Riyadh by road?', a: 'About 400 km on the Dammam–Riyadh highway (Highway 40). From Al Khobar or Dhahran the distance is similar; from Jubail it is further.' },
    { q: 'How long is the drive from Dammam to Riyadh?', a: 'Around 4 hours of driving in normal traffic. Add time for a stop, and allow extra if you arrive in Riyadh during the morning or evening rush hour.' },
    { q: 'How much is a taxi from Dammam to Riyadh?', a: 'From SAR 500 in a Toyota Camry sedan and from SAR 1,000 in a GMC Yukon, for the whole vehicle one way. Family and group vans are quoted on request. Same-day returns and waiting time are quoted with your trip.' },
    { q: 'Can I go from Dammam airport (DMM) straight to Riyadh?', a: 'Yes. We can collect you at King Fahd International Airport and drive directly to Riyadh. Share your flight number and landing time when you request a quote.' },
    { q: 'Can you drop me at Riyadh airport (RUH)?', a: 'Yes. Tell us your departure time and we suggest a pickup time with enough margin for traffic and check-in.' },
    { q: 'Can the driver wait and bring me back the same day?', a: 'Yes. Choose “Same-day return” in the form. Waiting time is included in your quote, so you know the full price before you book.' },
    { q: 'Do you also drive from Riyadh to Dammam?', a: 'Yes. Switch the form to Riyadh → Dammam, or see our Riyadh to Dammam route.' },
    { q: 'Is a taxi better than the train from Dammam to Riyadh?', a: 'The train suits solo travellers going station to station. A private car is door to door, with no luggage limits beyond the vehicle, and is often better value when several people share it.' },
    { q: 'How do I pay, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Payment details are confirmed with your booking.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Dammam to Riyadh private taxi',
        description: 'Private intercity transfers from Dammam, Al Khobar, Dhahran and King Fahd International Airport to Riyadh and King Khalid International Airport, and return.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Dammam' }, { '@type': 'City', name: 'Riyadh' }],
        offers: [
            { '@type': 'Offer', name: 'Toyota Camry, Dammam to Riyadh', priceSpecification: { '@type': 'PriceSpecification', minPrice: 500, priceCurrency: 'SAR' } },
            { '@type': 'Offer', name: 'GMC Yukon, Dammam to Riyadh', priceSpecification: { '@type': 'PriceSpecification', minPrice: 1000, priceCurrency: 'SAR' } },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#8A6A00]';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.08] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-gray-900 underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function DammamToRiyadhPage() {
    return (
        <div className="bg-[#FAFAF7] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — typographic */}
            <section className="border-b border-gray-200">
                <div className={`${wrap} pt-6 pb-14 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-gray-900 underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Dammam to Riyadh</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_450px] items-start">
                        <div>
                            <p className={kicker}>Eastern Province → the capital</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] font-bold">
                                Dammam to Riyadh Taxi — Private Car, Door to Door
                            </h1>
                            <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-xl">
                                From Dammam, Al Khobar, Dhahran or DMM Airport to your home, office, hotel or RUH Airport in Riyadh. One way,
                                same-day return, or a return on another day.
                            </p>

                            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-xl">
                                {[
                                    ['400', 'km', 'Distance by road'],
                                    ['≈ 4', 'hrs', 'Driving time'],
                                    ['500', 'SAR', 'Sedan, from'],
                                ].map(([n, u, l]) => (
                                    <div key={l} className="flex flex-col-reverse border-t-[3px] border-gray-900 pt-3">
                                        <dt className="mt-2 text-sm text-gray-500">{l}</dt>
                                        <dd className="font-serif text-5xl md:text-6xl font-bold leading-none tracking-tight">{n}<span className="ml-1 align-top text-base font-sans font-bold text-[#8A6A00]">{u}</span></dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="mt-10 flex flex-col sm:flex-row gap-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                                    WhatsApp {PHONE_DISPLAY}
                                </a>
                                <a href="tel:+966575806733"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-md border border-gray-900 px-6 font-semibold hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    Call us
                                </a>
                            </div>
                        </div>
                        <div id="book" className="scroll-mt-24 rounded-lg bg-white p-5 sm:p-7 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ring-1 ring-gray-200">
                            <p className={kicker}>Request a quote</p>
                            <h2 className="mt-2 font-serif text-2xl font-bold">Plan your trip to Riyadh</h2>
                            <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with a price.</p>
                            <CorridorQuote />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== PICKUPS */}
            <section className="py-16 md:py-20" aria-labelledby="pickups">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={kicker}>Pickup points</p>
                        <h2 id="pickups" className={`${h2} mt-3`}>From anywhere in the Eastern Province</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">Choose your starting point to begin a quote. Drop-off can be anywhere in Riyadh — KAFD, Olaya, the Diplomatic Quarter, a hotel, home or RUH Airport.</p>
                    </div>
                    <ul className="grid sm:grid-cols-2 border-t border-gray-300">
                        {EAST.map((p, i) => (
                            <li key={p} className="border-b border-gray-300 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                                <a href={`#from-${i}`} className="group flex items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:bg-white">
                                    <span>
                                        <span className="block font-serif text-lg font-bold group-hover:underline underline-offset-4">{p}</span>
                                        <span className="block text-sm text-gray-500">{PICKUP_NOTES[p]}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-[#8A6A00] transition-transform group-hover:translate-x-1">→</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== TRIP TYPES */}
            <section className="bg-gray-900 text-white py-16 md:py-20" aria-labelledby="trips">
                <div className={wrap}>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">For business and family trips</p>
                    <h2 id="trips" className="font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.08] mt-3">Three ways to book</h2>
                    <ol className="mt-10 grid gap-px bg-white/10 md:grid-cols-3">
                        {TRIPS.map((t, i) => (
                            <li key={t.h} className="bg-gray-900 p-6 md:p-8 flex flex-col">
                                <p className="font-mono text-sm text-brand-gold">0{i + 1}</p>
                                <h3 className="mt-3 font-serif text-2xl font-bold">{t.h}</h3>
                                <p className="mt-3 flex-1 text-white/75 leading-relaxed">{t.d}</p>
                                <a href={`#trip-${i}`} className="mt-6 inline-flex min-h-[44px] items-center font-bold text-brand-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    Quote a {TRIP_TYPES[i].split(' (')[0].toLowerCase()} trip →
                                </a>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-6 text-sm text-white/60">
                        Need a car around Riyadh once you arrive? Hourly hire starts from SAR 100 (sedan) or SAR 130 (GMC Yukon) —{' '}
                        <Link href="/services/hourly-chauffeur" className="font-semibold text-white underline underline-offset-4">hourly chauffeur</Link>.
                    </p>
                </div>
            </section>

            {/* ============================== PRICES */}
            <section className="py-16 md:py-24" aria-labelledby="prices">
                <div className={wrap}>
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <p className={kicker}>Prices</p>
                            <h2 id="prices" className={`${h2} mt-3`}>Dammam to Riyadh taxi prices</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">One-way starting prices per vehicle, not per person. All vehicles are private and subject to availability.</p>
                        </div>
                        <a href="#book" className={textLink}>Get my exact price →</a>
                    </div>
                    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {PRICES.map(v => (
                            <li key={v.name} className="group bg-white ring-1 ring-gray-200 rounded-lg overflow-hidden flex flex-col">
                                <div className="relative aspect-[16/10] bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} for a Dammam to Riyadh taxi`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                                </div>
                                <div className="p-5 flex flex-1 flex-col">
                                    <h3 className="font-serif text-xl font-bold">{v.name}</h3>
                                    <p className="text-sm text-gray-500">{v.kind}</p>
                                    <p className={`mt-4 flex-1 font-serif font-bold ${v.price.startsWith('From') ? 'text-2xl' : 'text-lg text-gray-500'}`}>{v.price}</p>
                                    <div className="mt-4 flex items-center justify-between gap-3">
                                        <Link href={v.href} className="text-sm font-semibold underline underline-offset-4">Details</Link>
                                        <a href={wa(`Hello, I would like a quote for a ${v.name} from Dammam to Riyadh.`)} target="_blank" rel="noopener noreferrer"
                                            className="inline-flex min-h-[44px] items-center rounded-md bg-brand-gold px-4 text-sm font-bold text-gray-900 hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900">
                                            Quote
                                        </a>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== CHOOSE + ROAD */}
            <section className="bg-white border-y border-gray-200 py-16 md:py-24" aria-labelledby="choose">
                <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
                    <div>
                        <p className={kicker}>Car, train or plane?</p>
                        <h2 id="choose" className={`${h2} mt-3`}>Which option suits you</h2>
                        <dl className="mt-8 space-y-6">
                            {CHOOSE.map(c => (
                                <div key={c.if} className="grid gap-1">
                                    <dt className="text-gray-600"><span className="font-bold text-gray-900">If</span> {c.if.charAt(0).toLowerCase() + c.if.slice(1)}</dt>
                                    <dd className="font-semibold text-gray-900 pl-5 border-l-[3px] border-brand-gold">{c.then}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div>
                        <p className={kicker}>On the road</p>
                        <h2 className={`${h2} mt-3`}>The drive, honestly</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>The route follows the Dammam–Riyadh highway (Highway 40) west across open desert for most of its 400 km. It’s a straightforward, well-used road with service stations for fuel, coffee and prayer along the way.</p>
                            <p>The part that changes most is the last stretch into Riyadh. Morning and evening rush hours can add noticeable time, so for meetings or flights we suggest a pickup with a margin.</p>
                            <p>Coming back the same day? Tell us roughly when your meeting ends and the driver will be ready.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={kicker}>FAQ</p>
                        <h2 id="faq" className={`${h2} mt-3`}>Dammam to Riyadh — questions</h2>
                        <p className="mt-4 text-gray-700">
                            Ask anything on{' '}
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                        </p>
                    </div>
                    <div className="space-y-3">
                        {FAQS.map(f => (
                            <details key={f.q} className="group rounded-lg bg-white ring-1 ring-gray-200 open:ring-gray-900">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="flex-none mt-1 text-xl leading-none text-[#8A6A00] transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="px-5 pb-5 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="border-t border-gray-200 py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">Related routes and services</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Riyadh to Dammam', '/routes/riyadh-to-dammam'],
                            ['Dammam Airport to Riyadh', '/routes/dammam-airport-to-riyadh'],
                            ['Al Khobar to Riyadh', '/routes/khobar-to-riyadh'],
                            ['Jubail to Riyadh', '/routes/jubail-to-riyadh'],
                            ['Dammam to Bahrain', '/routes/dammam-to-bahrain'],
                            ['Riyadh to Makkah', '/routes/riyadh-to-makkah'],
                            ['Dammam taxi', '/locations/dammam'],
                            ['Riyadh taxi', '/locations/riyadh'],
                            ['Dammam Airport transfer', '/services/dammam-airport-transfer'],
                            ['Business travel', '/services/business-travel'],
                            ['KAFD corporate chauffeur', '/services/riyadh-kafd-corporate-chauffeur'],
                            ['Price list', '/pricing'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Dammam to Riyadh, from SAR 500</h2>
                        <p className="mt-2 text-gray-800 max-w-xl">Send your pickup, Riyadh address, date and passengers — we reply with a price.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-gray-900 px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md border-2 border-gray-900 px-6 font-bold hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Fill in the form
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
