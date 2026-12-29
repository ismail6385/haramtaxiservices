import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import RoutePlanner from './RoutePlanner';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/jeddah-to-riyadh';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I would like a price for a private taxi from Jeddah to Riyadh.')}`;

const TITLE = 'Jeddah to Riyadh Taxi | Private Car with Driver, ~950 km';
const DESCRIPTION =
    'Private taxi from Jeddah to Riyadh, door to door: about 950 km and 9–10 hours of driving. Toyota Camry or GMC Yukon, pickup from a Jeddah address or KAIA. Fare on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Jeddah to Riyadh taxi',
        'taxi from Jeddah to Riyadh',
        'Jeddah to Riyadh by car',
        'Jeddah to Riyadh private driver',
        'Jeddah airport to Riyadh taxi',
        'Jeddah Riyadh distance by road',
        'intercity taxi Saudi Arabia',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const ROAD = [
    { t: 'Jeddah', s: 'Pickup at your address, hotel or KAIA' },
    { t: 'Makkah area', s: 'Highway 40 runs past the city' },
    { t: 'Taif', s: 'Up into the mountains' },
    { t: 'Zalim', s: 'The long desert stretch begins' },
    { t: 'Al-Quway’iyah', s: 'Last towns before the capital' },
    { t: 'Riyadh', s: 'Drop-off at your door or KKIA' },
];

const COMPARE = [
    { k: 'Door to door', taxi: 'Yes — from your Jeddah door to your Riyadh door', fly: 'No — two airport transfers on top of the flight', drive: 'Yes' },
    { k: 'Total time', taxi: 'About 10–11.5 hours including stops', fly: 'Under 2 hours in the air, plus check-in and transfers', drive: 'About 9–10 hours plus stops' },
    { k: 'Luggage', taxi: 'What fits the vehicle you book — no baggage fees', fly: 'Airline allowance and fees apply', drive: 'What fits your car' },
    { k: 'Who drives 950 km', taxi: 'Your driver — you rest', fly: '—', drive: 'You' },
    { k: 'Stops', taxi: 'When you ask: prayer, food, fuel, rest', fly: '—', drive: 'Your choice' },
];

const VEHICLES = [
    { name: 'Toyota Camry', img: '/toyota-camry-taxi-sedan.webp', seats: 'Up to 4 passengers', bags: 'About 3 suitcases', note: 'The lower fare. Comfortable for one to three people on a long drive; four adults is snug for 950 km.', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', img: '/gmc-yukon-xl-taxi.webp', seats: 'Up to 7 passengers', bags: 'About 5–6 suitcases', note: 'More legroom, more luggage space and a calmer ride over many hours — our suggestion for families and groups of four or more.', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', img: '/hyundai-staria-family-taxi.webp', seats: 'Up to 7 passengers', bags: 'About 6 suitcases', note: 'A family van with sliding doors and easy access to the back seats.', href: '/fleet/hyundai-staria' },
];

const TIPS = [
    { t: 'Leave early', d: 'An early-morning start gets most of the desert stretch done before the afternoon heat and puts you in Riyadh by late afternoon.' },
    { t: 'Ask for stops whenever you need them', d: 'Prayer, food, fuel or simply stretching your legs — tell the driver. Stops add time but make the day far easier, especially with children.' },
    { t: 'Non-Muslim passengers', d: 'Entry into Makkah is restricted to Muslims. Mention it when you book so the driver takes a road that bypasses the city.' },
    { t: 'Send exact addresses', d: 'A Google Maps pin for both ends saves time at pickup and at drop-off in Riyadh’s large districts.' },
    { t: 'Flying out of Riyadh?', d: 'Choose Riyadh Airport (KKIA) as the drop-off and give yourself a wide margin — a 950 km drive can be slowed by traffic or weather.' },
];

const FAQS = [
    {
        q: 'How far is Jeddah from Riyadh by road?',
        a: 'About 950 km. The usual route is Highway 40, passing the Makkah area and Taif, then crossing the desert through Zalim and Al-Quway’iyah to Riyadh.',
    },
    {
        q: 'How long does a taxi from Jeddah to Riyadh take?',
        a: 'About 9–10 hours of driving. With stops for prayer, food and fuel, expect around 10 to 11.5 hours door to door.',
    },
    {
        q: 'How much is a private taxi from Jeddah to Riyadh?',
        a: 'The fare depends on the vehicle and your exact pickup and drop-off points, so we quote each trip. Send your date, addresses, passengers and luggage on WhatsApp and we reply with the price before anything is booked.',
    },
    {
        q: 'Can I be picked up at Jeddah Airport (KAIA)?',
        a: 'Yes. Pickup can be at King Abdulaziz International Airport, a Jeddah hotel or any Jeddah address. Add your flight number if you are landing first.',
    },
    {
        q: 'Can you drop me at Riyadh Airport (KKIA)?',
        a: 'Yes. Choose King Khalid International Airport as the drop-off and leave plenty of margin before your flight.',
    },
    {
        q: 'Can we stop on the way?',
        a: 'Yes. Ask the driver for stops for prayer, food, fuel or rest. If you want a longer stop, such as time in Taif, mention it when you book so it is included in the quote.',
    },
    {
        q: 'Which vehicle is best for Jeddah to Riyadh?',
        a: 'For one to three people with normal luggage a Toyota Camry works. For families, four adults, or more luggage, the GMC Yukon or Hyundai Staria gives much more room over 950 km.',
    },
    {
        q: 'How can I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted.',
    },
    {
        q: 'Do you also go from Riyadh to Jeddah?',
        a: 'Yes, the same trip in reverse. See the Riyadh to Jeddah page or send your details on WhatsApp.',
    },
];

const RELATED = [
    { t: 'Riyadh to Jeddah', s: 'The same road, reverse direction', href: '/routes/riyadh-to-jeddah' },
    { t: 'Jeddah to Taif', s: 'Mountain city on the way', href: '/routes/jeddah-to-taif' },
    { t: 'Riyadh to Makkah', s: 'Capital to the Haram', href: '/routes/riyadh-to-makkah' },
    { t: 'Riyadh to Madinah', s: 'Capital to the Prophet’s city', href: '/routes/riyadh-to-madinah' },
    { t: 'Jeddah to Dammam', s: 'Coast to coast', href: '/routes/jeddah-to-dammam' },
    { t: 'Intercity taxi', s: 'All long-distance routes', href: '/services/intercity-taxi' },
];

/* ---------------------------------------------------------------- schema */

const schema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'en',
            breadcrumb: {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
                    { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://haramtaxiservice.com/routes' },
                    { '@type': 'ListItem', position: 3, name: 'Jeddah to Riyadh', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Jeddah to Riyadh private taxi',
            serviceType: 'Intercity private transfer with driver',
            url: URL,
            description: 'Door-to-door private car with driver from Jeddah or Jeddah Airport to Riyadh, about 950 km.',
            areaServed: [
                { '@type': 'City', name: 'Jeddah' },
                { '@type': 'City', name: 'Riyadh' },
            ],
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
        },
        {
            '@type': 'FAQPage',
            '@id': `${URL}#faq`,
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

/* ------------------------------------------------------------------ page */

export default function JeddahToRiyadhPage() {
    return (
        <div className="bg-[#f4f2ec] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: the road itself ── */}
            <section className="relative overflow-hidden bg-[#0a1428] text-white">
                <Image src="/makkah-highway-scenic-route.webp" alt="" fill priority sizes="100vw" className="object-cover object-[70%_60%] opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a1428] via-[#0a1428]/85 to-[#0a1428]/30" aria-hidden="true" />

                <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8 lg:pb-20 lg:pt-12">
                    <nav aria-label="Breadcrumb" className="text-xs text-white/50">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/routes" className="hover:text-white">Routes</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white/80">Jeddah to Riyadh</span>
                    </nav>

                    <div className="mt-10 max-w-3xl">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">Intercity · Red Sea to the capital</p>
                        <h1 className="mt-3 font-display text-[2.5rem] leading-[1.03] sm:text-6xl">Jeddah to Riyadh private taxi</h1>
                        <p className="mt-5 text-lg leading-relaxed text-white/80">
                            A private car and driver from your door in Jeddah to your door in Riyadh — about <strong className="text-white">950 km</strong> and
                            <strong className="text-white"> 9–10 hours</strong> of driving on Highway 40. Pick a Toyota Camry or a GMC Yukon; we quote the fare on
                            WhatsApp before you book.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                                Get the fare on WhatsApp
                            </a>
                            <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/30 px-7 font-semibold transition hover:border-brand-gold hover:text-brand-gold">
                                Call {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>

                    {/* Road strip */}
                    <ol className="mt-14 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/15 pt-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-0">
                        {ROAD.map((r, i) => (
                            <li key={r.t} className="relative lg:pr-4">
                                <span className={`mb-3 block h-2.5 w-2.5 rounded-full ${i === 0 || i === ROAD.length - 1 ? 'bg-brand-gold' : 'bg-white/40'}`} aria-hidden="true" />
                                <span className="block font-semibold">{r.t}</span>
                                <span className="block text-sm text-white/55">{r.s}</span>
                            </li>
                        ))}
                    </ol>
                    <div className="mt-6 flex flex-wrap gap-x-10 gap-y-2 text-sm text-white/70">
                        <span><span className="font-display text-2xl text-white">≈ 950</span> km</span>
                        <span><span className="font-display text-2xl text-white">9–10</span> hrs driving</span>
                        <span><span className="font-display text-2xl text-white">10–11.5</span> hrs with stops</span>
                    </div>
                </div>
            </section>

            {/* ── Planner ── */}
            <section aria-labelledby="plan" className="mx-auto -mt-2 max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <RoutePlanner />
            </section>

            {/* ── Taxi vs flight vs self-drive ── */}
            <section aria-labelledby="compare" className="border-y border-gray-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.6fr]">
                        <div>
                            <h2 id="compare" className="font-display text-3xl leading-tight sm:text-4xl">Taxi, flight or driving yourself?</h2>
                            <p className="mt-4 leading-relaxed text-gray-600">
                                Flying is faster if you travel light. A private taxi makes sense when you have family, a lot of luggage, or simply
                                want to go from one front door to the other without airports.
                            </p>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[38rem] text-left text-[15px]">
                                <caption className="sr-only">Comparing a private taxi, a flight and driving yourself from Jeddah to Riyadh</caption>
                                <thead>
                                    <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.12em]">
                                        <th scope="col" className="py-3 pr-4 font-semibold text-gray-500"><span className="sr-only">Factor</span></th>
                                        <th scope="col" className="bg-brand-gold-pale/60 px-4 py-3 font-semibold text-brand-navy">Private taxi</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-gray-500">Flight</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-gray-500">Self-drive</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {COMPARE.map(c => (
                                        <tr key={c.k} className="border-b border-gray-200">
                                            <th scope="row" className="py-4 pr-4 align-top font-semibold">{c.k}</th>
                                            <td className="bg-brand-gold-pale/60 px-4 py-4 align-top text-gray-800">{c.taxi}</td>
                                            <td className="px-4 py-4 align-top text-gray-600">{c.fly}</td>
                                            <td className="px-4 py-4 align-top text-gray-600">{c.drive}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Vehicles ── */}
            <section aria-labelledby="cars" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <h2 id="cars" className="max-w-xl font-display text-3xl leading-tight sm:text-4xl">Choose the car for 950 km, not for 20 minutes</h2>
                <p className="mt-3 max-w-2xl text-gray-600">On a ten-hour day, legroom and luggage space matter more than on a city ride.</p>
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
                    {VEHICLES.map((v, i) => (
                        <Link key={v.name} href={v.href} className={`group block ${i === 1 ? 'md:-mt-6' : ''}`}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-200">
                                <Image src={v.img} alt={v.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                                {i === 1 && <span className="absolute left-3 top-3 rounded-full bg-[#0a1428] px-3 py-1 text-xs font-semibold text-brand-gold">Suggested for families</span>}
                            </div>
                            <h3 className="mt-4 text-xl font-semibold group-hover:text-brand-navy">{v.name}</h3>
                            <p className="text-sm text-gray-500">{v.seats} · {v.bags}</p>
                            <p className="mt-2 leading-relaxed text-gray-700">{v.note}</p>
                        </Link>
                    ))}
                </div>
                <p className="mt-8 text-sm text-gray-500">More than 7 passengers? Ask about vans or two vehicles. Child seats can be requested and are subject to availability.</p>
            </section>

            {/* ── On the road ── */}
            <section aria-labelledby="tips" className="bg-[#0a1428] text-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:px-8 lg:py-24">
                    <div className="min-w-0">
                        <h2 id="tips" className="font-display text-3xl leading-tight sm:text-4xl">Before you set off</h2>
                        <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
                            <Image src="/taif-al-hada.webp" alt="Mountain road at Al-Hada near Taif" fill sizes="40vw" className="object-cover" />
                        </div>
                    </div>
                    <ol className="space-y-8">
                        {TIPS.map((t, i) => (
                            <li key={t.t} className="grid grid-cols-[2.5rem_1fr] gap-4">
                                <span className="font-display text-2xl text-brand-gold tabular-nums">{i + 1}</span>
                                <div>
                                    <h3 className="text-lg font-semibold">{t.t}</h3>
                                    <p className="mt-1.5 leading-relaxed text-white/70">{t.d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── How booking works + payment ── */}
            <section aria-labelledby="booking" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <h2 id="booking" className="font-display text-3xl sm:text-4xl">How booking works</h2>
                        <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                            {[
                                ['Send the trip', 'Date, departure time, both addresses, passengers and suitcases.'],
                                ['Get the fare', 'We reply with the price and the vehicle. A quotation PDF can be emailed.'],
                                ['Confirm', 'Once you confirm, the trip is booked. Nothing is booked before that.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="border-t-2 border-gray-900 pt-4">
                                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Step {i + 1}</span>
                                    <h3 className="mt-1 text-lg font-semibold">{t}</h3>
                                    <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600">{d}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <aside className="rounded-2xl border border-gray-200 bg-white p-6">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Paying</h3>
                        <p className="mt-2 leading-relaxed text-gray-700">
                            Cash, bank transfer or card. Card, online and POS payments add 15% VAT; cash and bank transfer are charged at the quoted fare.
                        </p>
                        <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Language</h3>
                        <p className="mt-2 leading-relaxed text-gray-700">English-speaking drivers are available — ask when you book.</p>
                        <Link href="/booking" className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">
                            Prefer a form? Booking form →
                        </Link>
                    </aside>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-gray-200 bg-white">
                <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 id="faq" className="font-display text-3xl sm:text-4xl">Jeddah to Riyadh taxi — questions</h2>
                    <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span className="shrink-0 text-2xl font-light text-brand-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="pb-5 pr-8 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Related ── */}
            <section aria-labelledby="related" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <h2 id="related" className="font-display text-2xl">Other long-distance routes</h2>
                <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {RELATED.map(r => (
                        <li key={r.href} className="border-b border-gray-300">
                            <Link href={r.href} className="group flex items-center justify-between gap-4 py-4">
                                <span>
                                    <span className="block font-semibold group-hover:text-brand-navy">{r.t}</span>
                                    <span className="block text-sm text-gray-500">{r.s}</span>
                                </span>
                                <span className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-gold" aria-hidden="true">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-sm text-gray-500">
                    Staying in either city? See <Link href="/locations/jeddah" className="font-semibold text-brand-navy underline underline-offset-4">Jeddah</Link> and{' '}
                    <Link href="/locations/riyadh" className="font-semibold text-brand-navy underline underline-offset-4">Riyadh</Link>.
                </p>
            </section>

            {/* ── Closing CTA ── */}
            <section className="bg-brand-gold-pale">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl">Ready to plan the drive?</h2>
                        <p className="mt-1 text-gray-700">Send your date and addresses — we reply with the fare and vehicle.</p>
                    </div>
                    <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49] sm:w-auto">
                        WhatsApp {PHONE_DISPLAY}
                    </a>
                </div>
            </section>
        </div>
    );
}
