import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TabukBooking from './TabukBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/tabuk';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for private transport in Tabuk.');

const TITLE = 'Tabuk Taxi Service | Airport, NEOM & Private Transfers';
const DESCRIPTION =
    'Book private transportation in Tabuk for airport transfers, NEOM-area journeys, AlUla, Wadi Disah, Haql and intercity travel. Request a quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   Distances are rounded ranges reconciled from mapping sources (Dec 2026).
   Keep these in step with lib/routesData.ts. */

const TIMES = [
    { dest: 'Tabuk Airport (TUU)', km: '3–6 km', time: '10–15 min', note: 'Depends on where you stay in the city', href: '/locations/tabuk/tabuk-airport' },
    { dest: 'NEOM area (Sharma / NEOM Bay)', km: '150–220 km', time: '2–3 hrs', note: 'Varies a lot by exact NEOM destination', href: '/routes/tabuk-to-neom' },
    { dest: 'Halat Ammar border', km: '110–120 km', time: '1.5 hrs', note: 'Saudi border crossing to Jordan', href: '/routes/tabuk-to-jordan-border' },
    { dest: 'Haql', km: '225–230 km', time: '2.5–3 hrs', note: 'Gulf of Aqaba coast', href: '/routes/tabuk-to-haql' },
    { dest: 'Wadi Disah (Al Disah village)', km: '250–260 km', time: '3 hrs', note: 'Unpaved tracks inside the wadi', href: '/routes/tabuk-to-wadi-disah' },
    { dest: 'AlUla', km: '295–300 km', time: '3.5–4.5 hrs', note: 'To AlUla town; sites are further', href: '/routes/tabuk-to-alula' },
    { dest: 'Madinah', km: '620–630 km', time: '6.5–8 hrs', note: 'Long drive — plan rest stops', href: '/routes/tabuk-to-madinah' },
    { dest: 'Jeddah', km: '950–980 km', time: '10–13 hrs', note: 'Very long; consider an overnight split', href: '/routes/tabuk-to-jeddah' },
    { dest: 'Riyadh', km: '1,350 km', time: '13–15 hrs', note: 'Very long; plan well in advance', href: '/routes/tabuk-to-riyadh' },
];

const OVERVIEW = [
    { t: 'Airport transfers', d: 'TUU arrivals and departures to hotels and homes.', href: '#airport' },
    { t: 'City transport', d: 'Private point-to-point rides around Tabuk.', href: '#book-city' },
    { t: 'NEOM area', d: 'Public destinations, or sites you are authorised to enter.', href: '#neom' },
    { t: 'AlUla', d: 'Door-to-door to your AlUla hotel or meeting point.', href: '#alula' },
    { t: 'Wadi Disah', d: 'Planned drop-off and return for the canyon.', href: '#disah' },
    { t: 'Haql & coast', d: 'Gulf of Aqaba towns and resorts.', href: '#haql' },
    { t: 'Intercity', d: 'Madinah, Jeddah, Riyadh and beyond.', href: '#times' },
];

const NEOM_POINTS = [
    { t: 'Usually public', items: ['Hotels and resorts in the Sharma / NEOM Bay area', 'NEOM Bay Airport (passenger terminal)', 'Towns along the coast, such as Duba'] },
    { t: 'Authorisation needed', items: ['The Line and other active project areas', 'Oxagon and industrial or port sites', 'Worker accommodation and site camps', 'Island access points such as Sindalah — check with your host'] },
];

const VEHICLES = [
    { t: 'Sedan', for: 'Individuals, couples and small parties with light luggage.', href: '/fleet/toyota-camry', link: 'Toyota Camry' },
    { t: 'SUV', for: 'Families or anyone wanting more room on long drives.', href: '/fleet/gmc-yukon', link: 'GMC Yukon' },
    { t: 'Family van', for: 'Families with children and more luggage.', href: '/fleet/hyundai-staria', link: 'Hyundai Staria' },
    { t: 'Group van', for: 'Larger families, teams and groups.', href: '/fleet/toyota-hiace', link: 'Toyota Hiace' },
];

const ROUTES = [
    { href: '/routes/tabuk-to-neom', t: 'Tabuk to NEOM', d: 'Exact destination decides the distance.', est: '150–220 km' },
    { href: '/routes/tabuk-to-alula', t: 'Tabuk to AlUla', d: 'Heritage town and hotels.', est: '~300 km' },
    { href: '/routes/tabuk-to-haql', t: 'Tabuk to Haql', d: 'Gulf of Aqaba coast.', est: '~225 km' },
    { href: '/routes/tabuk-to-wadi-disah', t: 'Tabuk to Wadi Disah', d: 'Drop-off point agreed in advance.', est: '~255 km' },
    { href: '/routes/tabuk-to-jordan-border', t: 'Tabuk to Jordan border', d: 'To the Halat Ammar crossing.', est: '~115 km' },
    { href: '/routes/tabuk-to-madinah', t: 'Tabuk to Madinah', d: 'Long intercity transfer.', est: '~625 km' },
    { href: '/routes/tabuk-to-jeddah', t: 'Tabuk to Jeddah', d: 'Very long — consider splitting.', est: '~965 km' },
    { href: '/routes/tabuk-to-riyadh', t: 'Tabuk to Riyadh', d: 'Cross-country journey.', est: '~1,350 km' },
];

const SERVICES = [
    { href: '/services/tabuk-airport-transfer', t: 'Tabuk Airport Transfer' },
    { href: '/services/chauffeur-service', t: 'Private Chauffeur Service' },
    { href: '/services/group-transport', t: 'Group Transportation' },
    { href: '/services/intercity-taxi', t: 'Intercity Taxi' },
];

const AREA_PAGES = [
    { href: '/locations/tabuk/tabuk-airport', t: 'Tabuk Airport' },
    { href: '/locations/tabuk/neom', t: 'NEOM' },
    { href: '/locations/tabuk/alula', t: 'AlUla' },
    { href: '/locations/tabuk/haql', t: 'Haql' },
    { href: '/locations/tabuk/wadi-disah', t: 'Wadi Disah' },
    { href: '/locations/tabuk/tabuk-castle', t: 'Tabuk Castle' },
];

const FAQS = [
    { q: 'How can I book a taxi from Tabuk Airport?', a: 'Send your flight number, arrival date and time, passengers, bags and destination through the form or on WhatsApp. We confirm availability, the quote and where to meet the driver before you fly.' },
    { q: 'How far is Tabuk Airport from the city?', a: 'Prince Sultan bin Abdulaziz Airport (TUU) is close to the city — roughly 3–6 km depending on where you are staying, usually 10–15 minutes by car.' },
    { q: 'Can I book a private transfer from Tabuk to NEOM?', a: 'Yes, to destinations you are allowed to visit. NEOM is a large region, so give us the exact destination — a hotel in Sharma, NEOM Bay Airport or a named site. Distances range from about 150 to 220 km.' },
    { q: 'Can a taxi take me to The Line or another NEOM project site?', a: 'Only if you already have authorisation from your host or employer. Project areas are controlled; we cannot arrange permits or guarantee entry. Without authorisation, we can take you to a public point instead.' },
    { q: 'How do I arrange a Tabuk to AlUla transfer?', a: 'Send your Tabuk pickup, your AlUla hotel or meeting point and your date. The drive to AlUla is about 295–300 km and usually 3.5–4.5 hours. Tickets and guided tours for sites like Hegra are booked separately.' },
    { q: 'Can I book transportation to Wadi Disah?', a: 'Yes. Wadi Disah is about 250–260 km from Tabuk. Ordinary cars can reach the paved approach, but the tracks inside the wadi are unpaved, so we agree a suitable drop-off point in advance. Plan your return at the same time.' },
    { q: 'Is return transportation available for Haql?', a: 'You can book a return when you request the trip — either a separate pickup at an agreed time or, if agreed in the quote, the driver waiting. Arrange it before you go, as finding transport back from remote areas can be difficult.' },
    { q: 'Can I book a transfer from Tabuk to Madinah?', a: 'Yes. It is about 620–630 km and typically 6.5–8 hours with stops. Send your pickup, Madinah hotel, date and group details for a quote.' },
    { q: 'How long does it take to travel from Tabuk to Jeddah?', a: 'Around 10–13 hours for roughly 950–980 km, depending on stops and traffic. Many travellers prefer to split such a long drive; ask if you would like an overnight stop on the way.' },
    { q: 'Can I travel from Tabuk to the Jordan border?', a: 'Yes, to the Halat Ammar crossing, about 110–120 km from Tabuk. A border drop-off is not the same as a cross-border transfer — tell us whether you need the trip to end at the border.' },
    { q: 'Can a vehicle take me from Tabuk into Jordan?', a: 'Only if cross-border permissions for the vehicle and driver are confirmed in advance, which is not always possible. Passport, visa and entry requirements are your responsibility, and border processing time is outside our control.' },
    { q: 'Which vehicle should I choose for my passengers and luggage?', a: 'A sedan for up to a few travellers with light luggage, an SUV or family van for families, and a group van for larger parties. Tell us passengers and bags and we suggest the right vehicle.' },
    { q: 'How do I get a quote for a Tabuk taxi?', a: 'Fill in the form at the top of this page and send it on WhatsApp, or use the booking form. Quotes are route-specific and for the whole vehicle; we reply after checking availability.' },
    { q: 'Can I arrange a return journey or multiple stops?', a: 'Yes. Choose “Return” in the form and add any stops in your message. Multi-stop itineraries and waiting time are agreed in the quote before you travel.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'en',
    },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Private transport in Tabuk',
        description: 'Private transfers from Tabuk: airport, city, NEOM-area destinations, AlUla, Wadi Disah, Haql, the Jordan border and intercity journeys.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: { '@type': 'City', name: 'Tabuk' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-tight';
const sand = 'bg-[#F4EDE2]';
const btnNavy = 'inline-flex items-center justify-center min-h-[50px] px-6 rounded-md bg-brand-navy text-white font-semibold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[50px] px-6 rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

/* Schematic map of destinations around Tabuk (not to scale) */
function NorthwestMap() {
    const nodes = [
        { x: 230, y: 40, t: 'Halat Ammar', s: '~115 km', a: 'middle' as const },
        { x: 70, y: 80, t: 'Haql', s: '~225 km', a: 'middle' as const },
        { x: 40, y: 200, t: 'NEOM area', s: '150–220 km', a: 'start' as const },
        { x: 150, y: 300, t: 'Wadi Disah', s: '~255 km', a: 'middle' as const },
        { x: 360, y: 300, t: 'AlUla', s: '~300 km', a: 'middle' as const },
        { x: 440, y: 395, t: 'Madinah →', s: '~625 km', a: 'end' as const },
    ];
    const c = { x: 250, y: 160 };
    return (
        <figure className="w-full">
            <svg viewBox="0 0 480 420" role="img" aria-labelledby="nwmap-t" className="w-full h-auto">
                <title id="nwmap-t">Schematic map of destinations around Tabuk with approximate road distances</title>
                <rect x="0" y="0" width="480" height="420" rx="12" fill="#EADFCC" />
                <path d="M0 0 L120 0 C 90 60 40 120 20 220 L 0 330 Z" fill="#CFE0E6" />
                <text x="14" y="26" fontSize="11" fill="#4B6470" fontWeight="600">Gulf of Aqaba / Red Sea</text>
                {nodes.map(n => (
                    <line key={n.t} x1={c.x} y1={c.y} x2={n.x} y2={n.y} stroke="#1A1A1A" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
                ))}
                {nodes.map(n => (
                    <g key={`${n.t}-n`}>
                        <circle cx={n.x} cy={n.y} r="6" fill="#fff" stroke="#1A1A1A" strokeWidth="2" />
                        <text x={n.a === 'start' ? n.x + 10 : n.a === 'end' ? n.x - 4 : n.x} y={n.y - 12} textAnchor={n.a} fontSize="13" fontWeight="700" fill="#1A1A1A">{n.t}</text>
                        <text x={n.a === 'start' ? n.x + 10 : n.a === 'end' ? n.x - 4 : n.x} y={n.y + 22} textAnchor={n.a} fontSize="11" fill="#4A4A4A">{n.s}</text>
                    </g>
                ))}
                <circle cx={c.x} cy={c.y} r="16" fill="#FFCC00" stroke="#1A1A1A" strokeWidth="2.5" />
                <text x={c.x + 24} y={c.y + 5} fontSize="16" fontWeight="800" fill="#1A1A1A">Tabuk</text>
                <text x="466" y="408" textAnchor="end" fontSize="10" fill="#6B6B6B">Not to scale · approximate road distances</text>
            </svg>
        </figure>
    );
}

export default function TabukPage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section className={sand}>
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/locations" className="hover:text-brand-navy">Locations</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Tabuk</li>
                        </ol>
                    </nav>
                </div>
                <div className={`${wrap} pt-8 pb-14 lg:pt-12 lg:pb-20 grid gap-10 lg:grid-cols-12 items-start`}>
                    <div className="lg:col-span-6 lg:pt-4">
                        <p className={`${kicker} text-[#8A5A2B]`}>Tabuk — Gateway to the Northwest</p>
                        <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.06] md:text-[3.4rem] font-bold">
                            Tabuk Taxi Service — Airport, NEOM &amp; Private Transfers
                        </h1>
                        <p className="mt-6 text-lg text-gray-800 leading-relaxed">
                            Arrange private transportation in Tabuk for airport pickups, hotel transfers, NEOM-area journeys, AlUla,
                            Wadi Disah, Haql and long-distance travel across Saudi Arabia. Request a vehicle and route-specific quote
                            before your journey.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className={btnNavy}>Book Your Tabuk Taxi</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Get a WhatsApp Quote</a>
                        </div>
                        <div className="mt-10 hidden lg:block max-w-md">
                            <NorthwestMap />
                        </div>
                    </div>
                    <div id="book" className="lg:col-span-6 scroll-mt-24 rounded-lg bg-white shadow-sm border border-[#E2D6C3] p-5 sm:p-7">
                        <h2 className="font-serif text-2xl font-bold">Request a quote</h2>
                        <p className="mt-1 mb-5 text-sm text-gray-600">Choose a trip type — extra questions appear only when they’re needed.</p>
                        <TabukBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ overview strip */}
            <section aria-labelledby="ov-h" className="border-b border-gray-200">
                <div className={`${wrap} py-12`}>
                    <h2 id="ov-h" className="sr-only">What you can book in Tabuk</h2>
                    <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-7">
                        {OVERVIEW.map(o => (
                            <li key={o.t} className="border-t-2 border-brand-navy pt-3">
                                <a href={o.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="font-semibold group-hover:underline underline-offset-4">{o.t}</span>
                                    <span className="mt-1 block text-sm text-gray-600 leading-snug">{o.d}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-10 lg:hidden max-w-md mx-auto"><NorthwestMap /></div>
                </div>
            </section>

            {/* ------------------------------------------------ airport */}
            <section id="airport" aria-labelledby="air-h" className="py-16 lg:py-24 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-5">
                        <p className={`${kicker} text-gray-500`}>Airport</p>
                        <h2 id="air-h" className={`mt-3 ${h2}`}>Tabuk Airport taxi service</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Prince Sultan bin Abdulaziz Airport (TUU) sits close to the city — roughly 3–6 km, usually 10–15 minutes to
                            most hotels. Book ahead and we arrange a private sedan, SUV or van, subject to availability.
                        </p>
                        <a href="#book-airport" className={`${btnNavy} mt-8`}>Book an airport pickup</a>
                    </div>
                    <div className="lg:col-span-7 grid gap-6 sm:grid-cols-2">
                        {[
                            ['Pickup arrangements', 'Tell us your arrival date and time. We confirm where and how the driver will meet you when we reply.'],
                            ['Flight number', 'Add it to your request so the pickup time matches your arrival. If your plans change, message us.'],
                            ['Hotels & homes', 'Transfers to hotels, residences and compounds in Tabuk, or straight on to another city.'],
                            ['Passengers & luggage', 'Share both so we can send a vehicle that actually fits your group and bags.'],
                        ].map(([t, d]) => (
                            <div key={t} className="rounded-lg border border-gray-200 p-5">
                                <h3 className="font-semibold text-lg">{t}</h3>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ neom */}
            <section id="neom" aria-labelledby="neom-h" className="py-16 lg:py-24 bg-brand-navy text-white scroll-mt-24">
                <div className={wrap}>
                    <div className="grid gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-5">
                            <p className={`${kicker} text-brand-gold`}>NEOM</p>
                            <h2 id="neom-h" className={`mt-3 ${h2}`}>Private transfers from Tabuk to NEOM</h2>
                            <p className="mt-5 text-white/80 leading-relaxed">
                                NEOM is a large region, not a single address. Depending on where you are going, the drive from Tabuk is
                                roughly 150–220 km and 2–3 hours — so the exact destination is what we quote on.
                            </p>
                            <ul className="mt-6 space-y-3 text-white/85">
                                {[
                                    'Give us the exact destination or site name.',
                                    'A public location is different from a restricted project site.',
                                    'Some locations need permits or host authorisation — arranged by you or your host.',
                                    'Book your return in advance, especially from remote sites.',
                                ].map(x => <li key={x} className="flex gap-3"><span aria-hidden className="text-brand-gold">—</span>{x}</li>)}
                            </ul>
                            <a href="#book-neom" className="mt-8 inline-flex items-center justify-center min-h-[50px] px-6 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Request a NEOM Transfer Quote
                            </a>
                        </div>
                        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
                            {NEOM_POINTS.map(p => (
                                <div key={p.t} className="rounded-lg border border-white/20 p-6">
                                    <h3 className="font-serif text-xl font-bold">{p.t}</h3>
                                    <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                                        {p.items.map(i => <li key={i} className="flex gap-2"><span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />{i}</li>)}
                                    </ul>
                                </div>
                            ))}
                            <p className="sm:col-span-2 text-sm text-white/60">
                                We can’t arrange NEOM permits or guarantee entry. Access rules change — check with your host before you travel.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ alula */}
            <section id="alula" aria-labelledby="alula-h" className="py-16 lg:py-24 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center`}>
                    <figure>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                            <Image src="/alula-hegra-tombs.webp" alt="Nabataean rock-cut tombs at Hegra near AlUla" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-500">Hegra, near AlUla. Illustrative image.</figcaption>
                    </figure>
                    <div>
                        <p className={`${kicker} text-gray-500`}>AlUla</p>
                        <h2 id="alula-h" className={`mt-3 ${h2}`}>Tabuk to AlUla transportation</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            AlUla town is about 295–300 km from Tabuk — usually 3.5–4.5 hours by road. We arrange private door-to-door
                            transport to your hotel or meeting point, one-way or return.
                        </p>
                        <dl className="mt-6 grid gap-4 sm:grid-cols-2 text-sm">
                            <div><dt className="font-semibold">Vehicles</dt><dd className="mt-1 text-gray-600">Sedan for small parties; SUV or van for families and more luggage.</dd></div>
                            <div><dt className="font-semibold">Multi-stop days</dt><dd className="mt-1 text-gray-600">Itineraries with stops are possible by prior agreement.</dd></div>
                            <div className="sm:col-span-2"><dt className="font-semibold">Hegra, Dadan, Jabal Ikmah</dt><dd className="mt-1 text-gray-600">Popular places to visit once you arrive. Site tickets and licensed guiding are separate and not included unless your quote says so.</dd></div>
                        </dl>
                        <a href="#book-alula" className={`${textLink} mt-4`}>Request an AlUla quote <span aria-hidden>→</span></a>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ haql + disah */}
            <section aria-label="Haql and Wadi Disah" className={`${sand} py-16 lg:py-24`}>
                <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
                    <div id="haql" className="scroll-mt-24">
                        <p className={`${kicker} text-[#8A5A2B]`}>Red Sea coast</p>
                        <h2 className={`mt-3 ${h2}`}>Haql and Gulf of Aqaba transfers</h2>
                        <p className="mt-5 text-gray-800 leading-relaxed">
                            Haql is about 225–230 km from Tabuk, around 2.5–3 hours. We can take you to Haql town, coastal hotels and
                            resorts, and the shoreline south of town where the well-known shipwreck can be seen — tell us the exact spot.
                        </p>
                        <p className="mt-4 text-gray-800 leading-relaxed">
                            Plan it as one-way or round trip. Ride-hailing can be thin in remote coastal areas, so confirm your return
                            before you travel. A driver waiting for you is only included if it is agreed in the quote.
                        </p>
                        <a href="#book-haql" className={`${textLink} mt-4`}>Request a Haql quote <span aria-hidden>→</span></a>
                    </div>
                    <div id="disah" className="scroll-mt-24 rounded-lg bg-white p-6 sm:p-8 border-l-4 border-[#8A5A2B]">
                        <p className={`${kicker} text-[#8A5A2B]`}>Canyon country</p>
                        <h2 className={`mt-3 ${h2}`}>Wadi Disah transportation</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Wadi Disah is further than many expect: about 250–260 km from Tabuk to Al Disah village, around 3 hours.
                        </p>
                        <ul className="mt-5 space-y-3 text-gray-700">
                            <li className="flex gap-3"><span aria-hidden className="font-bold text-[#8A5A2B]">1</span>The tracks inside the wadi are unpaved — ordinary sedans and vans aren’t suited to them.</li>
                            <li className="flex gap-3"><span aria-hidden className="font-bold text-[#8A5A2B]">2</span>We agree the exact drop-off and meeting point before the day.</li>
                            <li className="flex gap-3"><span aria-hidden className="font-bold text-[#8A5A2B]">3</span>Book the return at the same time; there is little transport back.</li>
                            <li className="flex gap-3"><span aria-hidden className="font-bold text-[#8A5A2B]">4</span>Our drivers provide transport, not hiking or guided tours.</li>
                        </ul>
                        <a href="#book-disah" className={`${textLink} mt-4`}>Request a Wadi Disah quote <span aria-hidden>→</span></a>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ jordan */}
            <section id="jordan" aria-labelledby="jo-h" className="py-16 lg:py-24 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-5">
                        <p className={`${kicker} text-gray-500`}>Jordan border</p>
                        <h2 id="jo-h" className={`mt-3 ${h2}`}>Transport towards the Jordan border</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            The Halat Ammar crossing is about 110–120 km from Tabuk, roughly 1.5 hours. Trips can also be planned towards
                            the Haql / Al Durra area. Please read the points opposite before you book.
                        </p>
                        <a href="#book-jordan" className={`${btnNavy} mt-8`}>Ask About a Jordan Transfer</a>
                    </div>
                    <ol className="lg:col-span-7 divide-y divide-gray-200 border-y border-gray-200">
                        {[
                            ['A trip to the border isn’t a cross-border transfer', 'Tell us whether your journey ends at the Saudi side or should continue into Jordan.'],
                            ['Continuing into Jordan must be confirmed first', 'It depends on vehicle permissions and driver eligibility, and isn’t always possible. Aqaba, Petra or Amman are only quoted once that is confirmed.'],
                            ['Documents are the traveller’s responsibility', 'Passports, visas and entry requirements — we can’t advise on immigration or guarantee entry.'],
                            ['Border time is outside our control', 'Processing can take a while; allow for it in onward plans.'],
                        ].map(([t, d], i) => (
                            <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5">
                                <span className="font-serif text-2xl font-bold text-gray-300 tabular-nums">{i + 1}</span>
                                <div>
                                    <h3 className="font-semibold text-lg">{t}</h3>
                                    <p className="mt-1 text-gray-600 leading-relaxed">{d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------ travel times */}
            <section id="times" aria-labelledby="times-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200 scroll-mt-24">
                <div className={wrap}>
                    <p className={`${kicker} text-gray-500`}>Distances</p>
                    <h2 id="times-h" className={`mt-3 ${h2}`}>Travel times from Tabuk</h2>

                    {/* table on md+ */}
                    <div className="mt-10 hidden md:block overflow-hidden rounded-lg border border-gray-200 bg-white">
                        <table className="w-full text-left">
                            <caption className="sr-only">Approximate distances and journey times from Tabuk</caption>
                            <thead className="bg-brand-navy text-white text-xs uppercase tracking-[0.14em]">
                                <tr>
                                    <th scope="col" className="px-5 py-3 font-semibold">Destination</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">Approx. distance</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">Est. journey time</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">Travel notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {TIMES.map(r => (
                                    <tr key={r.dest}>
                                        <th scope="row" className="px-5 py-4 font-semibold"><Link href={r.href} className="hover:underline underline-offset-4">{r.dest}</Link></th>
                                        <td className="px-5 py-4 tabular-nums">{r.km}</td>
                                        <td className="px-5 py-4 tabular-nums">{r.time}</td>
                                        <td className="px-5 py-4 text-gray-600">{r.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* stacked list on mobile */}
                    <ul className="mt-8 md:hidden divide-y divide-gray-200 rounded-lg border border-gray-200 bg-white">
                        {TIMES.map(r => (
                            <li key={r.dest} className="p-4">
                                <Link href={r.href} className="font-semibold underline-offset-4 hover:underline">{r.dest}</Link>
                                <p className="mt-1 text-sm tabular-nums"><span className="font-semibold">{r.km}</span> · {r.time}</p>
                                <p className="text-sm text-gray-600">{r.note}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-600">
                        Distances and journey times are estimates. Your actual journey may vary according to the exact pickup point,
                        destination, road conditions, traffic and stops.
                    </p>
                </div>
            </section>

            {/* ------------------------------------------------ vehicles + how */}
            <section aria-label="Vehicles and booking" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
                    <div>
                        <h2 className={h2}>Choose the right vehicle</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Suitability depends on your passenger count, luggage size and the vehicle available. We confirm the exact model
                            once availability is checked.
                        </p>
                        <ul className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                            {VEHICLES.map(v => (
                                <li key={v.t} className="grid sm:grid-cols-[8rem_1fr_auto] gap-1 sm:gap-4 py-4 sm:items-center">
                                    <span className="font-serif text-lg font-bold">{v.t}</span>
                                    <span className="text-gray-600">{v.for}</span>
                                    <Link href={v.href} className="text-sm font-semibold underline underline-offset-2">{v.link}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className={h2}>How booking works</h2>
                        <ol className="mt-8 space-y-6">
                            {[
                                ['Share your journey', 'Pickup, destination, date, time, passengers, luggage and vehicle preference.'],
                                ['Receive your quote', 'We check the route and vehicle availability, then confirm the quote and service details.'],
                                ['Confirm your booking', 'Once you accept, we confirm the booking and share the driver and vehicle details when they are assigned.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="flex gap-4">
                                    <span className="grid place-items-center h-10 w-10 shrink-0 rounded-full bg-brand-gold font-serif text-lg font-bold">{i + 1}</span>
                                    <div>
                                        <h3 className="font-semibold text-lg">{t}</h3>
                                        <p className="mt-1 text-gray-600 leading-relaxed">{d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-10 rounded-lg bg-gray-50 p-6">
                            <h3 className="font-semibold">Why book with Haram Taxi Service</h3>
                            <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm text-gray-700">
                                {['Private transport for your party only', 'Route-specific quotes', 'Sedans, SUVs and vans, subject to availability', 'Airport and intercity bookings', 'Itineraries planned in advance', 'Card payment accepted · English-speaking drivers available'].map(x => (
                                    <li key={x} className="flex gap-2"><span aria-hidden className="text-brand-navy font-bold">✓</span>{x}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ routes */}
            <section aria-labelledby="routes-h" className={`${sand} py-16 lg:py-24`}>
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <h2 id="routes-h" className={h2}>Popular routes from Tabuk</h2>
                        <Link href="/routes" className="text-sm font-semibold underline underline-offset-4">All routes</Link>
                    </div>
                    <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-[#E2D6C3] bg-[#E2D6C3] sm:grid-cols-2 lg:grid-cols-4">
                        {ROUTES.map(r => (
                            <li key={r.href} className="bg-white">
                                <Link href={r.href} className="group flex h-full flex-col p-5 hover:bg-[#FBF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className="text-xs font-semibold text-gray-500 tabular-nums">{r.est}</span>
                                    <span className="mt-1 font-serif text-lg font-bold group-hover:underline underline-offset-4">{r.t}</span>
                                    <span className="mt-1 text-sm text-gray-600">{r.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ related */}
            <section aria-label="Related services and areas" className="py-14 border-b border-gray-200">
                <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
                    <div>
                        <h2 className="font-serif text-2xl font-bold">Related transportation services</h2>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {SERVICES.map(s => (
                                <li key={s.href}><Link href={s.href} className="inline-flex items-center min-h-[40px] px-4 rounded-md border border-gray-300 text-sm font-semibold hover:border-brand-navy">{s.t}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-bold">Places in the Tabuk region</h2>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {AREA_PAGES.map(s => (
                                <li key={s.href}><Link href={s.href} className="inline-flex items-center min-h-[40px] px-4 rounded-md border border-gray-300 text-sm font-semibold hover:border-brand-navy">{s.t}</Link></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq-h" className={`mt-3 ${h2}`}>Tabuk taxi questions</h2>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden className="text-xl text-gray-400 motion-safe:transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ final cta */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Planning a journey from Tabuk?</h2>
                        <p className="mt-3 text-white/75">
                            Share your pickup point, destination, travel date, passenger count and luggage details. Request a private
                            transportation quote for Tabuk airport, NEOM-area destinations, AlUla, Haql, Wadi Disah and intercity journeys.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Book Your Tabuk Taxi on WhatsApp</a>
                        <a href="#book" className="inline-flex items-center justify-center min-h-[50px] px-6 rounded-md border border-white/50 font-semibold hover:bg-white hover:text-brand-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            Request a Private Transfer Quote
                        </a>
                    </div>
                </div>
                <p className={`${wrap} pb-8 text-sm text-white/50`}>WhatsApp {PHONE_DISPLAY}</p>
            </section>
        </div>
    );
}
