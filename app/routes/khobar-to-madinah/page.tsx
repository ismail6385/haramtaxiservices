import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Phone, ArrowLeftRight } from 'lucide-react';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import JourneyPlanner from './JourneyPlanner';

// Dedicated page. Takes precedence over app/routes/[slug] for this URL;
// the slug is excluded from that template's generateStaticParams.

const URL = 'https://haramtaxiservice.com/routes/khobar-to-madinah';
const PHONE_DISPLAY = '+966 57 580 6733';
const PHONE_HREF = 'tel:+966575806733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
    alternates: { canonical: URL },
    title: { absolute: 'Khobar to Madinah Taxi | Private Intercity Transfer' },
    description:
        'Book a private taxi from Khobar to Madinah. Compare Camry, Staria and GMC Yukon XL options, request a fixed quote and arrange your journey via WhatsApp.',
    keywords: [
        'Khobar to Madinah taxi service', 'Khobar to Madinah taxi', 'Al Khobar to Madinah taxi', 'Khobar to Madinah private transfer',
        'Khobar to Madinah car service', 'Khobar to Madinah distance', 'Khobar to Madinah travel time', 'Khobar to Madinah taxi fare',
        'Khobar to Madinah SUV', 'Madinah to Khobar taxi',
    ],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: { absolute: 'Khobar to Madinah Taxi | Private Intercity Transfer' },
        description: 'Private car and driver from Al Khobar to Madinah, about 1,240 km. Camry, Staria or GMC Yukon XL. Quote on WhatsApp.',
        url: URL,
        type: 'website',
    },
};

/* ------------------------------------------------------------------ */
/* Facts                                                               */
/* ------------------------------------------------------------------ */
// Distance/time: Google Maps (≈1,242 km, ≈11 h 30 min via Route 65 and Route 60)
// and Rome2rio (≈1,236 km, ≈10 h 14 min driving). We publish a rounded range.
const DISTANCE = 'About 1,240 km';
const DRIVE = 'About 10–12 hours of driving';

const AT_A_GLANCE = [
    { k: 'Distance by road', v: 'About 1,240 km (≈ 770 miles) on the usual route. Other routes, or pickups and drop-offs away from the city centres, can add distance.' },
    { k: 'Driving time', v: 'About 10 to 12 hours behind the wheel, before any stops.' },
    { k: 'Door to door', v: 'With rest, meal and prayer breaks, plan on most of a day. An overnight stop can be requested.' },
    { k: 'Usual route', v: 'West to Riyadh, then north-west through Al Qassim on Route 65 and on to Madinah on Route 60.' },
    { k: 'Vehicles', v: 'Toyota Camry (4 passengers), Hyundai Staria (7) or GMC Yukon XL (7).' },
    { k: 'Price', v: 'Fixed quote for the whole vehicle, given before you book.' },
    { k: 'Payment', v: 'Card or cash (SAR), on completion under our current terms.' },
];

const VEHICLES = [
    {
        name: 'Toyota Camry',
        img: '/toyota-camry-taxi-sedan.webp',
        alt: 'Toyota Camry sedan for a private Khobar to Madinah transfer',
        pax: 4,
        bags: 2,
        fit: 'One to three adults travelling light. Comfortable and economical for the long drive, but boot space is the limit.',
        href: '/fleet/toyota-camry',
    },
    {
        name: 'Hyundai Staria',
        img: '/hyundai-staria-family-taxi.webp',
        alt: 'Hyundai Staria people carrier for family travel from Khobar to Madinah',
        pax: 7,
        bags: 7,
        fit: 'Families and groups with luggage. Sliding doors, a high roof and room to move on a full-day journey.',
        href: '/fleet/hyundai-staria',
    },
    {
        name: 'GMC Yukon XL',
        img: '/gmc-yukon-xl-taxi.webp',
        alt: 'GMC Yukon XL SUV for a long-distance Khobar to Madinah journey',
        pax: 7,
        bags: 6,
        fit: 'Families or business travellers who want a full-size SUV for highway comfort and a quieter ride.',
        href: '/fleet/gmc-yukon',
    },
];

const STEPS = [
    ['Pickup and drop-off', 'Your address, hotel or compound in Al Khobar, and your hotel or address in Madinah.'],
    ['Date and time', 'The day you travel and when you want to leave.'],
    ['Passengers and bags', 'How many people, how many large suitcases, and any child seat request.'],
    ['Vehicle', 'Camry, Staria or GMC Yukon XL — or ask us to suggest one.'],
    ['Quote and availability', 'We reply with a fixed price for the whole vehicle and confirm whether the date is available.'],
    ['Confirm', 'Accept the quote on WhatsApp. You get the driver’s details before pickup.'],
] as const;

const FAQS = [
    {
        q: 'How far is Khobar from Madinah by road?',
        a: 'About 1,240 km (roughly 770 miles) on the usual route via Riyadh, Al Qassim and Route 60. Google Maps gives about 1,242 km and Rome2rio about 1,236 km between the city centres. Your exact distance depends on the pickup and drop-off addresses and the route taken.',
    },
    {
        q: 'How long does a private taxi take from Khobar to Madinah?',
        a: 'The driving itself takes about 10 to 12 hours. Rest, meal and prayer breaks add to that, so most passengers should plan for a full day on the road. Traffic around Riyadh, road works and weather can change the time.',
    },
    {
        q: 'How much does a Khobar to Madinah taxi cost?',
        a: 'We give a fixed quote for the whole vehicle rather than a published flat fare. The price depends on the vehicle, your exact pickup and drop-off points, the date, and whether you need a return trip or an overnight stop. Send your details on WhatsApp and you receive the price before you book. Please confirm in the same conversation that the quote is the complete amount.',
    },
    {
        q: 'Is the vehicle private?',
        a: 'Yes. The car and driver are booked for you and your group only. No other passengers are added.',
    },
    {
        q: 'Can we travel directly without changing vehicles?',
        a: 'Yes. The same car and driver take you from your pickup in Al Khobar to your drop-off in Madinah, with breaks along the way.',
    },
    {
        q: 'Which vehicles are available for this route?',
        a: 'Toyota Camry for up to 4 passengers, Hyundai Staria for up to 7, and GMC Yukon XL for up to 7. Availability is confirmed with your quote.',
    },
    {
        q: 'How many passengers can travel?',
        a: 'Up to 4 in the Camry and up to 7 in the Staria or GMC Yukon XL. For larger groups, ask us about using two vehicles.',
    },
    {
        q: 'How much luggage can we carry?',
        a: 'As a guide: Camry about 2 large bags, GMC Yukon XL about 6, Hyundai Staria about 7. Very large or oddly shaped items take more space, so tell us what you are bringing and we will suggest a vehicle.',
    },
    {
        q: 'Can we stop for food and prayer?',
        a: 'Yes. Breaks for rest, meals and prayer are part of a journey this long. Tell the driver your preferences at the start, and agree roughly when you would like to stop.',
    },
    {
        q: 'Can we arrange a return transfer from Madinah to Khobar?',
        a: 'Yes. Tick the return option in the planner or mention it in your message with the return date, and we quote both legs together.',
    },
    {
        q: 'Is advance payment required?',
        a: 'Under our current terms, payment is made on completion of the service, by card or cash (SAR). Please confirm the payment arrangement when you accept your quote.',
    },
    {
        q: 'Can I book through WhatsApp?',
        a: 'Yes. Use the planner on this page to send your journey details, or message +966 57 580 6733 directly. You can also use the online booking form.',
    },
    {
        q: 'Can you pick us up from our home or hotel in Khobar?',
        a: 'Yes. Pickups are from your address in Al Khobar — a home, hotel, compound or office — and from nearby Dhahran and Dammam. Pickup from King Fahd International Airport (DMM) can also be requested.',
    },
    {
        q: 'Can you drop us at our hotel in Madinah?',
        a: 'Yes. Give us the hotel name or address. For hotels close to Masjid an-Nabawi, access for cars can be restricted at busy times, so the driver will use the nearest permitted drop-off point.',
    },
];

const RELATED = [
    { l: 'Jeddah to Madinah', h: '/routes/jeddah-to-madinah' },
    { l: 'Makkah to Madinah', h: '/routes/makkah-to-madinah' },
    { l: 'Riyadh to Madinah', h: '/routes/riyadh-to-madinah' },
    { l: 'Dammam to Madinah', h: '/routes/dammam-to-madinah' },
    { l: 'Hail to Madinah', h: '/routes/hail-to-madinah' },
    { l: 'AlUla to Madinah', h: '/routes/alula-to-madinah' },
    { l: 'Khobar to Makkah', h: '/routes/khobar-to-makkah' },
    { l: 'Taxi in Madinah', h: '/locations/madinah' },
    { l: 'Taxi in Al Khobar', h: '/locations/khobar' },
    { l: 'Umrah taxi service', h: '/services/umrah-taxi' },
    { l: 'Private chauffeur service', h: '/services/chauffeur-service' },
];

/* ------------------------------------------------------------------ */

export default function KhobarToMadinahPage() {
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: 'Khobar to Madinah Taxi | Private Intercity Transfer',
            inLanguage: 'en',
            description: 'Private taxi from Al Khobar to Madinah, Saudi Arabia: about 1,240 km by road, vehicle options and quotation.',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            name: 'Khobar to Madinah private taxi',
            url: URL,
            serviceType: 'Private intercity taxi transfer',
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
            areaServed: [
                { '@type': 'City', name: 'Al Khobar' },
                { '@type': 'City', name: 'Madinah' },
            ],
            paymentAccepted: 'Cash, Credit Card',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 lg:pt-12">
                    <nav aria-label="Breadcrumb" className="text-sm text-white/50">
                        <Link href="/" className="hover:text-brand-gold">Home</Link>
                        <span className="mx-2" aria-hidden>/</span>
                        <Link href="/routes" className="hover:text-brand-gold">Routes</Link>
                        <span className="mx-2" aria-hidden>/</span>
                        <span className="text-white/80" aria-current="page">Khobar to Madinah</span>
                    </nav>
                </div>

                <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-12 lg:pb-0 grid lg:grid-cols-12 gap-10 lg:gap-0 items-stretch">
                    <div className="lg:col-span-7 lg:pr-14 pt-10 lg:pt-16 lg:pb-16">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">Eastern Province → Madinah · Private transfer</p>
                        <h1 className="mt-5 font-serif font-bold tracking-tight text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl">
                            Khobar to Madinah Taxi Service
                        </h1>
                        <p className="mt-6 text-lg text-white/75 max-w-xl leading-relaxed">
                            One car, one driver, across the country: from your door in Al Khobar to your hotel in Madinah, with no shared
                            seats and no changes on the way.
                        </p>

                        <dl className="mt-10 grid grid-cols-3 border-y border-white/15 divide-x divide-white/15">
                            {[
                                { k: 'Distance', v: '≈ 1,240 km' },
                                { k: 'Driving', v: '10–12 h' },
                                { k: 'Vehicles', v: '3 options' },
                            ].map(f => (
                                <div key={f.k} className="py-4 px-3 first:pl-0">
                                    <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">{f.k}</dt>
                                    <dd className="mt-1 text-xl sm:text-2xl font-bold tabular-nums">{f.v}</dd>
                                </div>
                            ))}
                        </dl>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#quote"
                                className="inline-flex items-center justify-center px-7 py-4 rounded-md bg-brand-gold text-brand-navy font-bold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Request a quote
                            </a>
                            <a href={wa('Hello, I would like a quote for a private taxi from Khobar to Madinah.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-7 py-4 rounded-md border border-white/30 font-semibold hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                WhatsApp us now
                            </a>
                            <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 px-4 py-4 font-semibold text-white/80 hover:text-brand-gold">
                                <Phone className="w-4 h-4" aria-hidden /> {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>

                    {/* Destination image — the arrival */}
                    <figure className="lg:col-span-5 relative min-h-[300px] sm:min-h-[380px] lg:min-h-0 -mx-5 sm:mx-0">
                        <Image
                            src="/masjid-nabawi-madinah.webp"
                            alt="Masjid an-Nabawi in Madinah at sunset, the destination of the Khobar to Madinah journey"
                            fill
                            priority
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover"
                        />
                        <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-5 pt-16 text-sm text-white/90">
                            Journey’s end: Madinah, about 1,240 km west of Al Khobar.
                        </figcaption>
                    </figure>
                </div>

                {/* Route line across the country */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
                        <p className="sr-only">Typical road route from Al Khobar to Madinah:</p>
                        <ol className="relative grid grid-cols-4 text-center sm:text-left">
                            <span className="absolute top-[7px] left-[6%] right-[6%] sm:left-1.5 sm:right-1.5 h-px bg-white/25" aria-hidden />
                            {[
                                { c: 'Al Khobar', s: 'Pickup', end: true },
                                { c: 'Riyadh', s: 'Highway 40' },
                                { c: 'Al Qassim', s: 'Route 65' },
                                { c: 'Madinah', s: 'Route 60 · drop-off', end: true },
                            ].map((p, i) => (
                                <li key={p.c} className={`relative pt-6 ${i === 3 ? 'sm:text-right' : ''}`}>
                                    <span
                                        className={`absolute top-0 left-1/2 -translate-x-1/2 sm:translate-x-0 ${i === 0 ? 'sm:left-0' : i === 3 ? 'sm:left-auto sm:right-0' : 'sm:left-0'} w-3.5 h-3.5 rounded-full border-2 ${p.end ? 'bg-brand-gold border-brand-gold' : 'bg-brand-navy border-white/60'}`}
                                        aria-hidden
                                    />
                                    <span className="block font-bold text-sm sm:text-base">{p.c}</span>
                                    <span className="block text-[11px] sm:text-xs text-white/50">{p.s}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-4 text-xs text-white/40">Typical route. The driver may choose another road on the day for traffic or road works.</p>
                    </div>
                </div>
            </section>

            {/* ============ QUOTE PLANNER ============ */}
            <section id="quote" className="bg-[#F4F2EC] scroll-mt-32">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">Get a price</p>
                        <p className="mt-4 text-2xl font-serif font-bold leading-snug">
                            Send the journey. We reply with a vehicle, a fixed price and availability.
                        </p>
                        <ul className="mt-6 space-y-2 text-gray-600">
                            <li>— Quote is for the whole vehicle</li>
                            <li>— Card or cash, paid on completion</li>
                            <li>— English-speaking drivers available</li>
                        </ul>
                    </div>
                    <div className="lg:col-span-8 bg-white border border-gray-200 p-5 sm:p-8 shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)]">
                        <JourneyPlanner />
                    </div>
                </div>
            </section>

            {/* ============ AT A GLANCE ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-10" aria-labelledby="glance-h">
                <div className="lg:col-span-4">
                    <h2 id="glance-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                        How far is Khobar from Madinah, and how long does it take?
                    </h2>
                    <p className="mt-5 text-gray-600 leading-relaxed">
                        It is one of the longest private transfers in the Kingdom — a full crossing from the Gulf coast to the Hejaz.
                        Here is the short version.
                    </p>
                </div>
                <dl className="lg:col-span-7 lg:col-start-6 border-t-2 border-brand-navy">
                    {AT_A_GLANCE.map(r => (
                        <div key={r.k} className="grid sm:grid-cols-3 gap-1 sm:gap-6 py-5 border-b border-gray-200">
                            <dt className="font-bold">{r.k}</dt>
                            <dd className="sm:col-span-2 text-gray-700 leading-relaxed">{r.v}</dd>
                        </div>
                    ))}
                    <p className="pt-4 text-xs text-gray-500">
                        Distance and time based on Google Maps (≈1,242 km via Route 65 and Route 60) and Rome2rio (≈1,236 km), rounded.
                        Actual times vary with traffic, road conditions, pickup location and stops.
                    </p>
                </dl>
            </section>

            {/* ============ THE DAY ON THE ROAD ============ */}
            <section className="bg-brand-navy text-white" aria-labelledby="road-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">Planning the journey</p>
                        <h2 id="road-h" className="mt-4 font-serif text-3xl sm:text-5xl font-bold leading-tight">
                            A full day across the Kingdom
                        </h2>
                        <p className="mt-6 text-white/70 leading-relaxed">
                            Most of the trip is open highway. That makes it straightforward, but long: the difference between a tiring
                            day and a comfortable one is planning when to leave, when to stop and what you keep within reach.
                        </p>
                        <p className="mt-4 text-white/70 leading-relaxed">
                            Many families leave Al Khobar early in the morning to arrive in Madinah in the evening. If you would rather
                            split the journey, ask about an overnight stop when you request your quote — we confirm whether it can be
                            arranged and what it adds.
                        </p>
                    </div>
                    <ol className="lg:col-span-6 lg:col-start-7 relative border-l border-white/20 ml-2 space-y-10">
                        {[
                            { t: 'Leave Al Khobar', d: 'Pickup at your door. The first stretch heads west to Riyadh on the Dammam–Riyadh highway.' },
                            { t: 'Around Riyadh', d: 'The busiest part of the drive. Timing your departure helps avoid peak traffic around the capital.' },
                            { t: 'North-west through Al Qassim', d: 'Route 65 towards Buraidah, then the long Route 60 towards Madinah. A natural point for a meal break.' },
                            { t: 'Breaks on the way', d: 'Rest, meal and prayer stops are agreed with your driver. Tell them your preferences at the start of the trip.' },
                            { t: 'Arrive in Madinah', d: 'Drop-off at your hotel or address. Near Masjid an-Nabawi, the driver uses the nearest permitted point.' },
                        ].map(s => (
                            <li key={s.t} className="pl-8 relative">
                                <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-brand-gold" aria-hidden />
                                <h3 className="text-lg font-bold">{s.t}</h3>
                                <p className="mt-1.5 text-white/65 leading-relaxed">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28" aria-labelledby="veh-h">
                <div className="grid lg:grid-cols-12 gap-8 mb-12">
                    <h2 id="veh-h" className="lg:col-span-5 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                        Camry, Staria or GMC Yukon XL?
                    </h2>
                    <p className="lg:col-span-6 lg:col-start-7 text-gray-600 leading-relaxed">
                        On a 1,240 km trip, space matters as much as seats. Choose by the number of large suitcases first. Capacities
                        are a guide — bag sizes vary, so tell us what you are bringing and we will confirm the vehicle fits.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 border-t border-gray-900">
                    {VEHICLES.map((v, i) => (
                        <article key={v.name} className={`pt-6 pb-8 md:px-6 ${i === 0 ? 'md:pl-0' : 'md:border-l border-gray-200 border-t md:border-t-0'} ${i === 2 ? 'md:pr-0' : ''}`}>
                            <div className="relative aspect-[4/3] bg-[#F4F2EC] overflow-hidden">
                                <Image src={v.img} alt={v.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                            </div>
                            <h3 className="mt-6 text-2xl font-bold">{v.name}</h3>
                            <dl className="mt-4 grid grid-cols-2 gap-4">
                                <div>
                                    <dt className="text-[11px] uppercase tracking-[0.18em] text-gray-500">Passengers</dt>
                                    <dd className="text-3xl font-bold tabular-nums">{v.pax}</dd>
                                </div>
                                <div>
                                    <dt className="text-[11px] uppercase tracking-[0.18em] text-gray-500">Large bags</dt>
                                    <dd className="text-3xl font-bold tabular-nums">{v.bags}</dd>
                                </div>
                            </dl>
                            <p className="mt-4 text-gray-600 leading-relaxed">{v.fit}</p>
                            <div className="mt-5 flex flex-wrap gap-5 text-sm font-semibold">
                                <a href={wa(`Hello, I would like a quote for a ${v.name} from Khobar to Madinah.`)} target="_blank" rel="noopener noreferrer"
                                    className="text-brand-navy underline underline-offset-4 decoration-brand-gold decoration-2 hover:decoration-brand-navy">
                                    Quote for a {v.name}
                                </a>
                                <Link href={v.href} className="inline-flex items-center gap-1 text-gray-500 hover:text-brand-navy">
                                    Vehicle details <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
                <p className="mt-6 text-sm text-gray-500">Child seats can be requested; we confirm availability with your quote. Groups larger than 7 can ask about two vehicles.</p>
            </section>

            {/* ============ PRICING ============ */}
            <section className="bg-[#F4F2EC]" aria-labelledby="price-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <h2 id="price-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            How much is a taxi from Khobar to Madinah?
                        </h2>
                        <p className="mt-6 text-gray-700 leading-relaxed text-lg">
                            We don’t publish a flat fare for this route. Every trip is quoted individually, as a fixed price for the whole
                            vehicle — not per passenger — and you see the price before you commit.
                        </p>
                        <a href="#quote" className="mt-8 inline-flex items-center px-6 py-3.5 rounded-md bg-brand-navy text-white font-semibold hover:bg-black">
                            Get my quote
                        </a>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-10">
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">What the price depends on</h3>
                            <ul className="space-y-3 text-gray-800">
                                <li>The vehicle you choose</li>
                                <li>Exact pickup and drop-off addresses</li>
                                <li>Number of passengers and bags</li>
                                <li>Your travel date</li>
                                <li>One-way or return</li>
                                <li>Any overnight stop or extra waiting</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Before you confirm, check</h3>
                            <ul className="space-y-3 text-gray-800">
                                <li>That the quote is the complete amount, including VAT where it applies</li>
                                <li>What is included if you add an overnight stop</li>
                                <li>The return price, if you need one</li>
                                <li>How you will pay — card or cash</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ COMFORT + PICKUP/DROP-OFF ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28" aria-labelledby="comfort-h">
                <div className="grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-6">
                        <h2 id="comfort-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            Making a long journey comfortable
                        </h2>
                        <div className="mt-8 space-y-7">
                            {[
                                { t: 'Agree the breaks early', d: 'Tell the driver at the start how often you would like to stop, and whether you want a proper meal or quick rest breaks.' },
                                { t: 'Prayer times', d: 'Let the driver know you would like to stop for prayer; on a trip this long you will pass several prayer times.' },
                                { t: 'Keep a day bag in the cabin', d: 'Water, snacks, medicines, chargers, documents and anything children need — the boot is hard to reach on the highway.' },
                                { t: 'Load luggage smartly', d: 'Large suitcases go in the boot; bags you will need on the way should go in last or in the cabin.' },
                                { t: 'Travelling with children', d: 'Child seats can be requested. Tell us the child’s age when you ask for a quote so we can confirm.' },
                            ].map(x => (
                                <div key={x.t} className="grid grid-cols-[2rem_1fr] gap-3">
                                    <span className="mt-2 w-6 h-px bg-brand-gold" aria-hidden />
                                    <div>
                                        <h3 className="font-bold">{x.t}</h3>
                                        <p className="mt-1 text-gray-600 leading-relaxed">{x.d}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 lg:col-start-8">
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <Image src="/madinah-hotel-transfer-service.webp" alt="Shaded courtyards of Masjid an-Nabawi near Madinah’s central hotels"
                                fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                        </div>
                        <h2 className="mt-8 font-serif text-2xl font-bold">Where we pick up and drop off</h2>
                        <div className="mt-5 grid grid-cols-2 gap-8 text-sm">
                            <div>
                                <h3 className="font-bold uppercase tracking-[0.18em] text-[11px] text-gray-500 mb-3">In the Eastern Province</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>Homes and compounds in Al Khobar</li>
                                    <li>Hotels and offices</li>
                                    <li>Dhahran and Dammam</li>
                                    <li>King Fahd International Airport (DMM), on request</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-bold uppercase tracking-[0.18em] text-[11px] text-gray-500 mb-3">In Madinah</h3>
                                <ul className="space-y-2 text-gray-700">
                                    <li>Hotels near Masjid an-Nabawi</li>
                                    <li>Other hotels and apartments</li>
                                    <li>Residential addresses</li>
                                    <li>Madinah airport (MED), on request</li>
                                </ul>
                            </div>
                        </div>
                        <p className="mt-5 text-sm text-gray-500">Send a location pin or the exact hotel name — it saves time at both ends.</p>
                    </div>
                </div>
            </section>

            {/* ============ BOOKING STEPS ============ */}
            <section className="border-y border-gray-200" aria-labelledby="steps-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <h2 id="steps-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight max-w-2xl">
                        How do I book a Khobar to Madinah taxi?
                    </h2>
                    <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-6 gap-x-6 gap-y-10">
                        {STEPS.map(([t, d], i) => (
                            <li key={t}>
                                <span className="font-serif text-4xl font-bold text-brand-gold tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="mt-3 font-bold">{t}</h3>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ TRAVEL ADVICE ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-10" aria-labelledby="tips-h">
                <h2 id="tips-h" className="lg:col-span-4 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                    Advice before you travel
                </h2>
                <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-12 gap-y-8">
                    {[
                        { t: 'Book ahead', d: 'A cross-country trip ties up a car and driver for a full day or more. Booking a few days ahead gives you the best choice of vehicle.' },
                        { t: 'Share exact addresses', d: 'A pin or full address for both ends avoids delays at pickup and at your Madinah hotel.' },
                        { t: 'Confirm the full fare', d: 'Make sure the quote you accept is the complete amount for your trip, and that any return or overnight stop is included.' },
                        { t: 'Agree expectations for stops', d: 'Discuss break frequency and meal stops before you set off, so everyone is on the same page.' },
                        { t: 'Choose the vehicle for your bags', d: 'If in doubt, size up. Squeezed luggage makes a 1,240 km trip feel much longer.' },
                        { t: 'Allow flexibility', d: 'Highway works, weather and traffic around Riyadh can shift your arrival time. Avoid tight plans for the evening you arrive.' },
                    ].map(x => (
                        <li key={x.t} className="border-t border-gray-200 pt-5">
                            <h3 className="font-bold">{x.t}</h3>
                            <p className="mt-2 text-gray-600 leading-relaxed">{x.d}</p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ FAQ ============ */}
            <section className="bg-[#F4F2EC]" aria-labelledby="faq-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <h2 id="faq-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Questions about the Khobar–Madinah trip</h2>
                        <p className="mt-4 text-gray-600">Something else? Ask us on WhatsApp.</p>
                        <a href={wa('Hello, I have a question about a taxi from Khobar to Madinah.')} target="_blank" rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-1 font-semibold text-brand-navy hover:underline underline-offset-4">
                            Ask a question <ArrowUpRight className="w-4 h-4" aria-hidden />
                        </a>
                    </div>
                    <div className="lg:col-span-8 border-t border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-gray-300">
                                <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span className="mt-1 text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden>+</span>
                                </summary>
                                <p className="pb-6 pr-10 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ RETURN + RELATED ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20 grid lg:grid-cols-12 gap-10 items-start" aria-labelledby="rel-h">
                <Link href="/routes/madinah-to-khobar"
                    className="lg:col-span-5 group block bg-brand-navy text-white p-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    <ArrowLeftRight className="w-7 h-7 text-brand-gold" aria-hidden />
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-white/50">Going back?</p>
                    <p className="mt-2 font-serif text-3xl font-bold">Madinah to Khobar taxi</p>
                    <p className="mt-3 text-white/70">The same journey in reverse — or book both legs together with the return option above.</p>
                    <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-gold group-hover:underline underline-offset-4">
                        See the return route <ArrowUpRight className="w-4 h-4" aria-hidden />
                    </span>
                </Link>
                <div className="lg:col-span-6 lg:col-start-7">
                    <h2 id="rel-h" className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">Other journeys to Madinah and from Al Khobar</h2>
                    <ul className="mt-5 grid sm:grid-cols-2 gap-x-8">
                        {RELATED.map(r => (
                            <li key={r.h} className="border-b border-gray-200">
                                <Link href={r.h} className="flex items-center justify-between py-3 font-semibold hover:text-brand-navy">
                                    {r.l} <ArrowUpRight className="w-4 h-4 text-gray-400" aria-hidden />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="bg-brand-navy text-white" aria-labelledby="final-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20 lg:flex lg:items-center lg:justify-between gap-10">
                    <div className="max-w-2xl">
                        <h2 id="final-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Ready to plan the drive to Madinah?</h2>
                        <p className="mt-4 text-white/70">Send your pickup, date, passengers and bags. We come back with a vehicle and a fixed price — nothing is booked until you confirm.</p>
                    </div>
                    <div className="mt-8 lg:mt-0 flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                        <a href={wa('Hello, I would like a quote for a private taxi from Khobar to Madinah.')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-8 py-4 rounded-md bg-brand-gold text-brand-navy font-bold hover:opacity-90">
                            Get a quote on WhatsApp
                        </a>
                        <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md border border-white/30 font-semibold hover:bg-white/10">
                            <Phone className="w-4 h-4" aria-hidden /> Call {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
