import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TransferForm from './TransferForm';
import VehicleChooser from './VehicleChooser';
import { VEHICLES, fareLabel } from './vehicles';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/makkah-to-madinah';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like to book a private taxi from Makkah to Madinah.');

const TITLE = 'Makkah to Madinah Taxi | Private Umrah Transfer';
const DESCRIPTION =
    'Book a private taxi from Makkah to Madinah. Compare Camry, Staria, Yukon and group vehicle options, then request a transfer quote for your journey.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const camry = VEHICLES[0];
const staria = VEHICLES[1];
const yukon = VEHICLES[2];

const FAQS = [
    {
        q: 'How far is Makkah from Madinah by road?',
        a: 'Approximately 435–450 km (about 270–280 miles), depending on your exact pickup and drop-off addresses.',
    },
    {
        q: 'How long does a taxi take from Makkah to Madinah?',
        a: 'Around 4–5 hours of driving on a direct transfer. Traffic, departure time, prayer and rest breaks, and any optional detour add to that.',
    },
    {
        q: 'How much does a private taxi from Makkah to Madinah cost?',
        a: `Starting fares for a direct transfer are ${fareLabel(camry)} for a ${camry.name}, ${fareLabel(staria)} for a ${staria.name} and ${fareLabel(yukon)} for a ${yukon.name}. The Toyota Hiace and Toyota Coaster are quoted on request. The final fare is confirmed before you book.`,
    },
    {
        q: 'Is the price per vehicle or per passenger?',
        a: 'Per vehicle. The fare covers the whole vehicle for your group, not each passenger.',
    },
    {
        q: 'Which vehicle is suitable for a family?',
        a: `For up to 7 people, the ${staria.name} (${staria.bags} large bags) or the ${yukon.name} (${yukon.bags} large bags). Larger families usually need the Toyota Hiace, which takes up to 11 passengers.`,
    },
    {
        q: 'Can I book a Staria or HiAce?',
        a: 'Yes. Choose either in the form or ask on WhatsApp. Availability for your date is confirmed with the fare.',
    },
    {
        q: 'How many passengers and bags fit in a Camry?',
        a: `Up to ${camry.pax} passengers and ${camry.bags} large bags. If you have more luggage, choose a larger vehicle — actual fit depends on suitcase size.`,
    },
    {
        q: 'Can I arrange a private hotel-to-hotel transfer?',
        a: 'Yes. Give us your Makkah hotel and your Madinah hotel. Pickup and drop-off are at the hotel or the nearest point vehicles are allowed to stop, confirmed when you book.',
    },
    {
        q: 'Can we stop for prayer or refreshments?',
        a: 'Yes. Tell us which breaks you want when you book so they are planned into the journey.',
    },
    {
        q: 'Can we stop at Badr during the journey?',
        a: 'Yes. A trip via Badr, with time to visit the Badr sites, starts from SAR 500 in a Toyota Camry and SAR 1,200 in a GMC Yukon. It adds time and distance to the direct transfer, so choose it when you book and we confirm the timing with your quote.',
    },
    {
        q: 'Can we arrange a Miqat stop?',
        a: 'Tell us before booking if your plans include a Miqat stop, so the route, timing and any extra cost can be confirmed. We do not give religious rulings — follow qualified guidance on which Miqat applies to your itinerary.',
    },
    {
        q: 'Will an optional stop affect the fare?',
        a: 'It can. Detours and longer stops add time and distance, so any extra charge is confirmed with your quote before you book.',
    },
    {
        q: 'Can I book a return journey from Madinah to Makkah?',
        a: 'Yes. Ask for both journeys together, or book the Madinah to Makkah transfer separately.',
    },
    {
        q: 'Can I choose my departure time?',
        a: 'Yes. Request your preferred pickup time; it is confirmed subject to availability on your date.',
    },
    {
        q: 'Are tolls and rest stops included in the fare?',
        a: 'Please confirm what is included when you receive your quote. The quote should state whether requested stops and any road charges are covered.',
    },
    {
        q: 'Is pre-payment required?',
        a: 'Payment terms are confirmed with your booking. Payment is by cash or card.',
    },
    {
        q: 'Can I request a child seat?',
        a: 'Yes — ask with the child’s age. We confirm whether a seat can be provided before you book, so please do not assume one is included.',
    },
    {
        q: 'How do I confirm my booking?',
        a: 'Send your details through the form or WhatsApp. We reply with the fare and availability, and the booking is confirmed once you accept and the pickup arrangements are agreed.',
    },
];

const SERVICES = [
    { href: '/services/umrah-taxi', label: 'Umrah taxi service', note: 'Every leg of your Umrah' },
    { href: '/services/madinah-ziyarat', label: 'Madinah Ziyarat', note: 'Once you arrive' },
    { href: '/services/hajj-umrah-group-bus-coaster', label: 'Group transportation', note: 'Hiace and Coaster' },
    { href: '/services/chauffeur-service', label: 'Private chauffeur', note: 'Car and driver by arrangement' },
];

const ROUTES = [
    { href: '/routes/jeddah-to-madinah', label: 'Jeddah to Madinah' },
    { href: '/routes/makkah-to-jeddah-airport', label: 'Makkah hotel to Jeddah Airport' },
    { href: '/routes/makkah-to-madinah-airport', label: 'Makkah to Madinah Airport' },
    { href: '/routes/alula-to-madinah', label: 'AlUla to Madinah' },
    { href: '/routes/hail-to-madinah', label: 'Hail to Madinah' },
    { href: '/routes/makkah-to-badr', label: 'Makkah to Badr' },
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
        name: 'Makkah to Madinah Private Taxi Transfer',
        serviceType: 'Private intercity transfer',
        description: 'Private hotel-to-hotel transfer from Makkah to Madinah, approximately 435–450 km, with vehicles from a sedan to a minibus.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Makkah' }, { '@type': 'City', name: 'Madinah' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const IVORY = 'bg-[#F6F2EA]';
const eyebrow = 'text-xs font-bold uppercase tracking-[0.22em] text-[#7A5B1E]';
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

/* ----------------------------------------------------------------- page */

export default function MakkahToMadinahPage() {
    return (
        <main className={`${IVORY} text-brand-navy overflow-x-hidden`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="relative isolate">
                <Image src="/makkah-highway-scenic-route.webp" alt="A black GMC SUV on the highway leaving Makkah, with the Clock Tower behind"
                    fill priority sizes="100vw" className="object-cover object-[60%_center] -z-20" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b lg:bg-gradient-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/20" />
                <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-end">
                    <div className="text-white">
                        <nav aria-label="Breadcrumb" className="text-sm text-white/55">
                            <ol className="flex flex-wrap gap-2">
                                <li><Link href="/" className="hover:text-white">Home</Link></li>
                                <li aria-hidden>/</li>
                                <li><Link href="/routes" className="hover:text-white">Routes</Link></li>
                                <li aria-hidden>/</li>
                                <li aria-current="page" className="text-white">Makkah to Madinah</li>
                            </ol>
                        </nav>
                        <h1 className="mt-8 font-serif text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-[4.3rem] font-bold tracking-tight">
                            Makkah to Madinah Private Taxi Transfer
                        </h1>
                        <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-xl">
                            Travel between Makkah and Madinah with a private vehicle arranged around your pickup location, passenger
                            count, luggage and preferred travel time.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className={btnGold.replace('hover:bg-brand-navy hover:text-white', 'hover:bg-white')}>Check Fare</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp Booking</a>
                        </div>
                    </div>

                    {/* Route ticket */}
                    <div className="bg-[#F6F2EA] text-brand-navy rounded-lg shadow-2xl overflow-hidden">
                        <div className="px-6 sm:px-8 pt-6 pb-5 flex items-center justify-between gap-4">
                            <div>
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">From</p>
                                <p className="font-serif text-3xl font-bold">Makkah</p>
                                <p className="text-sm text-gray-500" lang="ar">مكة المكرمة</p>
                            </div>
                            <div aria-hidden className="flex-1 flex items-center gap-1.5 px-2">
                                <span className="w-2 h-2 rounded-full bg-brand-navy" />
                                <span className="flex-1 border-t-2 border-dashed border-brand-navy/30" />
                                <span className="w-2 h-2 rounded-full bg-brand-gold ring-2 ring-brand-navy" />
                            </div>
                            <div className="text-right">
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">To</p>
                                <p className="font-serif text-3xl font-bold">Madinah</p>
                                <p className="text-sm text-gray-500" lang="ar">المدينة المنورة</p>
                            </div>
                        </div>
                        <div className="relative border-t-2 border-dashed border-brand-navy/15">
                            <span aria-hidden className="absolute -left-3 -top-3 w-6 h-6 rounded-full bg-brand-navy" />
                            <span aria-hidden className="absolute -right-3 -top-3 w-6 h-6 rounded-full bg-brand-navy" />
                        </div>
                        <dl className="grid grid-cols-2 gap-px bg-brand-navy/10">
                            {[
                                ['Distance', '≈ 435–450 km'],
                                ['Driving time', '≈ 4–5 h'],
                                ['Transfer', 'Private'],
                                ['Pickup', 'Hotel to hotel*'],
                            ].map(([k, val]) => (
                                <div key={k} className="bg-[#F6F2EA] px-6 sm:px-8 py-4">
                                    <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">{k}</dt>
                                    <dd className="mt-0.5 font-semibold text-lg">{val}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="px-6 sm:px-8 py-3 text-xs text-gray-500 bg-white/60">* Subject to booking confirmation. Starting from {fareLabel(camry)} per vehicle.</p>
                    </div>
                </div>
            </section>

            {/* ============ BOOK ============ */}
            <section id="book" aria-labelledby="book-h" className="scroll-mt-24">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-[1fr_1.7fr] gap-10 lg:gap-16">
                    <div>
                        <p className={eyebrow}>Private travel between the two cities</p>
                        <h2 id="book-h" className={`${h2} mt-3`}>Your vehicle, your timing, your hotels</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                A private transfer collects you from your hotel or address in Makkah and drives directly to your confirmed
                                destination in Madinah. The vehicle is booked for your group only.
                            </p>
                            <p>
                                Choose a vehicle for your group size and luggage, pick a departure time that suits you, and add any stops you
                                would like — each one agreed in advance.
                            </p>
                        </div>
                        <ul className="mt-8 space-y-3 text-[15px]">
                            {['Pickup from your Makkah hotel or address', 'Drop-off at your Madinah hotel or address', 'Vehicle matched to passengers and bags', 'Departure time subject to availability', 'Optional stops agreed before you book'].map(x => (
                                <li key={x} className="flex gap-3"><span aria-hidden className="text-brand-gold font-bold">✓</span>{x}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white rounded-lg border border-black/5 shadow-[0_30px_80px_-40px_rgba(26,26,26,0.45)] p-6 sm:p-9">
                        <TransferForm />
                    </div>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section aria-labelledby="veh-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className={eyebrow}>Choose the right vehicle</p>
                            <h2 id="veh-h" className={`${h2} mt-3`}>Five vehicles, from a couple to a full group</h2>
                        </div>
                        <p className="text-gray-600 max-w-md text-[15px]">
                            Bag counts are for standard large suitcases; actual fit depends on suitcase size and passenger count. A listed
                            model or similar is assigned.
                        </p>
                    </div>
                    <div className="mt-12">
                        <VehicleChooser />
                    </div>
                </div>
            </section>

            {/* ============ JOURNEY & STOPS ============ */}
            <section aria-labelledby="stops-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
                    <div>
                        <p className={eyebrow}>Journey planning</p>
                        <h2 id="stops-h" className={`${h2} mt-3`}>Direct, or with stops you choose</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            The standard transfer is direct, usually on the Hijrah Highway (Highway 15). Anything beyond that — a meal stop, a
                            Badr detour, a Miqat stop — is a request you make when booking, so the time and any change to the fare can be
                            confirmed first.
                        </p>

                        <div className="mt-10 space-y-8">
                            <div>
                                <h3 className="font-serif text-xl font-bold">Prayer, rest and refreshments</h3>
                                <p className="mt-2 text-gray-600">Tell us which breaks you want and they are planned into the drive.</p>
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold">Badr detour</h3>
                                <p className="mt-2 text-gray-600">
                                    Badr is off the main highway, so a visit is a detour rather than part of the direct transfer. Request it in
                                    advance; it changes the journey time and may change the fare.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-serif text-xl font-bold">Miqat enquiries</h3>
                                <p className="mt-2 text-gray-600">
                                    The Miqat at Dhul Hulaifah (Abyar Ali) is on the Madinah side and is mainly used when travelling from Madinah
                                    to Makkah. If your itinerary needs a Miqat stop, tell us before booking. For which Miqat applies to you,
                                    follow qualified religious guidance — our drivers do not give rulings.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Route diagram */}
                    <figure className="self-center">
                        <svg viewBox="0 0 400 520" className="w-full max-w-md mx-auto h-auto" role="img" aria-labelledby="mm-route-t mm-route-d">
                            <title id="mm-route-t">Makkah to Madinah route diagram</title>
                            <desc id="mm-route-d">A direct line from Makkah north to Madinah, with an optional detour branching west to Badr and rejoining. Not to scale.</desc>
                            <path d="M200 470 L200 50" stroke="#1A1A1A" strokeWidth="4" strokeLinecap="round" />
                            <path d="M200 360 C 80 330, 70 200, 200 160" fill="none" stroke="#B8860B" strokeWidth="3" strokeDasharray="8 8" />
                            <circle cx="200" cy="470" r="14" fill="#1A1A1A" />
                            <circle cx="200" cy="50" r="16" fill="#FFCC00" stroke="#1A1A1A" strokeWidth="4" />
                            <circle cx="96" cy="262" r="9" fill="#F6F2EA" stroke="#B8860B" strokeWidth="3" />
                            <text x="226" y="476" fontSize="22" fontWeight="700" fill="#1A1A1A">Makkah</text>
                            <text x="230" y="58" fontSize="22" fontWeight="700" fill="#1A1A1A">Madinah</text>
                            <text x="226" y="270" fontSize="15" fill="#4B5563">Direct transfer</text>
                            <text x="226" y="290" fontSize="15" fill="#4B5563">≈ 435–450 km · 4–5 h</text>
                            <text x="20" y="250" fontSize="16" fontWeight="700" fill="#7A5B1E">Badr</text>
                            <text x="20" y="290" fontSize="13" fill="#7A5B1E">optional</text>
                            <text x="20" y="306" fontSize="13" fill="#7A5B1E">detour</text>
                        </svg>
                        <figcaption className="mt-3 text-center text-xs text-gray-500">Simplified diagram, not to scale.</figcaption>
                    </figure>
                </div>

                {/* Direct vs detour */}
                <div className="mt-20 grid md:grid-cols-2 gap-px bg-brand-navy/15 rounded-lg overflow-hidden border border-brand-navy/15">
                    <div className="bg-white p-7 sm:p-9">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">Option 1</p>
                        <h3 className="mt-1 font-serif text-2xl font-bold">Direct Makkah to Madinah transfer</h3>
                        <ul className="mt-5 space-y-2.5 text-gray-700">
                            <li>— Point-to-point travel</li>
                            <li>— No sightseeing itinerary</li>
                            <li>— Around 4–5 hours of driving</li>
                            <li>— Exact destination confirmed before booking</li>
                        </ul>
                    </div>
                    <div className="bg-brand-gold-pale/50 p-7 sm:p-9">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">Option 2</p>
                        <h3 className="mt-1 font-serif text-2xl font-bold">Transfer with an optional stop</h3>
                        <ul className="mt-5 space-y-2.5 text-gray-700">
                            <li>— Requested stop discussed in advance</li>
                            <li>— Additional time may be needed</li>
                            <li>— Any extra charge confirmed before booking</li>
                            <li>— Drop-off arrangements agreed in advance</li>
                        </ul>
                    </div>
                </div>
                <p className="mt-4 text-sm text-gray-600">This is why two journeys on the same route can receive different quotes.</p>
            </section>

            {/* ============ PICKUP & DROP-OFF ============ */}
            <section aria-labelledby="hotel-h" className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Pickup and drop-off</p>
                        <h2 id="hotel-h" className={`${h2} mt-3`}>Hotel to hotel, confirmed in advance</h2>
                        <p className="mt-5 text-white/70 leading-relaxed">
                            Near both Harams, vehicles can only stop at permitted points, so the exact pickup and drop-off spots are confirmed
                            with you through the booking.
                        </p>
                    </div>
                    <div>
                        <p className="font-semibold">Send us</p>
                        <ol className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-4">
                            {['Makkah hotel or pickup address', 'Madinah hotel or drop-off address', 'Travel date', 'Preferred departure time', 'Passenger count', 'Luggage count', 'Any stop requests'].map((x, i) => (
                                <li key={x} className="flex gap-4 border-b border-white/10 pb-4">
                                    <span className="font-serif text-brand-gold font-bold w-6">{i + 1}</span>
                                    <span className="text-white/85">{x}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============ FARE ============ */}
            <section aria-labelledby="fare-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className={eyebrow}>Pricing</p>
                        <h2 id="fare-h" className={`${h2} mt-3`}>Makkah to Madinah Taxi Fare</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Starting fares are per vehicle for a direct transfer, not per passenger. The final fare can depend on:
                        </p>
                        <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
                            {['Vehicle category', 'Passenger count', 'Luggage', 'Exact pickup and drop-off', 'Travel date and season', 'Optional detours', 'Waiting time or extras'].map(x => (
                                <li key={x} className="flex gap-3"><span aria-hidden className="text-[#7A5B1E]">—</span>{x}</li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-gray-600">
                            When you receive your quote, confirm whether your requested stops and any road charges are included. Payment by
                            cash or card.
                        </p>
                    </div>
                    <div>
                        <table className="w-full text-left bg-white rounded-lg overflow-hidden border border-brand-navy/10">
                            <caption className="sr-only">Makkah to Madinah starting fares per vehicle</caption>
                            <thead className="bg-brand-navy text-white text-[11px] uppercase tracking-[0.14em]">
                                <tr>
                                    <th scope="col" className="px-5 py-4 font-bold">Vehicle</th>
                                    <th scope="col" className="px-5 py-4 font-bold hidden sm:table-cell">Capacity</th>
                                    <th scope="col" className="px-5 py-4 font-bold text-right">Fare</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-brand-navy/10">
                                {VEHICLES.map(v => (
                                    <tr key={v.value}>
                                        <th scope="row" className="px-5 py-4 font-semibold">
                                            {v.name}
                                            <span className="block sm:hidden text-xs font-normal text-gray-500">{v.pax} pax · {v.bags} bags</span>
                                        </th>
                                        <td className="px-5 py-4 text-gray-600 hidden sm:table-cell">{v.pax} passengers · {v.bags} bags</td>
                                        <td className="px-5 py-4 text-right font-serif text-lg font-bold whitespace-nowrap">{fareLabel(v)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="mt-5 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className={btnGold}>Check Fare</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Ask on WhatsApp</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ HOW TO BOOK ============ */}
            <section aria-labelledby="how-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <p className={eyebrow}>How to book</p>
                    <h2 id="how-h" className={`${h2} mt-3`}>Four steps to your transfer</h2>
                    <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-brand-navy/15">
                        {[
                            ['Share your journey details', 'Pickup and drop-off, date, passengers and luggage.'],
                            ['Select a suitable vehicle', 'Based on your group size and bags.'],
                            ['Receive your quote', 'Confirm the fare and any stops or special requests.'],
                            ['Confirm the pickup', 'Receive the agreed pickup arrangements before you travel.'],
                        ].map(([t, d], i) => (
                            <li key={t} className="pt-6 pr-6 pb-8 lg:border-r last:border-r-0 border-brand-navy/10">
                                <p className="text-sm font-bold text-[#7A5B1E]">Step {i + 1}</p>
                                <h3 className="mt-2 font-serif text-xl font-bold">{t}</h3>
                                <p className="mt-1.5 text-gray-600 text-[15px]">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <p className={`${eyebrow} text-center`}>Questions</p>
                <h2 id="faq-h" className={`${h2} mt-3 text-center`}>Makkah to Madinah FAQs</h2>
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
            </section>

            {/* ============ RELATED ============ */}
            <section aria-label="Related services and routes" className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 lg:pb-24">
                <Link href="/routes/madinah-to-makkah"
                    className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-navy text-white rounded-lg p-8 sm:p-10 hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    <span>
                        <span className="block text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Return journey</span>
                        <span className="block mt-2 font-serif text-3xl sm:text-4xl font-bold">Madinah to Makkah</span>
                        <span className="block mt-1 text-white/60">With a Miqat stop at Dhul Hulaifah on request.</span>
                    </span>
                    <span aria-hidden className="text-3xl text-brand-gold motion-safe:transition-transform group-hover:translate-x-1">→</span>
                </Link>

                <div className="mt-12 grid lg:grid-cols-2 gap-10">
                    <div>
                        <h2 className="font-serif text-2xl font-bold">Related services</h2>
                        <ul className="mt-5 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                            {SERVICES.map(s => (
                                <li key={s.href}>
                                    <Link href={s.href} className="group flex items-center justify-between gap-4 py-4 hover:text-[#7A5B1E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        <span><span className="font-semibold">{s.label}</span> <span className="text-sm text-gray-500">— {s.note}</span></span>
                                        <span aria-hidden>→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl font-bold">Related routes</h2>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {ROUTES.map(r => (
                                <li key={r.href}>
                                    <Link href={r.href}
                                        className="px-4 min-h-[44px] inline-flex items-center rounded-full border border-brand-navy/20 bg-white text-sm font-semibold hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        {r.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="border-t border-brand-navy/10 bg-white">
                <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
                    <div>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Ready to Travel from Makkah to Madinah?</h2>
                        <p className="mt-4 text-gray-600 text-lg">
                            Share your hotel locations, travel date, passenger count and luggage details to request a private transfer quote.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <a href="#book" className={btnGold}>Check Fare</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp Booking · {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
