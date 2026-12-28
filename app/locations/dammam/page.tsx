import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import DammamQuote from './DammamQuote';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/dammam';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I need a taxi in Dammam / the Eastern Province.');

const TITLE = 'Dammam Taxi | KFAC Airport, Khobar, Dhahran & Bahrain Causeway';
const DESCRIPTION =
    'Private taxi in Dammam, Al Khobar and Dhahran: King Fahd Airport (DMM) pickups, Bahrain Causeway trips, Jubail and Dammam to Riyadh from SAR 500.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   Distances / times from lib/routesData.ts. Only Dammam → Riyadh has a
   published price (Camry 500 / GMC 1,000); everything else is on quote. */

const INK = '#23285E';

// Schematic map pins (not to scale). x/y in a 400×480 viewBox.
const PINS = [
    { name: 'Jubail', x: 70, y: 86, href: '/locations/dammam/jubail', anchor: 'start' as const },
    { name: 'Qatif', x: 170, y: 222, href: '/locations/dammam/qatif', anchor: 'end' as const },
    { name: 'KFAC Airport', x: 108, y: 256, href: '/locations/dammam/kfac-airport', anchor: 'middle' as const },
    { name: 'Dammam', x: 205, y: 266, href: '#quote', anchor: 'end' as const, main: true },
    { name: 'Dhahran', x: 192, y: 322, href: '/locations/dammam/dhahran', anchor: 'end' as const },
    { name: 'Al Khobar', x: 244, y: 304, href: '/locations/dammam/khobar', anchor: 'start' as const },
    { name: 'Bahrain', x: 345, y: 350, href: '/locations/dammam/bahrain-causeway', anchor: 'middle' as const },
];

const BOARD = [
    { to: 'King Fahd Airport (DMM)', km: '≈ 45 km', time: '35–45 min', href: '/routes/dammam-airport-to-dammam' },
    { to: 'Al Khobar', km: '≈ 30 km', time: '≈ 30 min', href: '/routes/dammam-to-khobar' },
    { to: 'Dhahran', km: '≈ 15 km', time: '≈ 20 min', href: '/locations/dammam/dhahran' },
    { to: 'Qatif', km: '≈ 25 km', time: '≈ 30 min', href: '/locations/dammam/qatif' },
    { to: 'Half Moon Bay', km: '≈ 50 km', time: '≈ 45 min', href: '/routes/dammam-to-half-moon-bay' },
    { to: 'Jubail', km: '≈ 100 km', time: '≈ 1 hr', href: '/routes/dammam-to-jubail' },
    { to: 'Al Ahsa (Hofuf)', km: '≈ 135 km', time: '≈ 1.5 hrs', href: '/routes/dammam-to-al-ahsa' },
    { to: 'Manama, Bahrain', km: '≈ 70 km', time: '1.5–3 hrs', href: '/routes/dammam-to-bahrain', note: 'incl. border' },
    { to: 'Riyadh', km: '≈ 400 km', time: '≈ 4 hrs', href: '/routes/dammam-to-riyadh', price: 'from SAR 500' },
    { to: 'Makkah', km: '≈ 1,250 km', time: '12–13 hrs', href: '/routes/dammam-to-makkah' },
];

const AIRPORT_STEPS = [
    { h: 'Send your flight', d: 'Share the flight number and landing time when you book. If the flight changes, message us on WhatsApp.' },
    { h: 'Get your driver’s details', d: 'Before you fly we send the driver’s name, number and where to meet in the arrivals hall.' },
    { h: 'Clear passport control and customs', d: 'Then message the driver. KFAC is a big airport, so give yourself a few minutes to reach the meeting point.' },
    { h: 'Ride into the city', d: 'About 35–45 minutes to central Dammam and 40–50 minutes to Al Khobar, depending on traffic.' },
];

const CAUSEWAY = [
    { h: 'Documents for everyone', d: 'A valid passport or GCC ID for each passenger, and a Bahrain visa if your nationality needs one. Saudi residents also need a valid exit and re-entry visa. Check the official requirements before you travel.' },
    { h: 'Two border posts', d: 'The King Fahd Causeway is about 25 km long, with Saudi and Bahraini checks on the island in the middle. The queues there decide how long the trip takes.' },
    { h: 'Busy times', d: 'Weekend evenings and public holidays are usually the busiest, especially heading into Bahrain on Thursday and back on Saturday. Leave early if you have a flight or a meeting.' },
    { h: 'One price for the car', d: 'Dammam or Khobar to Manama, Bahrain Airport or your hotel is quoted per vehicle. Tell us if you need a return the same day.' },
];

const AREAS = [
    { name: 'Al Khobar', d: 'The corniche, malls and business district — and the road to the Causeway.', href: '/locations/dammam/khobar' },
    { name: 'Dhahran', d: 'Between Dammam and Khobar: the Aramco area, KFUPM and Ithra.', href: '/locations/dammam/dhahran' },
    { name: 'KFAC Airport (DMM)', d: 'King Fahd International Airport, well north-west of the city.', href: '/locations/dammam/kfac-airport' },
    { name: 'Jubail', d: 'The industrial city and Jubail town, about an hour north.', href: '/locations/dammam/jubail' },
    { name: 'Bahrain Causeway', d: 'Crossing to Manama by car: documents, timing and tips.', href: '/locations/dammam/bahrain-causeway' },
    { name: 'Qatif', d: 'The old town, corniche and palm groves just north of Dammam.', href: '/locations/dammam/qatif' },
];

const TIPS = [
    { h: 'Compounds and site gates', d: 'Residential compounds, Aramco areas and industrial sites have controlled gates. We drop you at the gate or visitor centre; going further in depends on your own pass or host.' },
    { h: 'The airport is far out', d: 'KFAC sits well outside the city, so a late booking or an underestimated drive is the classic way to miss a flight. Plan about an hour from Dammam or Khobar.' },
    { h: 'Three cities, one area', d: 'Dammam, Dhahran and Al Khobar run into each other. Give us the hotel name, district or a map pin so the driver goes to the right one.' },
    { h: 'Long drives west', d: 'Riyadh is about four hours away. Makkah, Madinah and Jeddah are full-day drives — tell us if you want breaks or an overnight stop.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', fit: 'Business trips and airport runs, up to 4 people', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', fit: 'Families with suitcases, up to 7', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', fit: 'Executives and families wanting more room, up to 7', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', fit: 'Work crews and groups, up to 11', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
    { name: 'Toyota Coaster', kind: 'Minibus', fit: 'Larger groups and site shuttles, up to 17', img: '/toyota-coaster-minibus.webp', href: '/fleet/toyota-coaster' },
];

const FAQS = [
    { q: 'How far is King Fahd International Airport (DMM) from Dammam?', a: 'About 45 km from central Dammam, which is around 35–45 minutes by car. Al Khobar is about 50 km away (40–50 minutes). Allow about an hour when you are going to catch a flight.' },
    { q: 'How do I book a taxi from KFAC Airport?', a: 'Send your flight number, landing time and destination through the form or WhatsApp. We confirm the price for the vehicle, then send the driver’s name, number and meeting point before you fly.' },
    { q: 'Can I take a taxi from Dammam to Bahrain?', a: 'Yes. We drive from Dammam, Khobar or Dhahran across the King Fahd Causeway to Manama, Bahrain Airport or your hotel. It is about 70 km and usually takes 1.5 to 3 hours including both border checks. The price is quoted per vehicle.' },
    { q: 'What documents do I need to cross the Causeway?', a: 'Every passenger needs a valid passport or GCC ID, plus a Bahrain visa if their nationality requires one. Residents of Saudi Arabia also need a valid exit and re-entry visa. Requirements change, so check the official sources before you travel.' },
    { q: 'How much is a taxi from Dammam to Riyadh?', a: 'From SAR 500 in a Toyota Camry and SAR 1,000 in a GMC Yukon, per vehicle. The drive is about 400 km and takes roughly 4 hours.' },
    { q: 'What is the difference between Dammam, Dhahran and Al Khobar?', a: 'They are three cities that have grown into one metro area. Dammam is the provincial capital and port, Dhahran is home to Aramco and KFUPM, and Al Khobar has the corniche, malls and the road to the Bahrain Causeway. Most trips between them take 20–30 minutes.' },
    { q: 'Can you take me into an Aramco compound or industrial site?', a: 'We take you to the gate or visitor centre. Entry beyond that depends on your own permit, pass or host, so arrange access with them before the trip.' },
    { q: 'Do you go to Jubail?', a: 'Yes. Jubail is about 100 km north of Dammam, roughly one hour. Tell us whether you need Jubail town or the industrial city and the gate or company name.' },
    { q: 'Can I hire a car with a driver by the hour or for the day?', a: 'Yes, for meetings, site visits or shopping with several stops. Send the start time, how long you need and the stops, and we quote for the vehicle.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Haram Taxi Service — Dammam and the Eastern Province',
        description: 'Private taxi and car-with-driver service in Dammam, Al Khobar, Dhahran, Qatif and Jubail, with King Fahd International Airport transfers, Bahrain Causeway trips and intercity routes.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733', email: 'booking@haramtaxiservice.com' },
        areaServed: [
            { '@type': 'City', name: 'Dammam' },
            { '@type': 'City', name: 'Al Khobar' },
            { '@type': 'City', name: 'Dhahran' },
            { '@type': 'City', name: 'Qatif' },
            { '@type': 'City', name: 'Jubail' },
            { '@type': 'Airport', name: 'King Fahd International Airport', iataCode: 'DMM' },
        ],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://haramtaxiservice.com/locations' },
            { '@type': 'ListItem', position: 3, name: 'Dammam', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'text-3xl md:text-[2.4rem] font-bold leading-[1.1] tracking-tight';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#23285E] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#23285E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-md bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

function RegionMap() {
    return (
        <svg viewBox="0 0 400 480" role="img" aria-labelledby="dmm-map-t" className="w-full h-auto">
            <title id="dmm-map-t">Schematic map of the Dammam area: Jubail, Qatif, King Fahd Airport, Dammam, Dhahran, Al Khobar and the Causeway to Bahrain</title>
            {/* sea */}
            <path d="M95 0 L88 84 L130 150 L176 214 L218 262 L258 304 L252 360 L228 420 L204 480 L400 480 L400 0 Z" fill="#2E3575" />
            <text x="320" y="150" fill="#ffffff" fillOpacity="0.35" fontSize="13" letterSpacing="4" textAnchor="middle">ARABIAN GULF</text>
            {/* Bahrain */}
            <path d="M330 318 Q352 312 362 330 L366 380 Q360 420 342 424 Q328 410 330 372 Z" fill="#3B4387" stroke="#ffffff" strokeOpacity="0.25" />
            {/* coast line */}
            <path d="M95 0 L88 84 L130 150 L176 214 L218 262 L258 304 L252 360 L228 420 L204 480" fill="none" stroke="#FFCC00" strokeOpacity="0.5" strokeWidth="1.5" />
            {/* roads */}
            <g fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="4 5">
                <path d="M70 86 L170 222 L205 266" />
                <path d="M108 256 L205 266" />
                <path d="M205 266 L192 322 L244 304 L205 266" />
            </g>
            {/* causeway */}
            <path d="M252 318 L332 340" stroke="#FFCC00" strokeWidth="3" />
            <text x="290" y="318" fill="#FFCC00" fontSize="10" textAnchor="middle" transform="rotate(15 290 318)">Causeway ≈ 25 km</text>
            {PINS.map(p => (
                <a key={p.name} href={p.href} aria-label={p.main ? 'Dammam — get a quote' : `${p.name} taxi guide`}>
                    <circle cx={p.x} cy={p.y} r={p.main ? 9 : 6} fill={p.main ? '#FFCC00' : '#ffffff'} stroke={INK} strokeWidth="2" />
                    {p.main && <circle cx={p.x} cy={p.y} r="16" fill="none" stroke="#FFCC00" strokeOpacity="0.5" />}
                    <text
                        x={p.anchor === 'start' ? p.x + 14 : p.anchor === 'end' ? p.x - 14 : p.x}
                        y={p.anchor === 'middle' ? p.y + 24 : p.y + 4}
                        textAnchor={p.anchor}
                        fill="#ffffff"
                        fontSize={p.main ? 16 : 13}
                        fontWeight={p.main ? 700 : 600}
                        className="hover:underline"
                    >
                        {p.name}
                    </text>
                </a>
            ))}
            <text x="12" y="470" fill="#ffffff" fillOpacity="0.4" fontSize="10">Not to scale</text>
        </svg>
    );
}

export default function DammamPage() {
    return (
        <div className="bg-[#F4F5F9] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — headline + schematic region map */}
            <section className="bg-[#23285E] text-white">
                <div className={`${wrap} pt-6 pb-12 lg:pb-0`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/locations" className="hover:text-white underline-offset-4 hover:underline">Locations</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Dammam</li>
                        </ol>
                    </nav>
                    <div className="mt-8 grid lg:grid-cols-12 gap-10 items-end">
                        <div className="lg:col-span-7 lg:pb-16">
                            <p className={`${kicker} text-brand-gold`}>Eastern Province · Saudi Arabia</p>
                            <h1 className="mt-4 text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight">
                                Dammam Taxi — Airport, Khobar, Dhahran and the Road to Bahrain
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
                                A private car with your own driver across the Dammam metro area: King Fahd International Airport (DMM),
                                Al Khobar, Dhahran, Qatif and Jubail, over the Causeway to Bahrain, and long-distance to Riyadh and beyond.
                                One price for the whole vehicle, agreed before you travel.
                            </p>
                            <ul className="mt-8 flex flex-wrap gap-2 text-sm">
                                {[['#trip-kfac-arrival', 'Airport pickup'], ['#trip-bahrain', 'To Bahrain'], ['#trip-riyadh', 'To Riyadh · from SAR 500'], ['#trip-hourly', 'By the hour']].map(([h, t]) => (
                                    <li key={h}>
                                        <a href={h} className="inline-flex min-h-[44px] items-center rounded-full border border-white/30 px-4 font-semibold hover:bg-white hover:text-[#23285E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</a>
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                                <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold text-white underline decoration-brand-gold decoration-2 underline-offset-4">Call {PHONE_DISPLAY}</a>
                            </div>
                        </div>
                        <div className="lg:col-span-5 max-w-md w-full mx-auto">
                            <RegionMap />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== PLANNER */}
            <section id="quote" className="scroll-mt-20 py-14 lg:py-20">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-[#23285E]`}>Plan a trip</p>
                            <h2 className={`mt-3 ${h2}`}>Where are you going in the Eastern Province?</h2>
                        </div>
                        <p className="max-w-sm text-gray-600">Pick the trip, add your details and send them on WhatsApp. We reply with the price for the vehicle.</p>
                    </div>
                    <div className="mt-8 rounded-lg bg-white p-5 sm:p-8 shadow-[0_1px_0_rgba(0,0,0,0.04),0_20px_40px_-28px_rgba(35,40,94,0.45)] border border-gray-200">
                        <DammamQuote />
                    </div>
                </div>
            </section>

            {/* ============================== DEPARTURE BOARD */}
            <section className="bg-[#14173A] text-white py-14 lg:py-20">
                <div className={wrap}>
                    <div className="grid lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-4">
                            <p className={`${kicker} text-brand-gold`}>From central Dammam</p>
                            <h2 className={`mt-3 ${h2}`}>Distances and driving times</h2>
                            <p className="mt-4 text-white/70 leading-relaxed">Typical times without heavy traffic. Rush hour in the metro area, border queues and stops add time.</p>
                        </div>
                        <div className="lg:col-span-8 overflow-x-auto">
                            <table className="w-full min-w-[540px] text-left font-mono">
                                <caption className="sr-only">Taxi distances and driving times from Dammam</caption>
                                <thead className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                                    <tr className="border-b border-white/20">
                                        <th scope="col" className="py-3 pr-4 font-bold">Destination</th>
                                        <th scope="col" className="py-3 pr-4 font-bold">Distance</th>
                                        <th scope="col" className="py-3 pr-4 font-bold">Drive</th>
                                        <th scope="col" className="py-3 font-bold">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {BOARD.map(b => (
                                        <tr key={b.to} className="border-b border-white/10">
                                            <th scope="row" className="py-3 pr-4 font-sans font-semibold">
                                                <Link href={b.href} className="hover:text-brand-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">{b.to}</Link>
                                                {b.note && <span className="ml-2 text-xs font-normal text-white/50">{b.note}</span>}
                                            </th>
                                            <td className="py-3 pr-4 text-white/80">{b.km}</td>
                                            <td className="py-3 pr-4 text-brand-gold">{b.time}</td>
                                            <td className="py-3 text-white/80">{b.price ?? 'On quote'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== AIRPORT + CAUSEWAY (split) */}
            <section className="py-14 lg:py-20">
                <div className={`${wrap} grid lg:grid-cols-2 gap-6`}>
                    <article id="airport" className="scroll-mt-20 rounded-lg bg-white border border-gray-200 p-6 sm:p-8">
                        <p className={`${kicker} text-[#23285E]`}>King Fahd International · DMM</p>
                        <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">Arriving at KFAC Airport</h2>
                        <ol className="mt-6 space-y-5">
                            {AIRPORT_STEPS.map((s, i) => (
                                <li key={s.h} className="grid grid-cols-[2.5rem_1fr] gap-3">
                                    <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-md bg-[#23285E] font-mono font-bold text-brand-gold">{String(i + 1).padStart(2, '0')}</span>
                                    <div>
                                        <h3 className="font-semibold">{s.h}</h3>
                                        <p className="mt-1 text-sm text-gray-700 leading-relaxed">{s.d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-6 flex flex-wrap gap-x-6">
                            <a href="#trip-kfac-arrival" className={textLink}>Quote an airport pickup →</a>
                            <Link href="/locations/dammam/kfac-airport" className={textLink}>KFAC Airport guide</Link>
                        </div>
                    </article>

                    <article id="bahrain" className="scroll-mt-20 rounded-lg bg-[#FFF8DC] border border-[#F0DE9A] p-6 sm:p-8">
                        <p className={`${kicker} text-[#8A6A00]`}>King Fahd Causeway</p>
                        <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">Dammam or Khobar to Bahrain by car</h2>
                        <dl className="mt-6 space-y-5">
                            {CAUSEWAY.map(c => (
                                <div key={c.h}>
                                    <dt className="font-semibold">{c.h}</dt>
                                    <dd className="mt-1 text-sm text-gray-700 leading-relaxed">{c.d}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-6 flex flex-wrap gap-x-6">
                            <a href="#trip-bahrain" className={textLink}>Quote a Bahrain trip →</a>
                            <Link href="/routes/dammam-to-bahrain" className={textLink}>Dammam to Bahrain route</Link>
                        </div>
                    </article>
                </div>
            </section>

            {/* ============================== AREA GUIDES — index list */}
            <section className="bg-white border-y border-gray-200 py-14 lg:py-20">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-[#23285E]`}>Area guides</p>
                        <h2 className={`mt-3 ${h2}`}>Taxi guides for the Dammam area</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">Local details for each part of the metro area — what is where, how long it takes and what to tell the driver.</p>
                    </div>
                    <ul className="lg:col-span-8 border-t border-gray-200">
                        {AREAS.map((a, i) => (
                            <li key={a.href} className="border-b border-gray-200">
                                <Link href={a.href} className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span aria-hidden="true" className="font-mono text-sm text-gray-400">{String(i + 1).padStart(2, '0')}</span>
                                    <span>
                                        <span className="block text-xl font-bold group-hover:text-[#23285E]">{a.name}</span>
                                        <span className="mt-1 block text-sm text-gray-600">{a.d}</span>
                                    </span>
                                    <span aria-hidden="true" className="text-xl text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#23285E]">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== INTERCITY FEATURE */}
            <section className="py-14 lg:py-20">
                <div className={`${wrap} grid lg:grid-cols-12 gap-8 items-center`}>
                    <div className="lg:col-span-5">
                        <p className={`${kicker} text-[#23285E]`}>Most asked intercity trip</p>
                        <h2 className={`mt-3 ${h2}`}>Dammam to Riyadh, door to door</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            About 400 km and roughly four hours on the Riyadh–Dammam highway. Leave when it suits you and arrive at the address
                            you need, not at a station or terminal.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-x-6">
                            <a href="#trip-riyadh" className={textLink}>Quote Dammam → Riyadh →</a>
                            <Link href="/routes/dammam-to-riyadh" className={textLink}>Route details</Link>
                        </div>
                    </div>
                    <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                        {[
                            { name: 'Toyota Camry', kind: 'Sedan · up to 4', price: 'SAR 500', img: '/toyota-camry-taxi-sedan.webp' },
                            { name: 'GMC Yukon', kind: 'SUV · up to 7', price: 'SAR 1,000', img: '/gmc-yukon-xl-taxi.webp' },
                        ].map(v => (
                            <figure key={v.name} className="rounded-lg overflow-hidden bg-white border border-gray-200">
                                <div className="relative aspect-[16/10] bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} for the Dammam to Riyadh trip`} fill sizes="(min-width:1024px) 28vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <figcaption className="flex items-end justify-between gap-3 p-4">
                                    <span>
                                        <span className="block font-bold">{v.name}</span>
                                        <span className="block text-sm text-gray-600">{v.kind}</span>
                                    </span>
                                    <span className="text-right">
                                        <span className="block text-[11px] uppercase tracking-[0.14em] text-gray-500">From</span>
                                        <span className="block text-2xl font-bold text-[#23285E]">{v.price}</span>
                                    </span>
                                </figcaption>
                            </figure>
                        ))}
                        <p className="sm:col-span-2 text-sm text-gray-600">
                            Per vehicle. Staria, Hiace and Coaster quoted on request. Also driving to{' '}
                            <Link href="/routes/dammam-to-makkah" className="underline underline-offset-2">Makkah</Link>,{' '}
                            <Link href="/routes/dammam-to-madinah" className="underline underline-offset-2">Madinah</Link>,{' '}
                            <Link href="/routes/dammam-to-jeddah" className="underline underline-offset-2">Jeddah</Link> and{' '}
                            <Link href="/routes/dammam-to-al-ahsa" className="underline underline-offset-2">Al Ahsa</Link>.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============================== LOCAL TIPS */}
            <section className="bg-white border-y border-gray-200 py-14 lg:py-20">
                <div className={wrap}>
                    <p className={`${kicker} text-[#23285E]`}>Good to know</p>
                    <h2 className={`mt-3 ${h2} max-w-2xl`}>Getting around Dammam without surprises</h2>
                    <dl className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
                        {TIPS.map(t => (
                            <div key={t.h} className="border-l-4 border-brand-gold pl-5">
                                <dt className="text-lg font-bold">{t.h}</dt>
                                <dd className="mt-2 text-gray-700 leading-relaxed">{t.d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== VEHICLES — horizontal strip */}
            <section className="py-14 lg:py-20">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-[#23285E]`}>Vehicles</p>
                            <h2 className={`mt-3 ${h2}`}>From a sedan to a 17-seat minibus</h2>
                        </div>
                        <Link href="/fleet" className={textLink}>Compare the fleet</Link>
                    </div>
                    <ul className="mt-8 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="snap-start shrink-0 w-[78%] sm:w-[45%] lg:w-[calc((100%-4rem)/5)]">
                                <Link href={v.href} className="block h-full rounded-lg bg-white border border-gray-200 overflow-hidden hover:border-[#23285E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="relative aspect-[4/3] bg-gray-100">
                                        <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()}`} fill sizes="(min-width:1024px) 18vw, (min-width:640px) 45vw, 78vw" className="object-cover" />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold">{v.name}</h3>
                                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{v.kind}</p>
                                        <p className="mt-2 text-sm text-gray-700">{v.fit}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="bg-white border-t border-gray-200 py-14 lg:py-20">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-[#23285E]`}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Dammam taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 text-gray-700 leading-relaxed max-w-3xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="py-14">
                <div className={wrap}>
                    <h2 className="text-2xl font-bold">Related services and cities</h2>
                    <ul className="mt-6 flex flex-wrap gap-3">
                        {[
                            ['/services/dammam-airport-transfer', 'Dammam airport transfer'],
                            ['/services/hourly-chauffeur', 'Hourly chauffeur'],
                            ['/services/business-travel', 'Business travel'],
                            ['/routes/riyadh-to-dammam', 'Riyadh to Dammam'],
                            ['/routes/khobar-to-bahrain', 'Khobar to Bahrain'],
                            ['/routes/dammam-airport-to-jubail', 'DMM Airport to Jubail'],
                            ['/locations/riyadh', 'Taxi in Riyadh'],
                            ['/locations', 'All locations'],
                        ].map(([href, t]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-gray-300 bg-white px-4 text-sm font-semibold hover:border-[#23285E] hover:text-[#23285E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-[#23285E] text-white py-14">
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold tracking-tight">Need a car in Dammam?</h2>
                        <p className="mt-2 text-white/75">Send the pickup, drop-off and time. We confirm the vehicle and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#quote" className="inline-flex items-center justify-center min-h-[48px] rounded-md bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan my trip</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
