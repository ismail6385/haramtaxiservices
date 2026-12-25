import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TransferPlanner from './TransferPlanner';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/madinah-airport-to-alula';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private transfer from Madinah Airport (MED) to AlUla.');

const TITLE = 'Madinah Airport to AlUla Taxi | Private Transfer';
const DESCRIPTION =
    'Book a private taxi from Madinah Airport (MED) to AlUla. Compare vehicle options, share your flight details and request a personalised transfer quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const PICKUP_STEPS = [
    { t: 'Share your flight', d: 'Flight number, arrival date and landing time.' },
    { t: 'Tell us who is travelling', d: 'Passengers, large bags and any child seat.' },
    { t: 'Pickup confirmed', d: 'Quote accepted and pickup arrangements agreed before you fly.' },
    { t: 'Meet your driver', d: 'Follow the meeting-point instructions we send on WhatsApp.' },
    { t: 'On to AlUla', d: 'Straight to your hotel, resort or chosen address.' },
];

const VEHICLES = [
    {
        name: 'Toyota Camry',
        kind: 'Sedan',
        pax: 4,
        bags: 2,
        img: '/toyota-camry-taxi-sedan.webp',
        text: 'A comfortable sedan for solo travellers, couples and small groups with moderate luggage.',
    },
    {
        name: 'GMC Yukon XL',
        kind: 'Full-size SUV',
        pax: 7,
        bags: 6,
        img: '/gmc-yukon-xl-taxi.webp',
        text: 'More room for families, groups and travellers with larger suitcases or camera gear.',
    },
];

const AREAS = [
    { name: 'AlUla Old Town', where: 'In the town itself', note: 'The mud-brick old town and the area around it, with hotels and restaurants nearby.' },
    { name: 'Elephant Rock', where: 'North-east of the town', note: 'Jabal AlFil, the landmark rock formation popular at sunset.' },
    { name: 'Hegra', where: 'Further north', note: 'Saudi Arabia’s first UNESCO World Heritage Site. Visits run on booked tours from the visitor area.' },
    { name: 'Valley resorts', where: 'Around the town', note: 'Resorts and camps sit in the valleys around AlUla, some well outside the centre.' },
    { name: 'Private addresses', where: 'Anywhere in AlUla', note: 'Send a location pin and we will confirm the drop-off.' },
];

const BOOK_INFO = [
    'Full name',
    'Travel date',
    'Flight number',
    'Arrival time',
    'Passenger count',
    'Number of bags',
    'Preferred vehicle',
    'Exact hotel, resort or destination',
    'Child seat, if needed',
];

const FAQS = [
    {
        q: 'How far is Madinah Airport from AlUla?',
        a: 'Approximately 330–354 km by road. The exact distance depends on where in AlUla you are going — destinations north of the town, such as Hegra, are further than the town centre.',
    },
    {
        q: 'How long does a taxi take from Madinah Airport to AlUla?',
        a: 'Around 3.5–4 hours of driving, depending on your destination, the route taken, traffic and any stops you make.',
    },
    {
        q: 'Can I book a private taxi directly from MED Airport to my AlUla hotel?',
        a: 'Yes. This is a private point-to-point transfer: we collect you at Prince Mohammad bin Abdulaziz International Airport and drive you to your hotel, resort or address in AlUla.',
    },
    {
        q: 'Which vehicles are available for this route?',
        a: 'A Toyota Camry sedan or a GMC Yukon XL SUV, or a similar vehicle. Availability is confirmed with your quote.',
    },
    {
        q: 'How many passengers and bags can the vehicles accommodate?',
        a: 'The Toyota Camry takes up to 4 passengers and 2 large bags. The GMC Yukon XL takes up to 7 passengers and 6 large bags. If your group has more people or luggage than that, tell us and we will suggest an option.',
    },
    {
        q: 'Do I need to provide my flight number?',
        a: 'Yes, please. The flight number and landing time let us plan the pickup around your actual arrival.',
    },
    {
        q: 'What happens if my flight is delayed?',
        a: 'Message us on WhatsApp with the new arrival time as soon as you know it, and we will adjust the pickup where possible. How long the driver can wait, and whether extra waiting is charged, is confirmed with your quote.',
    },
    {
        q: 'Can I arrange an airport pickup at night?',
        a: 'You can request a late-night or early-morning pickup. Availability depends on your flight time, so confirm it when you request the quote.',
    },
    {
        q: 'Can I book a return transfer from AlUla to Madinah?',
        a: 'Yes. Ask for the return when you book, or request it later on the same WhatsApp chat. See also the AlUla to Madinah route.',
    },
    {
        q: 'Can I request a child seat?',
        a: 'Yes — ask with the child’s age when you request the quote. We confirm whether a seat can be provided before you book, so please do not assume one is included.',
    },
    {
        q: 'Are tolls, waiting time and stops included in the fare?',
        a: 'Your quote states what it covers. A short rest stop on the way can be agreed in advance; longer waiting time or extra stops should be discussed when you book so they are reflected in the price.',
    },
    {
        q: 'How can I pay?',
        a: 'By cash or card. Payment terms are confirmed with your quote.',
    },
    {
        q: 'Can I travel directly to Elephant Rock or an AlUla resort?',
        a: 'Yes, you can be dropped at any reachable address in AlUla, including the Elephant Rock area or a resort. Share the exact destination, because some resorts lie well outside the town and this changes the distance.',
    },
    {
        q: 'How do I confirm the exact airport meeting point?',
        a: 'We send the meeting-point instructions and the driver’s contact details on WhatsApp before you arrive. Please follow those rather than going to the taxi rank.',
    },
    {
        q: 'Can visitors who are not Muslim use this transfer?',
        a: 'Yes. Madinah Airport is open to all travellers. The route goes from the airport to AlUla and does not pass through the central area around the Prophet’s Mosque.',
    },
];

const RELATED = [
    { href: '/routes/alula-to-madinah', label: 'AlUla to Madinah', note: 'The return journey' },
    { href: '/routes/alula-airport-to-alula', label: 'AlUla Airport to AlUla', note: 'If you fly into AlUla instead' },
    { href: '/routes/madinah-airport-to-madinah-hotel', label: 'Madinah Airport to Madinah hotel', note: 'About 20 km' },
    { href: '/routes/madinah-airport-to-makkah', label: 'Madinah Airport to Makkah', note: 'About 450 km' },
    { href: '/routes/madinah-to-yanbu', label: 'Madinah to Yanbu', note: 'Red Sea coast' },
    { href: '/routes/alula-to-khaybar', label: 'AlUla to Khaybar', note: 'Day trip' },
];

const SERVICES = [
    { href: '/services/alula-hegra-day-trip', label: 'Hegra day trip' },
    { href: '/services/alula-old-town-circuit', label: 'Old Town circuit' },
    { href: '/services/alula-airport-transfer', label: 'AlUla airport transfer' },
    { href: '/locations/al-ula', label: 'AlUla taxi service' },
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
        about: { '@id': `${URL}#service` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        '@id': `${URL}#service`,
        name: 'Madinah Airport to AlUla Private Transfer',
        serviceType: 'Private airport transfer',
        description: 'Private road transfer from Prince Mohammad bin Abdulaziz International Airport (MED), Madinah, to hotels, resorts and addresses in AlUla.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Madinah' }, { '@type': 'City', name: 'AlUla' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const SAND = 'bg-[#F5EEE4]';
const RUST = 'text-[#8A4518]';
const eyebrow = `text-xs font-bold uppercase tracking-[0.22em] ${RUST}`;
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

/* ----------------------------------------------------------------- page */

export default function MadinahAirportToAlUlaPage() {
    return (
        <main className="bg-[#FBF8F3] text-brand-navy overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="relative isolate">
                <Image src="/alula-hegra-tombs.webp" alt="Nabataean tombs carved into sandstone at Hegra, near AlUla, at sunset"
                    fill priority sizes="100vw" className="object-cover object-[center_40%] -z-20" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1A1A1A]/90 via-[#1A1A1A]/65 to-[#1A1A1A]/10" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 -z-10 bg-gradient-to-t from-[#1A1A1A]/70 to-transparent" />
                <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-32 lg:pt-32 lg:pb-44">
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-white">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/routes" className="hover:text-white">Routes</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-white">Madinah Airport to AlUla</li>
                        </ol>
                    </nav>
                    <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">MED Airport → AlUla</p>
                    <h1 className="mt-4 font-serif text-white text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-3xl">
                        Madinah Airport to AlUla Taxi Service
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl">
                        Arriving at Madinah Airport and heading to AlUla? Arrange a private road transfer from Prince Mohammad bin
                        Abdulaziz International Airport to your hotel, resort or chosen destination in AlUla.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3">
                        <a href="#quote" className={btnGold.replace('hover:bg-brand-navy hover:text-white', 'hover:bg-white')}>Request a Quote</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Book on WhatsApp</a>
                    </div>
                </div>
            </section>

            {/* ============ JOURNEY STRIP + PLANNER ============ */}
            <section id="quote" aria-label="Journey summary and quote request" className="scroll-mt-24 relative">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 -mt-20 lg:-mt-28 grid lg:grid-cols-[1fr_440px] gap-8 lg:gap-12 items-start">
                    <div className="lg:pt-10">
                        <dl className="grid grid-cols-3 bg-brand-navy text-white rounded-lg overflow-hidden shadow-xl">
                            {[
                                ['Distance', '≈ 330–354 km'],
                                ['Driving time', '3.5–4 h'],
                                ['Transfer', 'Private'],
                            ].map(([k, v], i) => (
                                <div key={k} className={`px-4 sm:px-6 py-5 ${i ? 'border-l border-white/10' : ''}`}>
                                    <dt className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/50">{k}</dt>
                                    <dd className="mt-1 font-serif text-lg sm:text-2xl font-bold">{v}</dd>
                                </div>
                            ))}
                        </dl>

                        {/* Journey overview */}
                        <div className="mt-14 lg:mt-16">
                            <p className={eyebrow}>Journey overview</p>
                            <h2 className={`${h2} mt-3 max-w-2xl`}>From the arrivals hall to the sandstone valleys</h2>
                            <p className="mt-5 text-gray-600 leading-relaxed text-lg max-w-2xl">
                                A private car, booked in advance, for the whole drive north from Madinah. No connections and no shared
                                shuttle — the vehicle is yours from the airport to the door in AlUla.
                            </p>
                            <dl className="mt-10 divide-y divide-brand-navy/10 border-y border-brand-navy/10 max-w-2xl">
                                {[
                                    ['Pickup', 'Prince Mohammad bin Abdulaziz International Airport (MED), Madinah'],
                                    ['Drop-off', 'Your hotel, resort or chosen destination in AlUla'],
                                    ['Distance', 'Approximately 330–354 km, depending on the exact destination'],
                                    ['Driving time', 'Approximately 3.5–4 hours, before any stops'],
                                    ['Service', 'Private point-to-point transfer'],
                                ].map(([k, v]) => (
                                    <div key={k} className="py-4 grid sm:grid-cols-[9rem_1fr] gap-1 sm:gap-6">
                                        <dt className="text-sm font-bold uppercase tracking-[0.12em] text-gray-500">{k}</dt>
                                        <dd className="text-[16px]">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>

                    <div className="lg:sticky lg:top-24 bg-white rounded-lg shadow-[0_30px_80px_-35px_rgba(26,26,26,0.5)] border border-black/5 p-6 sm:p-8">
                        <TransferPlanner />
                    </div>
                </div>
            </section>

            {/* ============ AIRPORT PICKUP ============ */}
            <section aria-labelledby="pickup-h" className="mt-24 lg:mt-32 bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-20 items-end">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Airport pickup</p>
                            <h2 id="pickup-h" className={`${h2} mt-3`}>How your pickup at MED works</h2>
                        </div>
                        <p className="text-white/70 leading-relaxed text-lg">
                            Terminal arrangements and meeting points can vary, so the exact instructions are confirmed with you on
                            WhatsApp before you travel. Follow those when you land.
                        </p>
                    </div>
                    <ol className="mt-16 grid md:grid-cols-5 gap-10 md:gap-6 relative">
                        <div aria-hidden className="hidden md:block absolute left-6 right-6 top-6 h-px bg-white/15" />
                        {PICKUP_STEPS.map((s, i) => (
                            <li key={s.t} className="relative grid grid-cols-[3rem_1fr] md:block gap-4">
                                <span className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center font-serif text-lg font-bold ${i === PICKUP_STEPS.length - 1 ? 'bg-brand-gold text-brand-navy' : 'bg-brand-navy border border-white/30 text-white'}`}>
                                    {i + 1}
                                </span>
                                <div className="md:mt-6">
                                    <h3 className="font-semibold text-lg">{s.t}</h3>
                                    <p className="mt-1.5 text-white/60 text-[15px] leading-relaxed">{s.d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section aria-labelledby="veh-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                    <div>
                        <p className={eyebrow}>Vehicle options</p>
                        <h2 id="veh-h" className={`${h2} mt-3`}>Two ways to make the drive</h2>
                    </div>
                    <p className="text-gray-600 max-w-md text-[15px]">
                        A listed model or similar is assigned, depending on availability. Capacities are for large bags; small hand
                        luggage usually fits alongside.
                    </p>
                </div>
                <div className="mt-12 grid md:grid-cols-2 gap-8 lg:gap-10">
                    {VEHICLES.map(v => (
                        <article key={v.name} className="group bg-white rounded-lg border border-brand-navy/10 overflow-hidden flex flex-col">
                            <div className={`relative aspect-[16/10] ${SAND}`}>
                                <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for the Madinah Airport to AlUla transfer`} fill
                                    sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]" />
                            </div>
                            <div className="p-6 sm:p-8 flex flex-col flex-1">
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">{v.kind}</p>
                                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">{v.name}</h3>
                                <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-brand-navy/10 py-4">
                                    <div>
                                        <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Passengers</dt>
                                        <dd className="font-serif text-3xl font-bold mt-0.5">{v.pax}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Large bags</dt>
                                        <dd className="font-serif text-3xl font-bold mt-0.5">{v.bags}</dd>
                                    </div>
                                </dl>
                                <p className="mt-5 text-gray-600 leading-relaxed flex-1">{v.text}</p>
                                <a href={wa(`Hello Haram Taxi Service, I would like a quote for a ${v.name} from Madinah Airport (MED) to AlUla.`)}
                                    target="_blank" rel="noopener noreferrer" className={`${btnGold} mt-6 self-start`}>
                                    Request Quote
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
                <p className="mt-6 text-sm text-gray-600">More than 7 passengers or a lot of luggage? Tell us the numbers and we will suggest an option.</p>
            </section>

            {/* ============ FARE ============ */}
            <section aria-labelledby="fare-h" className={`${SAND} border-y border-[#E6D9C6]`}>
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
                    <div>
                        <p className={eyebrow}>Pricing</p>
                        <h2 id="fare-h" className={`${h2} mt-3`}>Madinah Airport to AlUla Taxi Fare</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed text-lg">
                            Your fare depends on the selected vehicle, passenger count, luggage and exact destination in AlUla. Contact us
                            with your journey details to receive a vehicle-specific quote before confirming.
                        </p>
                        <p className="mt-4 text-gray-700">The quote is for the whole vehicle, not per person. Payment by cash or card.</p>
                    </div>
                    <div className="bg-white rounded-lg border border-[#E6D9C6] divide-y divide-[#EFE5D6]">
                        {VEHICLES.map(v => (
                            <div key={v.name} className="flex items-center justify-between gap-4 px-6 py-5">
                                <div>
                                    <p className="font-semibold">{v.name}</p>
                                    <p className="text-sm text-gray-500">{v.pax} passengers · {v.bags} large bags</p>
                                </div>
                                <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-navy/70">Quote</span>
                            </div>
                        ))}
                        <div className="p-6">
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={`${btnWa} w-full`}>Get my fare on WhatsApp</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ THE ROAD ============ */}
            <section aria-labelledby="road-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
                    <div>
                        <p className={eyebrow}>The road journey</p>
                        <h2 id="road-h" className={`${h2} mt-3`}>Three and a half hours north, through open desert</h2>
                    </div>
                    <div className="space-y-6 text-gray-700 leading-relaxed text-[17px]">
                        <p>
                            The drive covers approximately 330–354 km. From the airport the usual route heads north on Route 15 before
                            turning towards AlUla; the driver chooses the best road on the day, so the routing can differ.
                        </p>
                        <p>
                            Expect around 3.5–4 hours behind the wheel. Most of it is highway through wide, empty country, with the
                            sandstone landscape building as you approach AlUla.
                        </p>
                        <p>
                            If you would like a break for prayer, food or rest after your flight, mention it when you book so the time is
                            planned in. And send the exact AlUla destination early — it decides the final distance and the drop-off.
                        </p>
                    </div>
                </div>

                {/* Route diagram */}
                <figure className="mt-16" aria-label="Simplified route from Madinah Airport to AlUla">
                    <svg viewBox="0 0 1000 150" className="w-full h-auto" role="img" aria-labelledby="route-svg-t">
                        <title id="route-svg-t">Madinah Airport to AlUla, approximately 330 to 354 kilometres</title>
                        <path d="M40 110 C 260 110, 330 40, 520 60 S 820 110, 960 40" fill="none" stroke="#E6D9C6" strokeWidth="6" strokeLinecap="round" />
                        <path d="M40 110 C 260 110, 330 40, 520 60 S 820 110, 960 40" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="8 10" />
                        <circle cx="40" cy="110" r="12" fill="#1A1A1A" />
                        <circle cx="960" cy="40" r="14" fill="#FFCC00" stroke="#1A1A1A" strokeWidth="3" />
                        <text x="40" y="145" textAnchor="start" className="fill-[#1A1A1A]" fontSize="18" fontWeight="700">MED Airport</text>
                        <text x="520" y="35" textAnchor="middle" fill="#6B7280" fontSize="15">north via Route 15 · route may vary</text>
                        <text x="960" y="85" textAnchor="end" className="fill-[#1A1A1A]" fontSize="18" fontWeight="700">AlUla</text>
                    </svg>
                    <figcaption className="sr-only">A simplified line from Madinah Airport to AlUla. Not to scale.</figcaption>
                </figure>
            </section>

            {/* ============ ARRIVING IN ALULA ============ */}
            <section aria-labelledby="arrive-h" className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Arriving in AlUla</p>
                        <h2 id="arrive-h" className={`${h2} mt-3`}>AlUla is a valley, not a single address</h2>
                        <p className="mt-5 text-white/70 leading-relaxed">
                            Hotels, resorts and landmarks are spread along the AlUla valley and the country around it. Each one is a
                            different distance from Madinah, so the exact drop-off matters for both the time and the quote.
                        </p>
                    </div>
                    <ul className="divide-y divide-white/10 border-y border-white/10">
                        {AREAS.map(a => (
                            <li key={a.name} className="py-6 grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1">
                                <h3 className="font-serif text-2xl font-bold">{a.name}</h3>
                                <p className="sm:text-right text-xs font-bold uppercase tracking-[0.16em] text-brand-gold self-center">{a.where}</p>
                                <p className="sm:col-span-2 text-white/60 mt-1">{a.note}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ HOW TO BOOK ============ */}
            <section aria-labelledby="book-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <p className={eyebrow}>How to book</p>
                <h2 id="book-h" className={`${h2} mt-3 max-w-2xl`}>Three steps to your AlUla transfer</h2>
                <div className="mt-14 grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20">
                    <ol className="space-y-10">
                        {[
                            ['Share your flight and travel details', 'Use the quote form or message us on WhatsApp.'],
                            ['Receive your quote and confirm pickup', 'A price for the vehicle, then the meeting-point arrangements.'],
                            ['Meet your driver and travel to AlUla', 'Privately, straight to your destination.'],
                        ].map(([t, d], i) => (
                            <li key={t} className="grid grid-cols-[4.5rem_1fr] gap-5 items-start">
                                <span className={`font-serif text-6xl font-bold leading-none ${RUST} opacity-80`}>{i + 1}</span>
                                <div className="border-t border-brand-navy/15 pt-4">
                                    <h3 className="font-serif text-2xl font-bold">{t}</h3>
                                    <p className="mt-2 text-gray-600">{d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <aside className={`${SAND} rounded-lg p-7 sm:p-8 self-start`}>
                        <h3 className="font-semibold text-lg">What to send us</h3>
                        <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-gray-700">
                            {BOOK_INFO.map(x => (
                                <li key={x} className="flex gap-2.5"><span aria-hidden className={RUST}>—</span>{x}</li>
                            ))}
                        </ul>
                        <a href="#quote" className={`${btnGold} mt-7 w-full`}>Open the quote form</a>
                    </aside>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <p className={`${eyebrow} text-center`}>Questions</p>
                    <h2 id="faq-h" className={`${h2} mt-3 text-center`}>Madinah Airport to AlUla FAQs</h2>
                    <div className="mt-12 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span aria-hidden className="mt-1 shrink-0 w-6 h-6 rounded-full border border-brand-navy/30 flex items-center justify-center text-sm motion-safe:transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-6 pr-10 text-gray-600 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ RELATED ============ */}
            <section aria-labelledby="rel-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                <h2 id="rel-h" className="font-serif text-2xl sm:text-3xl font-bold">Related routes</h2>
                <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-navy/10 border border-brand-navy/10 rounded-lg overflow-hidden">
                    {RELATED.map(r => (
                        <li key={r.href} className="bg-[#FBF8F3]">
                            <Link href={r.href} className="group flex items-center justify-between gap-4 h-full p-6 hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                <span>
                                    <span className="block font-semibold">{r.label}</span>
                                    <span className="block mt-0.5 text-sm text-gray-500 group-hover:text-white/60">{r.note}</span>
                                </span>
                                <span aria-hidden className="text-brand-gold motion-safe:transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-2">
                    {SERVICES.map(s => (
                        <Link key={s.href} href={s.href}
                            className="px-4 min-h-[40px] inline-flex items-center rounded-full border border-brand-navy/20 text-sm font-semibold hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            {s.label}
                        </Link>
                    ))}
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className={`${SAND} border-t border-[#E6D9C6]`}>
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
                    <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
                        Planning Your Arrival in AlUla? Arrange Your Private Transfer.
                    </h2>
                    <p className="mt-5 text-gray-700 text-lg max-w-2xl mx-auto">
                        Send your flight details, passenger count, luggage and exact destination, and we will reply with a quote for
                        the vehicle.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="#quote" className={btnGold}>Request a Quote</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp Us · {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
