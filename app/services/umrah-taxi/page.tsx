import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import UmrahPlanner from './UmrahPlanner';
import JourneyMap, { type Station } from './JourneyMap';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/services/umrah-taxi';
const PHONE_DISPLAY = '+966 57 580 6733';
const PHONE_HREF = 'tel:+966575806733';
const EMAIL = 'booking@haramtaxiservice.com';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

const TITLE = 'Umrah Taxi Service Saudi Arabia | Makkah & Madinah';
const DESCRIPTION =
    'Private Umrah taxi for Jeddah Airport pickups, Makkah and Madinah hotel transfers, Ziyarat and intercity trips. Plan every leg with one contact on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: URL,
        type: 'website',
        images: DEFAULT_OG_IMAGES,
    },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const STATIONS: Station[] = [
    {
        key: 'jeddah',
        city: 'Jeddah',
        arabic: 'جدة',
        role: 'Most pilgrims land at King Abdulaziz International Airport. We collect you after arrivals and drive you straight to your hotel in Makkah — or to Madinah if you are starting there.',
        services: [
            { label: 'Jeddah Airport pickup', href: '/services/jeddah-airport-transfer', note: 'Send your flight number' },
            { label: 'Jeddah Airport to Makkah', href: '/routes/jeddah-airport-to-makkah', note: 'About 100 km' },
            { label: 'Jeddah Airport to Madinah', href: '/routes/jeddah-airport-to-madinah', note: 'About 410 km' },
            { label: 'Jeddah city transfers', href: '/locations/jeddah', note: 'Hotels, Al Balad, Corniche' },
        ],
        cta: { label: 'Arrange airport pickup', href: '#plan-airport' },
    },
    {
        key: 'makkah',
        city: 'Makkah',
        arabic: 'مكة المكرمة',
        role: 'Hotel transfers, trips towards the Haram, Ziyarat of the historic sites, and the long drive to Madinah when your Makkah days are done.',
        services: [
            { label: 'Hotel to Haram transport', href: '/services/hotel-to-haram-transport', note: 'Nearest permitted drop-off' },
            { label: 'Makkah Ziyarat', href: '/services/makkah-ziyarat', note: 'Order and timing to suit you' },
            { label: 'Makkah to Madinah', href: '/routes/makkah-to-madinah', note: 'About 450 km' },
            { label: 'Makkah to Jeddah Airport', href: '/routes/makkah-to-jeddah-airport', note: 'Return flights' },
            { label: 'Group transport', href: '/services/hajj-umrah-group-bus-coaster', note: 'Hiace and Coaster' },
        ],
        cta: { label: 'Request Makkah transport', href: '#plan-hotel' },
    },
    {
        key: 'madinah',
        city: 'Madinah',
        arabic: 'المدينة المنورة',
        role: 'Hotel pickups and drop-offs, Ziyarat around the city, and transfers to Madinah Airport or back to Jeddah and Makkah.',
        services: [
            { label: 'Madinah Ziyarat', href: '/services/madinah-ziyarat', note: 'Quba, Qiblatayn, Uhud' },
            { label: 'Madinah Airport transfer', href: '/services/madinah-airport-transfer', note: 'Arrivals and departures' },
            { label: 'Madinah to Makkah', href: '/routes/madinah-to-makkah', note: 'Miqat at Dhul Hulaifah' },
            { label: 'Madinah to Jeddah', href: '/routes/madinah-to-jeddah', note: 'About 400 km' },
            { label: 'Madinah taxi service', href: '/locations/madinah', note: 'City transfers' },
        ],
        cta: { label: 'Request Madinah transport', href: '#plan-madinah-ziyarat' },
    },
];

const HOPS = [
    { label: 'Jeddah Airport → Makkah', detail: 'about 100 km · around 1–1.5 h' },
    { label: 'Makkah → Madinah', detail: 'about 450 km · around 4.5–5 h' },
];

const AIRPORT_CHECKLIST = [
    ['Flight number', 'so the pickup time can follow your actual landing'],
    ['Arrival date and time', 'as printed on your ticket, in Saudi time'],
    ['Passengers', 'adults, children and anyone who needs extra help'],
    ['Luggage', 'number of large suitcases, plus Zamzam or wheelchairs'],
    ['Hotel or address', 'the exact hotel name in Makkah or Madinah'],
];

const MAKKAH_SITES = [
    { name: 'Jabal al-Nour', note: 'The mountain of the Cave of Hira. The climb is steep; the car waits at the foot.' },
    { name: 'Jabal Thawr', note: 'The mountain of the cave of the Hijrah, south of the city. Usually seen from below.' },
    { name: 'Mina', note: 'The valley of the tent city, used during Hajj.' },
    { name: 'Muzdalifah', note: 'Between Mina and Arafat, passed on the same road.' },
    { name: 'Arafat & Jabal al-Rahmah', note: 'The plain of the Day of Arafah, east of Makkah.' },
    { name: 'Masjid Aisha (Taneem)', note: 'The nearest point outside the Haram boundary, used by many for a further Umrah.', href: '/routes/haram-to-masjid-aisha' },
    { name: 'Al Jiranah', note: 'A second Miqat point north-east of Makkah.', href: '/routes/haram-to-jiranah' },
];

const MADINAH_SITES = [
    { name: 'Masjid Quba', note: 'The first mosque built in Islam, about 3–4 km south of Masjid an-Nabawi.' },
    { name: 'Mount Uhud & the martyrs’ cemetery', note: 'Site of the Battle of Uhud, north of the city, with Jabal al-Rumah opposite.' },
    { name: 'Masjid al-Qiblatayn', note: 'The mosque of the two Qiblas, in the north-west of the city.' },
    { name: 'The Seven Mosques', note: 'Near the site of the Battle of the Trench (Khandaq).' },
    { name: 'Date farms and markets', note: 'Often added at the end of a Ziyarat.' },
];

const FLEET = [
    { type: 'Sedan', name: 'Toyota Camry', pax: 4, img: '/toyota-camry-taxi-sedan.webp', fit: 'Couples and small families. Airport runs and city transfers with light luggage.' },
    { type: 'SUV', name: 'GMC Yukon', pax: 7, img: '/gmc-yukon-xl-taxi.webp', fit: 'Families who want more space and a higher seat, including on the Makkah–Madinah drive.' },
    { type: 'MPV', name: 'Hyundai Staria', pax: 7, img: '/hyundai-staria-family-taxi.webp', fit: 'Families with plenty of bags. Sliding doors make getting in easier for elderly passengers.' },
    { type: 'Van', name: 'Toyota Hiace', pax: 11, img: '/toyota-hiace-commuter-van.webp', fit: 'Extended families and small groups travelling with full luggage.' },
    { type: 'Group', name: 'Toyota Coaster', pax: 17, img: '/toyota-coaster-minibus.webp', fit: 'Umrah groups moving together between airport, hotels and Ziyarat sites.' },
];

const ITINERARY = [
    { step: 'Jeddah Airport pickup', place: 'Jeddah', detail: 'Collected after arrivals; meeting point confirmed before you fly.' },
    { step: 'Transfer to your Makkah hotel', place: 'Makkah', detail: 'About 100 km. Straight to the hotel for Umrah.' },
    { step: 'Makkah Ziyarat', place: 'Makkah', detail: 'A half-day of the historic sites on a day that suits you.' },
    { step: 'Makkah to Madinah', place: 'On the road', detail: 'About 450 km, with prayer and rest stops you choose.' },
    { step: 'Madinah Ziyarat', place: 'Madinah', detail: 'Quba, Qiblatayn and Uhud, arranged around your prayers.' },
    { step: 'Madinah Airport drop-off', place: 'Madinah', detail: 'Timed against your departure flight.' },
];

const GUIDANCE = [
    {
        h: 'Before you land',
        p: 'Send your flight number, arrival time, passenger count, bags and hotel name a few days ahead. If your flight changes, send the new details on the same WhatsApp chat.',
    },
    {
        h: 'Pickup coordination',
        p: 'The exact meeting point and the driver’s contact details are confirmed with you before pickup. Airports and hotels each have their own pickup areas, so wait for those instructions rather than going to the kerb.',
    },
    {
        h: 'Ihram and the Miqat',
        p: 'Pilgrims flying into Jeddah from abroad usually pass the Miqat in the air and enter Ihram before landing. Travelling by road from Madinah, the Miqat is Dhul Hulaifah (Abyar Ali). Tell us your plan before departure so a stop can be built in; for rulings, ask your scholar or group leader.',
    },
    {
        h: 'Prayer and rest breaks',
        p: 'On long drives such as Makkah to Madinah, tell us when you want to stop for prayer, food or rest. The time is planned into the trip rather than squeezed in.',
    },
    {
        h: 'Planning Ziyarat',
        p: 'Choose the sites, the order and roughly how long you want at each. In Madinah, a Rawdah visit needs a Nusuk permit, so share your slot and we will time pickups around it.',
    },
    {
        h: 'Busy seasons',
        p: 'Ramadan — especially the last ten nights — and the weeks around Hajj bring heavy traffic and changing road controls near the Harams. Around Hajj, entry to Makkah and to Mina, Muzdalifah and Arafat is permit-controlled. Book early and allow extra time.',
    },
];

const PROCESS = [
    ['Tell us the plan', 'One journey or the whole trip, with dates, passengers and bags.'],
    ['Receive a quote', 'A price per vehicle for each journey, and the vehicle we suggest.'],
    ['Confirm on WhatsApp', 'The trip is booked once you accept the quote — not before.'],
    ['Pickup details', 'The meeting point and driver contact are shared before each pickup.'],
];

const FAQS = [
    {
        q: 'Do you provide Umrah taxi services in Makkah, Madinah and Jeddah?',
        a: 'Yes. We arrange private transfers in and between Jeddah, Makkah and Madinah: airport pickups, hotel transfers, Ziyarat, and intercity journeys such as Makkah to Madinah.',
    },
    {
        q: 'Can I book a taxi from Jeddah Airport to Makkah?',
        a: 'Yes. Jeddah Airport to a Makkah hotel is about 100 km and usually takes around an hour to an hour and a half, depending on traffic. Send your flight number and hotel name for a quote.',
    },
    {
        q: 'Can I arrange the airport pickup and hotel transfer together?',
        a: 'Yes. The airport pickup and the drive to your hotel are one journey — the driver collects you at arrivals and takes you directly to the hotel.',
    },
    {
        q: 'Can I book a complete Makkah and Madinah transportation itinerary?',
        a: 'Yes. Send every journey you need — airport, hotel transfers, Ziyarat, Makkah to Madinah and the return to the airport — in one request. We quote each leg, subject to vehicle and driver availability on your dates.',
    },
    {
        q: 'Do you provide Makkah and Madinah Ziyarat tours?',
        a: 'We provide the private transport for Ziyarat: the car or van, the driver and the waiting time between sites. You choose the sites and the order. We do not provide a religious guide.',
    },
    {
        q: 'Can I book Makkah to Madinah private transportation?',
        a: 'Yes. The drive is about 450 km and usually takes around four and a half to five hours, plus any stops. We collect you from your Makkah hotel and drop you at your Madinah hotel.',
    },
    {
        q: 'Can one driver handle my complete Umrah itinerary?',
        a: 'You can ask for it, and we will try to arrange it, but we cannot promise the same driver for every journey. Each leg is assigned according to driver and vehicle availability on the day.',
    },
    {
        q: 'Which vehicle is suitable for a family?',
        a: 'For up to four people with light luggage, a Toyota Camry is usually enough. For five to seven passengers, or a family with several large suitcases, a Hyundai Staria or GMC Yukon is a better fit. Tell us the number of people and bags and we will suggest one.',
    },
    {
        q: 'Can I book a vehicle for a large group?',
        a: 'Yes. A Toyota Hiace seats up to 11 and a Toyota Coaster up to 17. Larger groups need more than one vehicle. Share the passenger count and luggage so we can plan the right combination.',
    },
    {
        q: 'Are child seats available?',
        a: 'Ask for a child seat when you request your quote, with the child’s age. We confirm whether one can be provided for your journey before you book — please do not assume it is included.',
    },
    {
        q: 'Can I request wheelchair assistance?',
        a: 'Tell us about any passenger with limited mobility and whether you are bringing a folding wheelchair. We will suggest a vehicle with easier access and enough space, and confirm what is possible before you book. We cannot promise a wheelchair-accessible vehicle with a ramp or lift.',
    },
    {
        q: 'How do I arrange a Miqat stop?',
        a: 'Tell us when you book that you need to stop at the Miqat to enter Ihram. On the road from Madinah to Makkah this is Dhul Hulaifah (Abyar Ali); from the Taif side it is Qarn al-Manazil. Our drivers do not give religious rulings, so confirm your Miqat with your scholar or group.',
    },
    {
        q: 'Do you provide transportation during Ramadan?',
        a: 'Yes, subject to availability. Ramadan is one of the busiest periods of the year, especially the last ten nights, so book as early as you can and allow extra time near the Harams.',
    },
    {
        q: 'How are Umrah taxi fares calculated?',
        a: 'Prices are per vehicle. Jeddah Airport to a Makkah hotel starts from SAR 300 in a Toyota Camry or SAR 450 in a GMC Yukon, Makkah to Madinah from SAR 400 or SAR 1,000, and Ziyarat from SAR 250 or SAR 450. Vans and minibuses depend on the vehicle, pickup and destination, date, season, waiting time and stops. The full fare is confirmed before you book.',
    },
    {
        q: 'Is the price per passenger or per vehicle?',
        a: 'Per vehicle. The quote covers the whole car or van for that journey, not each passenger.',
    },
    {
        q: 'Do I need to pay in advance?',
        a: 'Payment terms are confirmed with your quote. Payment is by cash or card.',
    },
    {
        q: 'Can I book a one-way airport transfer only?',
        a: 'Yes. You do not have to book a full itinerary — a single airport transfer, one hotel transfer or one Ziyarat trip is fine.',
    },
    {
        q: 'How do I confirm my booking?',
        a: 'Send your details on WhatsApp or through the booking form. We reply with a quote, and the trip is confirmed when you accept it. Before pickup we share the meeting point and the driver’s contact details.',
    },
    {
        q: 'Can I request additional stops?',
        a: 'Yes. Mention any stops — a Miqat, a restaurant, a pharmacy or a Ziyarat site — when you request the quote. Extra stops and waiting time are included in the quote when agreed in advance.',
    },
    {
        q: 'How can I contact the booking team?',
        a: `On WhatsApp or by phone at ${PHONE_DISPLAY}, or by email at ${EMAIL}. English-speaking drivers are available on request.`,
    },
];

const RELATED = [
    { href: '/services/hajj-umrah-group-bus-coaster', label: 'Hajj & Umrah group transport', note: 'Hiace and Coaster for groups' },
    { href: '/services/wheelchair-accessible-umrah-taxi', label: 'Umrah taxi for limited mobility', note: 'Space for a folding wheelchair' },
    { href: '/services/safe-umrah-taxi-solo-females-families', label: 'Safe Umrah taxi for families', note: 'Women and family travellers' },
    { href: '/services/riyadh-to-makkah-umrah-taxi', label: 'Riyadh to Makkah Umrah taxi', note: 'Road trip with a Miqat stop' },
    { href: '/locations/makkah', label: 'Makkah taxi service', note: 'Around the city' },
    { href: '/locations/madinah', label: 'Madinah taxi service', note: 'Around the city' },
    { href: '/services/jeddah-airport-transfer', label: 'Jeddah Airport taxi', note: 'King Abdulaziz International' },
    { href: '/services/taif-miqat-transfer', label: 'Taif Miqat transfer', note: 'Qarn al-Manazil' },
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
        isPartOf: { '@type': 'WebSite', url: 'https://haramtaxiservice.com', name: 'Haram Taxi Service' },
        about: { '@id': `${URL}#service` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        '@id': `${URL}#service`,
        name: 'Umrah Taxi Service',
        serviceType: 'Private Umrah transportation',
        description: 'Private transfers for Umrah pilgrims: Jeddah and Madinah airport pickups, Makkah and Madinah hotel transfers, Ziyarat transport, and intercity journeys between Jeddah, Makkah and Madinah.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733', email: EMAIL },
        areaServed: [
            { '@type': 'City', name: 'Makkah' },
            { '@type': 'City', name: 'Madinah' },
            { '@type': 'City', name: 'Jeddah' },
        ],
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Umrah transport',
            itemListElement: ['Airport transfer', 'Hotel transfer', 'Makkah Ziyarat', 'Madinah Ziyarat', 'Makkah to Madinah transfer', 'Group transport'].map(n => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: n },
            })),
        },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const eyebrow = 'text-xs font-bold uppercase tracking-[0.22em]';
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnLine = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md border border-current font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

/* ----------------------------------------------------------------- page */

export default function UmrahTaxiPage() {
    return (
        <main className="bg-[#FAF8F3] text-brand-navy overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="relative isolate min-h-[640px] lg:min-h-[720px] flex items-end">
                <Image src="/makkah-haram-night-view.webp" alt="The Kaaba and Masjid al-Haram in Makkah at night, surrounded by pilgrims"
                    fill priority sizes="100vw" className="object-cover object-[center_60%] -z-20" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-navy via-brand-navy/80 to-brand-navy/30" />
                <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-14 lg:pb-20">
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-white">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/services" className="hover:text-white">Services</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-white">Umrah Taxi</li>
                        </ol>
                    </nav>
                    <p className={`${eyebrow} text-brand-gold mt-8`}>Jeddah · Makkah · Madinah</p>
                    <h1 className="mt-4 font-serif text-white text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl">
                        Umrah Taxi Service in Saudi Arabia
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl">
                        Private cars and vans for every part of your Umrah — the airport pickup, hotel transfers, Ziyarat and the drive
                        between Makkah and Madinah — arranged through one contact on WhatsApp.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3">
                        <a href="#plan" className={btnGold.replace('hover:bg-brand-navy hover:text-white', 'hover:bg-white')}>Book Your Umrah Taxi</a>
                        <a href={wa('Hello Haram Taxi Service, I would like to arrange Umrah transportation.')} target="_blank" rel="noopener noreferrer" className={btnWa}>
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                    <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-y-6 border-t border-white/15 pt-7 max-w-4xl">
                        {[
                            ['Airports', 'Jeddah & Madinah'],
                            ['Hotel transfers', 'Makkah & Madinah'],
                            ['Ziyarat', 'Both holy cities'],
                            ['Vehicles', 'Sedan to Coaster'],
                        ].map(([k, v]) => (
                            <div key={k}>
                                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/50">{k}</dt>
                                <dd className="mt-1 text-white font-semibold">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ PLANNER ============ */}
            <section id="plan" aria-labelledby="plan-h" className="scroll-mt-24 relative">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20 grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
                    <div>
                        <p className={`${eyebrow} text-brand-navy/60`}>Request a quote</p>
                        <h2 id="plan-h" className={`${h2} mt-3`}>One request for one journey — or all of them</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            Choose the journey type, or pick <strong>Multi-city itinerary</strong> to list every transfer of your trip in one go.
                            Your request opens in WhatsApp, ready to send.
                        </p>
                        <ol className="mt-8 space-y-5 border-l-2 border-brand-gold pl-6">
                            {PROCESS.map(([t, d], i) => (
                                <li key={t}>
                                    <p className="font-semibold"><span className="text-brand-navy/40 mr-2">0{i + 1}</span>{t}</p>
                                    <p className="text-sm text-gray-600 mt-1">{d}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="bg-white rounded-lg shadow-[0_30px_80px_-40px_rgba(26,26,26,0.45)] border border-black/5 p-6 sm:p-9">
                        <UmrahPlanner />
                    </div>
                </div>
            </section>

            {/* ============ JOURNEY ============ */}
            <section aria-labelledby="journey-h" className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="max-w-3xl">
                        <p className={`${eyebrow} text-brand-gold`}>The Umrah journey</p>
                        <h2 id="journey-h" className={`${h2} mt-3`}>Three cities, one booking contact</h2>
                        <p className="mt-5 text-white/70 leading-relaxed text-lg">
                            Most Umrah trips follow the same line: land in Jeddah, perform Umrah in Makkah, then travel on to Madinah.
                            Select a city to see the transport we arrange there.
                        </p>
                    </div>
                    <div className="mt-14">
                        <JourneyMap stations={STATIONS} hops={HOPS} />
                    </div>
                </div>
            </section>

            {/* ============ A. AIRPORT ============ */}
            <section aria-labelledby="airport-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="relative">
                        <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] rounded-lg overflow-hidden">
                            <Image src="/jeddah-airport-pickup-service.webp" alt="A driver holding the door of a black SUV outside King Abdulaziz International Airport, Jeddah"
                                fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                        </div>
                        <p className="absolute -bottom-6 right-4 sm:right-8 bg-brand-gold text-brand-navy px-5 py-4 rounded-md font-serif text-lg font-bold shadow-lg">
                            JED · MED
                        </p>
                    </div>
                    <div>
                        <p className={`${eyebrow} text-brand-navy/60`}>A — Airport transfers</p>
                        <h2 id="airport-h" className={`${h2} mt-3`}>From arrivals to your hotel</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed text-lg">
                            Jeddah Airport to Makkah or Madinah, Madinah Airport to your hotel, and the return trip to either airport when you
                            fly home. Families and groups are matched to a vehicle with room for everyone’s luggage.
                        </p>
                        <div className="mt-8 border border-brand-navy/15 rounded-lg bg-white">
                            <p className="px-6 pt-5 text-sm font-bold">Send us before you travel</p>
                            <ul className="divide-y divide-brand-navy/10 mt-2">
                                {AIRPORT_CHECKLIST.map(([k, v]) => (
                                    <li key={k} className="px-6 py-3.5 flex flex-col sm:flex-row sm:gap-4">
                                        <span className="font-semibold sm:w-44 shrink-0">{k}</span>
                                        <span className="text-gray-600 text-sm sm:text-[15px]">{v}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <p className="mt-5 text-sm text-gray-600">
                            The meeting point and pickup instructions are confirmed with you before you arrive — terminals and pickup areas
                            differ, so wait for our message.
                        </p>
                        <a href="#plan-airport" className={`${btnGold} mt-7`}>Arrange Airport Pickup</a>
                    </div>
                </div>
            </section>

            {/* ============ B. HOTEL & HARAM ============ */}
            <section aria-labelledby="haram-h" className="border-y border-brand-navy/10 bg-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20">
                    <div>
                        <p className={`${eyebrow} text-brand-navy/60`}>B — Makkah hotel & Haram transfers</p>
                        <h2 id="haram-h" className={`${h2} mt-3`}>Hotel transfers, and as close to the Haram as the roads allow</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed text-lg">
                            We move you between hotels, take you from outlying districts such as Aziziyah towards the Haram, and collect you
                            again afterwards. Waiting time and pickup times are agreed when you book.
                        </p>
                        <a href="#plan-hotel" className={`${btnGold} mt-8`}>Request a Hotel Transfer</a>
                    </div>
                    <aside className="bg-brand-gold-pale/60 border-l-4 border-brand-gold rounded-r-lg p-7 self-start">
                        <p className="font-serif text-xl font-bold">Access near the Haram</p>
                        <ul className="mt-4 space-y-3 text-[15px] text-gray-700 leading-relaxed list-disc pl-5">
                            <li>Private cars cannot drive into the restricted central area around Masjid al-Haram.</li>
                            <li>Drop-off and pickup happen at the nearest permitted point, which can change by time of day and season.</li>
                            <li>At prayer times, during Ramadan and around Hajj, closures and diversions are common — allow extra time.</li>
                            <li>We confirm the meeting point with you before each pickup.</li>
                        </ul>
                    </aside>
                </div>
            </section>

            {/* ============ C. MAKKAH ZIYARAT ============ */}
            <section aria-labelledby="mz-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12 lg:gap-20">
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={`${eyebrow} text-brand-navy/60`}>C — Makkah Ziyarat</p>
                        <h2 id="mz-h" className={`${h2} mt-3`}>The historic sites of Makkah</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            We provide the vehicle and driver; you choose which sites, in what order and for how long. A typical Ziyarat
                            takes a few hours. We do not provide a guide or religious rulings.
                        </p>
                        <p className="mt-4 text-sm text-gray-600">
                            In the weeks around Hajj, access to Mina, Muzdalifah and Arafat is restricted and permit-controlled. Some
                            sites are viewed from the road rather than entered.
                        </p>
                        <a href={wa('Hello Haram Taxi Service, I would like transport for a Makkah Ziyarat.')} target="_blank" rel="noopener noreferrer" className={`${btnWa} mt-8`}>
                            Request Ziyarat Transportation
                        </a>
                        <p className="mt-4 text-sm"><Link href="/services/makkah-ziyarat" className="font-semibold underline underline-offset-4 hover:text-brand-navy/70">More about Makkah Ziyarat</Link></p>
                    </div>
                    <ol className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                        {MAKKAH_SITES.map((s, i) => (
                            <li key={s.name} className="py-6 grid grid-cols-[3rem_1fr] gap-4">
                                <span className="font-serif text-2xl font-bold text-brand-gold">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    <h3 className="font-serif text-xl font-bold">
                                        {s.href ? <Link href={s.href} className="hover:underline underline-offset-4">{s.name}</Link> : s.name}
                                    </h3>
                                    <p className="mt-1 text-gray-600">{s.note}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ D. MADINAH ZIYARAT ============ */}
            <section aria-labelledby="mdz-h" className="relative bg-[#0F2A23] text-white overflow-hidden">
                <div className="grid lg:grid-cols-2">
                    <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-full">
                        <Image src="/quba-mosque-madinah.webp" alt="The white minarets and domes of Masjid Quba in Madinah"
                            fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="px-5 sm:px-10 lg:px-16 py-16 lg:py-24">
                        <p className={`${eyebrow} text-brand-gold`}>D — Madinah Ziyarat</p>
                        <h2 id="mdz-h" className={`${h2} mt-3`}>Around the City of the Prophet ﷺ</h2>
                        <p className="mt-5 text-white/70 leading-relaxed">
                            A private car for the sites most visitors include, timed around the prayers at Masjid an-Nabawi.
                        </p>
                        <ul className="mt-8 space-y-5">
                            {MADINAH_SITES.map(s => (
                                <li key={s.name} className="border-l-2 border-brand-gold/60 pl-5">
                                    <h3 className="font-semibold text-lg">{s.name}</h3>
                                    <p className="text-white/60 text-[15px] mt-0.5">{s.note}</p>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-10 flex flex-col sm:flex-row gap-3">
                            <a href={wa('Hello Haram Taxi Service, I would like transport for a Madinah Ziyarat.')} target="_blank" rel="noopener noreferrer" className={btnWa}>
                                Request Madinah Ziyarat
                            </a>
                            <Link href="/services/madinah-ziyarat" className={`${btnLine} text-white hover:bg-white hover:text-brand-navy`}>Madinah Ziyarat details</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ E. MAKKAH TO MADINAH ============ */}
            <section aria-labelledby="mm-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <p className={`${eyebrow} text-brand-navy/60`}>E — Makkah to Madinah</p>
                <h2 id="mm-h" className={`${h2} mt-3 max-w-3xl`}>Hotel door to hotel door, about 450 km</h2>
                <div className="mt-12 relative">
                    <div aria-hidden className="hidden md:block absolute left-0 right-0 top-[11px] border-t-2 border-dashed border-brand-navy/25" />
                    <ol className="grid md:grid-cols-4 gap-8 md:gap-6">
                        {[
                            ['Makkah hotel', 'Pickup at the time you choose, with luggage loaded at the hotel.'],
                            ['Highway 15 north', 'Prayer, food and rest stops planned in advance.'],
                            ['Approach to Madinah', 'Total driving time is usually around 4.5–5 hours.'],
                            ['Madinah hotel', 'Drop-off at your hotel or the nearest permitted point.'],
                        ].map(([t, d], i) => (
                            <li key={t} className="relative pl-8 md:pl-0">
                                <span aria-hidden className={`absolute left-0 top-0 md:static md:mb-5 block w-6 h-6 rounded-full border-4 ${i === 0 || i === 3 ? 'bg-brand-gold border-brand-gold' : 'bg-[#FAF8F3] border-brand-navy/40'}`} />
                                <p className="font-serif text-xl font-bold">{t}</p>
                                <p className="mt-1.5 text-gray-600 text-[15px]">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                    <a href="#plan-makkah-madinah" className={btnGold}>Request a Private Transfer Quote</a>
                    <Link href="/routes/makkah-to-madinah" className="font-semibold underline underline-offset-4">Makkah to Madinah route details</Link>
                    <Link href="/routes/madinah-to-makkah" className="font-semibold underline underline-offset-4">Madinah to Makkah (with Miqat)</Link>
                </div>
            </section>

            {/* ============ FLEET ============ */}
            <section aria-labelledby="fleet-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 lg:pt-28">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className={`${eyebrow} text-brand-navy/60`}>Vehicles</p>
                            <h2 id="fleet-h" className={`${h2} mt-3`}>From a sedan for two to a coaster for the whole group</h2>
                        </div>
                        <p className="text-gray-600 max-w-md text-[15px]">
                            Models shown are examples. The vehicle assigned is a listed model or similar, depending on availability and
                            your passenger and luggage numbers.
                        </p>
                    </div>
                </div>
                <div className="mt-12 pb-20 lg:pb-28">
                    <ul className="flex lg:grid lg:grid-cols-5 gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:max-w-7xl lg:mx-auto pb-4 lg:pb-0 [scrollbar-width:thin]">
                        {FLEET.map(v => (
                            <li key={v.name} className="snap-start shrink-0 w-[78%] sm:w-[45%] lg:w-auto flex flex-col">
                                <div className="relative aspect-[4/3] rounded-md overflow-hidden bg-[#F1EEE6]">
                                    <Image src={v.img} alt={`${v.name} ${v.type.toLowerCase()} for Umrah transfers`} fill
                                        sizes="(min-width: 1024px) 20vw, (min-width: 640px) 45vw, 78vw" className="object-cover" />
                                    <span className="absolute top-3 left-3 bg-brand-navy text-white text-[11px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded">{v.type}</span>
                                </div>
                                <h3 className="mt-4 font-serif text-xl font-bold">{v.name} <span className="font-sans text-sm font-normal text-gray-500">or similar</span></h3>
                                <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                    <span className="flex gap-[3px]" aria-hidden>
                                        {Array.from({ length: 17 }).map((_, i) => (
                                            <span key={i} className={`w-[5px] h-3 rounded-sm ${i < v.pax ? 'bg-brand-gold' : 'bg-brand-navy/10'}`} />
                                        ))}
                                    </span>
                                    Up to {v.pax}
                                </p>
                                <p className="mt-3 text-sm text-gray-600 leading-relaxed flex-1">{v.fit}</p>
                                <a href={wa(`Hello Haram Taxi Service, I would like an Umrah taxi quote for a ${v.name}.`)} target="_blank" rel="noopener noreferrer"
                                    className="mt-4 text-sm font-bold underline underline-offset-4 hover:text-[#1a9a49]">
                                    Request a quote for this vehicle
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ F. GROUPS + PRICING ============ */}
            <section aria-labelledby="price-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-14 lg:gap-20">
                <div>
                    <p className={`${eyebrow} text-brand-navy/60`}>F — Families & groups</p>
                    <h2 className={`${h2} mt-3`}>Sized to your group, not squeezed into one car</h2>
                    <p className="mt-5 text-gray-600 leading-relaxed">
                        Tell us how many people are travelling and how many large bags you have. Bigger groups may need two vehicles, or a
                        Coaster, and we will tell you which before you book.
                    </p>
                    <table className="mt-8 w-full text-left">
                        <caption className="sr-only">Suggested vehicle by group size</caption>
                        <thead>
                            <tr className="text-[11px] uppercase tracking-[0.16em] text-gray-500 border-b border-brand-navy/15">
                                <th scope="col" className="py-3 font-bold">Passengers</th>
                                <th scope="col" className="py-3 font-bold">Usually suggested</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-brand-navy/10">
                            {[
                                ['1–4', 'Toyota Camry'],
                                ['5–7', 'Hyundai Staria or GMC Yukon'],
                                ['8–11', 'Toyota Hiace'],
                                ['12–17', 'Toyota Coaster'],
                                ['18+', 'Several vehicles'],
                            ].map(([p, v]) => (
                                <tr key={p}>
                                    <td className="py-3.5 font-serif text-lg font-bold">{p}</td>
                                    <td className="py-3.5 text-gray-700">{v}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="mt-3 text-xs text-gray-500">Heavy luggage can move you up a size.</p>
                    <a href="#plan-group" className={`${btnGold} mt-8`}>Book Group Transportation</a>
                </div>

                <div id="pricing" className="bg-brand-navy text-white rounded-lg p-8 sm:p-10 self-start">
                    <p className={`${eyebrow} text-brand-gold`}>Pricing</p>
                    <h2 id="price-h" className="font-serif text-3xl font-bold mt-3">Umrah taxi prices, per vehicle</h2>
                    <p className="mt-4 text-white/70 leading-relaxed">Starting prices for the most-booked Umrah trips:</p>
                    <table className="mt-5 w-full text-left text-[15px]">
                        <caption className="sr-only">Umrah taxi starting prices in Saudi riyals</caption>
                        <thead>
                            <tr className="border-b border-white/25 text-xs uppercase tracking-[0.14em] text-white/55">
                                <th scope="col" className="py-2 pr-3 font-semibold">Trip</th>
                                <th scope="col" className="py-2 pr-3 font-semibold text-right">Sedan</th>
                                <th scope="col" className="py-2 font-semibold text-right">GMC</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {[
                                ['Jeddah Airport → Makkah hotel', '300', '450'],
                                ['Makkah ↔ Madinah, hotel to hotel', '400', '1,000'],
                                ['Madinah Airport → Madinah hotel', '150', '350'],
                                ['Makkah or Madinah Ziyarat', '250', '450'],
                                ['Masjid Aisha Meeqat', '130', '250'],
                            ].map(([t, a, b]) => (
                                <tr key={t}>
                                    <th scope="row" className="py-2.5 pr-3 font-normal text-white/90">{t}</th>
                                    <td className="py-2.5 pr-3 text-right font-bold text-brand-gold whitespace-nowrap">SAR {a}</td>
                                    <td className="py-2.5 text-right font-bold whitespace-nowrap">SAR {b}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <p className="mt-3 text-sm text-white/60">
                        Sedan = Toyota Camry (up to 4), GMC = GMC Yukon (up to 7). <Link href="/pricing" className="font-semibold text-white underline underline-offset-4">See the full price list</Link>.
                    </p>
                    <p className="mt-6 text-white/70 leading-relaxed">Vans, minibuses and other trips are quoted for the whole vehicle, based on:</p>
                    <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                        {[
                            'The vehicle you need',
                            'Passengers and luggage',
                            'Pickup and destination',
                            'Date, time and season',
                            'Waiting time',
                            'Extra stops',
                        ].map(x => (
                            <li key={x} className="flex gap-3"><span aria-hidden className="text-brand-gold">—</span>{x}</li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm text-white/60">
                        Ramadan and the Hajj season are the busiest times and can affect both availability and price. The complete fare is
                        agreed on WhatsApp before you confirm. Payment by cash or card.
                    </p>
                    <a href="#plan" className={`${btnGold.replace('hover:bg-brand-navy hover:text-white', 'hover:bg-white')} mt-8 w-full sm:w-auto`}>
                        Request Your Umrah Taxi Quote
                    </a>
                </div>
            </section>

            {/* ============ ITINERARY ============ */}
            <section aria-labelledby="itin-h" className="bg-brand-gold-pale/50 border-y border-brand-gold/30">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={`${eyebrow} text-brand-navy/60`}>Multi-leg trips</p>
                        <h2 id="itin-h" className={`${h2} mt-3`}>Plan Your Complete Umrah Transportation</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Send every journey in one request and we quote them together, so you have one contact for the whole trip. Each
                            leg is confirmed subject to vehicle and driver availability; the same driver for every leg cannot be guaranteed.
                        </p>
                        <a href="#plan-multi" className={`${btnGold} mt-8`}>Discuss Your Full Itinerary</a>
                    </div>
                    <div>
                        <p className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] bg-white border border-brand-navy/15 rounded px-3 py-1.5">
                            Example itinerary — not a fixed package
                        </p>
                        <ol className="mt-8 relative border-l-2 border-brand-navy/15 ml-4">
                            {ITINERARY.map((s, i) => (
                                <li key={s.step} className="relative pl-10 pb-9 last:pb-0">
                                    <span aria-hidden className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-brand-navy text-brand-gold font-bold text-sm flex items-center justify-center">{i + 1}</span>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">{s.place}</p>
                                    <h3 className="font-serif text-xl font-bold mt-1">{s.step}</h3>
                                    <p className="text-gray-600 mt-1">{s.detail}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============ FAMILY & ACCESSIBILITY ============ */}
            <section aria-labelledby="care-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className={`${eyebrow} text-brand-navy/60`}>Families, elderly passengers & accessibility</p>
                        <h2 id="care-h" className={`${h2} mt-3`}>Tell us who is travelling, and we plan around them</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            Umrah groups often include grandparents, young children and passengers who tire easily. The more we know in advance,
                            the better we can match the vehicle and the timings.
                        </p>
                        <div className="mt-8 relative aspect-[16/10] rounded-lg overflow-hidden">
                            <Image src="/umrah-family-arrival.webp" alt="A family arriving for Umrah with their luggage" fill
                                sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                        </div>
                    </div>
                    <div>
                        <dl className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                            {[
                                ['Child seats', 'Ask with the child’s age. We confirm whether a seat can be provided before you book.'],
                                ['Limited mobility', 'Tell us who needs help getting in and out. An MPV with sliding doors is often easier.'],
                                ['Wheelchairs', 'Mention a folding wheelchair or walker so space is kept for it. We cannot promise a ramp or lift vehicle.'],
                                ['Luggage', 'Count large cases, Zamzam containers and mobility equipment.'],
                                ['Extra space', 'If anyone needs to stretch out or lie back, a larger vehicle may be worth it.'],
                            ].map(([k, v]) => (
                                <div key={k} className="py-5">
                                    <dt className="font-serif text-lg font-bold">{k}</dt>
                                    <dd className="mt-1 text-gray-600">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-6 text-sm text-gray-600">
                            See also{' '}
                            <Link href="/services/wheelchair-accessible-umrah-taxi" className="font-semibold underline underline-offset-4">Umrah taxi for limited mobility</Link>
                            {' '}and{' '}
                            <Link href="/services/safe-umrah-taxi-solo-females-families" className="font-semibold underline underline-offset-4">Umrah taxi for women and families</Link>.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ GUIDANCE ============ */}
            <section aria-labelledby="guide-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <p className={`${eyebrow} text-brand-navy/60`}>Pilgrim travel guidance</p>
                    <h2 id="guide-h" className={`${h2} mt-3 max-w-3xl`}>Practical notes before you travel</h2>
                    <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
                        {GUIDANCE.map((g, i) => (
                            <article key={g.h} className="border-t-2 border-brand-navy pt-5">
                                <p className="text-sm font-bold text-brand-navy/40">{String(i + 1).padStart(2, '0')}</p>
                                <h3 className="mt-2 font-serif text-xl font-bold">{g.h}</h3>
                                <p className="mt-3 text-gray-600 leading-relaxed text-[15px]">{g.p}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ HOW WE WORK ============ */}
            <section aria-labelledby="trust-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
                    <div>
                        <p className={`${eyebrow} text-brand-navy/60`}>How we work</p>
                        <h2 id="trust-h" className={`${h2} mt-3`}>Clear before you travel</h2>
                    </div>
                    <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
                        {[
                            ['Direct WhatsApp contact', `Talk to the booking team on ${PHONE_DISPLAY} before, during and after your trip.`],
                            ['A quote before anything is booked', 'You see the price per vehicle first; nothing is confirmed until you accept it.'],
                            ['Pickup details in advance', 'Meeting point and driver contact are shared before each pickup.'],
                            ['Vehicle matched to your group', 'Suggested from your passenger and luggage numbers, not a one-size default.'],
                            ['Cash or card', 'Pay the agreed fare by cash or card.'],
                            ['English-speaking drivers', 'Available on request — ask when you book.'],
                        ].map(([k, v]) => (
                            <div key={k}>
                                <dt className="font-semibold text-lg">{k}</dt>
                                <dd className="mt-1.5 text-gray-600 text-[15px] leading-relaxed">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <p className={`${eyebrow} text-brand-navy/60 text-center`}>Questions</p>
                    <h2 id="faq-h" className={`${h2} mt-3 text-center`}>Umrah taxi FAQs</h2>
                    <div className="mt-12 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                        {FAQS.map(f => (
                            <details key={f.q} className="group py-1">
                                <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 font-semibold text-lg rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold">{f.q}</h3>
                                    <span aria-hidden className="mt-1 shrink-0 w-6 h-6 rounded-full border border-brand-navy/30 flex items-center justify-center text-sm transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-6 pr-10 text-gray-600 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ RELATED ============ */}
            <section aria-labelledby="rel-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                <h2 id="rel-h" className="font-serif text-2xl sm:text-3xl font-bold">Related transport</h2>
                <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-brand-navy/10">
                    {RELATED.map(r => (
                        <li key={r.href} className="border-r border-b border-brand-navy/10">
                            <Link href={r.href} className="group block h-full p-6 hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                <span className="block font-semibold">{r.label}</span>
                                <span className="block mt-1 text-sm text-gray-500 group-hover:text-white/60">{r.note}</span>
                                <span aria-hidden className="block mt-4 text-brand-gold transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="relative isolate overflow-hidden">
                <Image src="/masjid-nabawi-madinah.webp" alt="" fill sizes="100vw" className="object-cover -z-20" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-brand-navy/85" />
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-24 text-center text-white">
                    <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Plan Your Umrah Journey</h2>
                    <p className="mt-5 text-white/75 text-lg">
                        Send us your dates and the journeys you need. We reply on WhatsApp with a quote for each one.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={wa('Hello Haram Taxi Service, I would like to plan transport for my Umrah trip.')} target="_blank" rel="noopener noreferrer" className={btnWa}>
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                        <a href={PHONE_HREF} className={`${btnLine} text-white hover:bg-white hover:text-brand-navy`}>Call us</a>
                        <a href={`mailto:${EMAIL}`} className={`${btnLine} text-white hover:bg-white hover:text-brand-navy`}>{EMAIL}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
