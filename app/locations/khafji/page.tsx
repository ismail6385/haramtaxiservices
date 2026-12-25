import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TripPlanner from './TripPlanner';

const URL = 'https://haramtaxiservice.com/locations/khafji';
const PHONE_DISPLAY = '+966 57 580 6733';
const PHONE_HREF = 'tel:+966575806733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
    alternates: { canonical: URL },
    title: 'Khafji Taxi Service | Kuwait Border & KJO Transfers',
    description:
        'Book private taxi transfers in Khafji, Saudi Arabia. Request transportation to the Kuwait border, KJO, Dammam Airport and nearby destinations.',
    keywords: [
        'Khafji taxi service', 'Khafji taxi', 'Khafji to Kuwait border taxi', 'Khafji border taxi service',
        'Khafji to KJO transportation', 'Al Khafji Joint Operations transport', 'Khafji to Dammam Airport taxi',
        'private driver in Khafji', 'Khafji local taxi',
    ],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'Khafji Taxi Service | Kuwait Border & KJO Transfers',
        description: 'Private transportation from Al Khafji to the Kuwait border, KJO, Dammam Airport and nearby cities. Quotes on WhatsApp.',
        url: URL,
        type: 'website',
    },
};

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

// Approximate road figures. DMM and Dammam: published route calculators
// (about 254 km to DMM and 298 km to central Dammam). Other rows are left
// without figures rather than guessed.
const BOARD = [
    {
        to: 'Kuwait border',
        detail: 'Saudi side of the Al Khafji land port',
        approx: 'On the northern edge of town',
        href: '/routes/khafji-to-kuwait',
        msg: 'Hello, I need a taxi from Khafji to the Kuwait border (Saudi side).',
    },
    {
        to: 'KJO',
        detail: 'Al Khafji Joint Operations offices and sites',
        approx: 'Within the Khafji area',
        href: null,
        msg: 'Hello, I need transport to/from KJO in Khafji.',
    },
    {
        to: 'Dammam Airport (DMM)',
        detail: 'King Fahd International Airport',
        approx: '≈ 250–270 km · about 3–3.5 h',
        href: '/services/dammam-airport-transfer',
        msg: 'Hello, I need a taxi from Khafji to Dammam Airport (DMM).',
    },
    {
        to: 'Dammam',
        detail: 'City centre, hotels and offices',
        approx: '≈ 300 km · about 3–3.5 h',
        href: '/locations/dammam',
        msg: 'Hello, I need a taxi from Khafji to Dammam.',
    },
    {
        to: 'Al Khobar & Dhahran',
        detail: 'Corniche, business districts, Aramco area',
        approx: 'Quoted on request',
        href: '/locations/khobar',
        msg: 'Hello, I need a taxi from Khafji to Al Khobar.',
    },
    {
        to: 'Jubail',
        detail: 'Industrial city and residential areas',
        approx: 'Quoted on request',
        href: '/locations/jubail',
        msg: 'Hello, I need a taxi from Khafji to Jubail.',
    },
    {
        to: 'Hafr Al Batin',
        detail: 'Inland city, west of Khafji',
        approx: 'Quoted on request',
        href: '/locations/hafr-al-batin',
        msg: 'Hello, I need a taxi from Khafji to Hafr Al Batin.',
    },
];

const VEHICLES = [
    { name: 'GMC Yukon', seats: 7, bags: 5, img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon', use: 'The usual choice for border runs and long highway trips with luggage.' },
    { name: 'Toyota Camry', seats: 4, bags: 2, img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry', use: 'Solo travellers, couples and business trips with light bags.' },
    { name: 'Hyundai Staria', seats: 7, bags: 4, img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria', use: 'Families who want easy entry and more legroom.' },
    { name: 'Toyota Hiace', seats: 11, bags: 16, img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace', use: 'Work crews and larger groups travelling together.' },
];

const STEPS = [
    { t: 'Pickup and destination', d: 'Tell us where to collect you — hotel, home, camp or office — and where you are going.' },
    { t: 'Date and time', d: 'Give the travel date and pickup time. For flights, share the flight time instead and we suggest the pickup.' },
    { t: 'Passengers and bags', d: 'Number of people and large suitcases, plus any vehicle preference or child seat request.' },
    { t: 'Availability and quote', d: 'We reply with the vehicle, a fixed price for the whole car and where the trip starts and ends.' },
    { t: 'Confirm on WhatsApp', d: 'Reply to confirm. You receive the driver’s details before pickup and pay by card or cash.' },
];

const FAQS = [
    {
        q: 'How can I book a taxi in Khafji?',
        a: 'Send your pickup point, destination, date, time and number of passengers on WhatsApp (+966 57 580 6733), use the planner on this page, or book through the online booking form. We reply with availability, the vehicle and a fixed quote, and the booking is confirmed once you accept it.',
    },
    {
        q: 'Can you drop me at the Kuwait border?',
        a: 'Yes. Our standard border trip takes you from your address in Khafji to the Saudi departure area of the Al Khafji land port. From there you go through Saudi exit formalities yourself, then Kuwaiti entry at Nuwaiseeb.',
    },
    {
        q: 'Do you provide transportation into Kuwait?',
        a: 'Ask when you request your quote. If continuing into Kuwait in the same car can be arranged for your date and passengers, we confirm it in writing before you travel. If it cannot, plan your onward transport from the Kuwaiti side in advance so you are not left looking for a ride after immigration.',
    },
    {
        q: 'How do I travel from Khafji to Dammam Airport?',
        a: 'Book a private transfer to King Fahd International Airport (DMM). Share your flight number and departure time and we suggest a pickup time that covers the drive, a rest stop if you want one, and the check-in time your airline recommends.',
    },
    {
        q: 'How long does the Khafji to Dammam journey take?',
        a: 'Published route calculators put central Dammam at roughly 300 km by road from Khafji, and King Fahd International Airport at roughly 250–270 km. Plan on about 3 to 3.5 hours of driving, more with stops, traffic or poor weather. Your exact route depends on your pickup point.',
    },
    {
        q: 'Can I arrange transportation to KJO?',
        a: 'Yes, you can request rides to and from Al Khafji Joint Operations offices, camps and sites, either one-off trips or scheduled journeys. Share the location pin when booking. If a site needs a gate pass or prior approval, please arrange it before the pickup time.',
    },
    {
        q: 'Are the vehicles private?',
        a: 'Yes. Every booking is a private car with its own driver. There is no ride sharing and no other passengers are added to your trip.',
    },
    {
        q: 'Can I book a taxi in advance?',
        a: 'Yes, and it is the best way to travel for border crossings, early flights and work shifts. You can also ask for a same-day ride; we will tell you straight away whether a car is available.',
    },
    {
        q: 'How much does a Khafji taxi cost?',
        a: 'We quote a fixed price for the whole vehicle rather than running a meter. The price depends on the destination, the vehicle, the time of travel and whether you need waiting time or a return trip. Send your journey details on WhatsApp and you get the price before you commit.',
    },
    {
        q: 'Can I request an SUV?',
        a: 'Yes. Choose GMC Yukon in the planner or mention it in your message. An SUV is a good choice for border journeys and long highway trips with luggage.',
    },
    {
        q: 'How many passengers and bags fit in each vehicle?',
        a: 'As a guide: Toyota Camry 4 passengers and 2 large bags; GMC Yukon 7 passengers and about 5 bags; Hyundai Staria 7 passengers and about 4 bags; Toyota Hiace 11 passengers with plenty of luggage space. Tell us your exact numbers and we suggest the right vehicle.',
    },
    {
        q: 'What information do you need for a quotation?',
        a: 'Pickup point, destination, date and pickup time, number of passengers and number of large bags. Flight details help for airport trips, and site details help for KJO pickups.',
    },
    {
        q: 'Can I arrange a return journey?',
        a: 'Yes. Ask for a return quote when you book — for example Khafji to Dammam Airport and back on your arrival — and give the return date and time, or your flight details.',
    },
    {
        q: 'Do you accept card payments, and do the drivers speak English?',
        a: 'Yes. You can pay by card or cash (SAR), and English-speaking drivers are available. Mention it when you book.',
    },
];

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function KhafjiLocationPage() {
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: 'Khafji Taxi Service | Kuwait Border & KJO Transfers',
            description: 'Private taxi transfers in Al Khafji, Saudi Arabia, to the Kuwait border, KJO, Dammam Airport and nearby destinations.',
            inLanguage: 'en',
            about: { '@type': 'City', name: 'Al Khafji', containedInPlace: { '@type': 'Country', name: 'Saudi Arabia' } },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            name: 'Khafji Taxi Service',
            url: URL,
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
            areaServed: { '@type': 'City', name: 'Al Khafji' },
            serviceType: 'Private taxi and chauffeur transfers',
            paymentAccepted: 'Cash, Credit Card',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="bg-[#F6F4EF] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="relative">
                <div className="lg:grid lg:grid-cols-12 lg:min-h-[640px]">
                    {/* Image: first on mobile, right column on desktop */}
                    <div className="relative h-[42vh] min-h-[260px] lg:h-auto lg:col-span-5 lg:col-start-8 lg:row-start-1">
                        <Image
                            src="/khafji-corniche.webp"
                            alt="Al Khafji corniche on the Arabian Gulf coast, near the Saudi–Kuwait border"
                            fill
                            priority
                            sizes="(min-width: 1024px) 42vw, 100vw"
                            className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden" />
                        <p className="absolute bottom-4 left-4 lg:bottom-8 lg:left-8 text-[11px] font-bold uppercase tracking-[0.25em] text-white/90">
                            Al Khafji · Eastern Province
                        </p>
                    </div>

                    <div className="px-5 sm:px-8 lg:px-16 pt-10 pb-12 lg:py-20 lg:col-span-7 lg:row-start-1 flex flex-col justify-center">
                        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
                            <Link href="/" className="hover:text-brand-navy">Home</Link>
                            <span className="mx-2" aria-hidden>/</span>
                            <Link href="/locations" className="hover:text-brand-navy">Locations</Link>
                            <span className="mx-2" aria-hidden>/</span>
                            <span className="text-gray-900" aria-current="page">Al Khafji</span>
                        </nav>

                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-navy/70 mb-5">
                            <span className="inline-block w-8 h-px bg-brand-gold align-middle mr-3" />
                            Gateway to Kuwait
                        </p>
                        <h1 className="font-serif font-bold text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[4rem] tracking-tight max-w-3xl">
                            Khafji Taxi Service for Kuwait Border, KJO &amp; Airport Transfers
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
                            Private transportation from Al Khafji for Kuwait border drop-offs, KJO journeys, Dammam Airport
                            transfers and local travel across the area.
                        </p>

                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a
                                href={wa('Hello, I would like a quote for a taxi in Khafji.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-brand-navy text-white font-bold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                            >
                                Get a quote on WhatsApp
                            </a>
                            <a
                                href={PHONE_HREF}
                                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg border border-gray-300 font-semibold hover:border-brand-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                            >
                                <Phone className="w-4 h-4" aria-hidden /> Call {PHONE_DISPLAY}
                            </a>
                        </div>

                        {/* Route ribbon */}
                        <ol className="mt-12 grid grid-cols-3 text-xs sm:text-sm max-w-xl" aria-label="Main journeys from Khafji">
                            {[
                                { k: 'North', v: 'Kuwait border' },
                                { k: 'In town', v: 'KJO & local' },
                                { k: 'South', v: 'Dammam Airport' },
                            ].map((s, i) => (
                                <li key={s.v} className="relative pt-5">
                                    <span className="absolute top-0 left-0 right-0 h-px bg-gray-300" aria-hidden />
                                    <span className={`absolute -top-1 left-0 w-2 h-2 rounded-full ${i === 0 ? 'bg-brand-gold' : 'bg-brand-navy'}`} aria-hidden />
                                    <span className="block text-gray-500">{s.k}</span>
                                    <span className="block font-semibold">{s.v}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============ PLANNER ============ */}
            <section id="plan" className="px-5 sm:px-8 lg:px-16 -mt-2 lg:-mt-16 relative z-10 scroll-mt-32">
                <div className="max-w-6xl lg:ml-0 lg:mr-auto bg-white border border-gray-200 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] rounded-xl p-5 sm:p-8 lg:grid lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-4 mb-6 lg:mb-0">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Request a quote</p>
                        <p className="mt-3 text-gray-700 leading-relaxed">
                            Fill in what you know and send it on WhatsApp. We reply with the vehicle, a fixed price for the whole car,
                            and exactly where your trip starts and ends.
                        </p>
                        <ul className="mt-5 space-y-2 text-sm text-gray-600">
                            <li>— Private car, no sharing</li>
                            <li>— Card or cash (SAR)</li>
                            <li>— English-speaking drivers available</li>
                        </ul>
                    </div>
                    <TripPlanner className="lg:col-span-8" heading="Plan your Khafji journey" />
                </div>
            </section>

            {/* ============ IN SHORT (direct answer) ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-8">
                    <h2 className="lg:col-span-4 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                        How does a Khafji taxi booking work?
                    </h2>
                    <div className="lg:col-span-8 space-y-5 text-lg text-gray-700 leading-relaxed">
                        <p>
                            Haram Taxi Service arranges private cars with drivers in Al Khafji, the coastal town at the
                            north-eastern tip of Saudi Arabia beside the Kuwait border. You book the whole vehicle: the driver collects
                            you from your hotel, home, camp or office and takes you directly to your destination.
                        </p>
                        <p>
                            Most journeys from Khafji fall into four groups: trips north to the <strong>Kuwait border</strong>,
                            rides to <strong>Al Khafji Joint Operations (KJO)</strong> offices and sites, long-distance transfers south to{' '}
                            <strong>King Fahd International Airport (DMM)</strong> and the Dammam–Khobar area, and{' '}
                            <strong>local travel</strong> around town. Prices are quoted per vehicle before you travel, and the booking is
                            confirmed on WhatsApp.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============ KUWAIT BORDER ============ */}
            <section className="bg-brand-navy text-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="border-h">
                <div className="max-w-6xl">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold mb-4">The border journey</p>
                    <h2 id="border-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
                        Can you take me from Khafji to the Kuwait border?
                    </h2>
                    <p className="mt-6 text-lg text-white/75 max-w-3xl leading-relaxed">
                        Yes. The Al Khafji land port is the coastal crossing between Saudi Arabia and Kuwait; the Kuwaiti side is
                        known as Nuwaiseeb. A border journey has three separate parts, and only the first one is the taxi ride.
                        Knowing who handles each part avoids surprises at the checkpoint.
                    </p>

                    <ol className="mt-14 grid md:grid-cols-3 border-t border-white/15">
                        {[
                            {
                                n: '1',
                                tag: 'Our part',
                                t: 'Taxi to the Saudi checkpoint',
                                d: 'Your driver collects you in Khafji and takes you to the Saudi departure area of the Al Khafji land port. Pickup point, drop-off point and price are confirmed on WhatsApp before you travel.',
                            },
                            {
                                n: '2',
                                tag: 'Your part',
                                t: 'Immigration and customs',
                                d: 'Each passenger completes Saudi exit and Kuwaiti entry formalities. Requirements depend on nationality and residence status; the driver cannot arrange visas or approvals.',
                            },
                            {
                                n: '3',
                                tag: 'Arrange before you go',
                                t: 'Onward travel in Kuwait',
                                d: 'If you want the same car to continue into Kuwait, ask when you request your quote and we will confirm in writing whether it can be arranged. Otherwise, plan your transport from the Kuwaiti side in advance.',
                            },
                        ].map((s, i) => (
                            <li key={s.n} className={`pt-8 pb-10 md:pr-10 ${i > 0 ? 'md:pl-10 md:border-l border-white/15 border-t md:border-t-0' : ''}`}>
                                <div className="flex items-baseline gap-4">
                                    <span className="font-serif text-6xl font-bold text-brand-gold/90 leading-none">{s.n}</span>
                                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">{s.tag}</span>
                                </div>
                                <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
                                <p className="mt-3 text-white/70 leading-relaxed">{s.d}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-6 grid lg:grid-cols-2 gap-10 lg:gap-16 border-t border-white/15 pt-12">
                        <div>
                            <h3 className="text-lg font-bold mb-4">Before a border trip</h3>
                            <ul className="space-y-3 text-white/80">
                                <li className="flex gap-3"><span className="text-brand-gold" aria-hidden>✓</span>Passport or GCC ID for every passenger, kept in hand, not in the boot.</li>
                                <li className="flex gap-3"><span className="text-brand-gold" aria-hidden>✓</span>Visa for Kuwait where your nationality needs one; Saudi residents also need a valid exit/re-entry visa.</li>
                                <li className="flex gap-3"><span className="text-brand-gold" aria-hidden>✓</span>Confirm the exact drop-off point and whether your trip ends at the Saudi checkpoint.</li>
                                <li className="flex gap-3"><span className="text-brand-gold" aria-hidden>✓</span>Allow extra time: crossings tend to be busier on weekends and holidays, and queue times vary.</li>
                            </ul>
                        </div>
                        <div className="lg:border-l lg:border-white/15 lg:pl-16">
                            <h3 className="text-lg font-bold mb-4">Official rules come from official sources</h3>
                            <p className="text-white/70 leading-relaxed">
                                Entry and exit rules depend on your nationality and immigration status and can change. Check current
                                requirements with the Saudi Ministry of Foreign Affairs visa platform or Absher (for residents), Kuwait’s
                                Ministry of Interior, and the Zakat, Tax and Customs Authority (ZATCA), which operates Saudi land ports.
                                What we share on this page is practical travel advice, not immigration guidance.
                            </p>
                            <a
                                href={wa('Hello, I need a taxi from Khafji to the Kuwait border. Can you confirm where the trip ends?')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-gold hover:underline underline-offset-4"
                            >
                                Ask about a border trip <ArrowUpRight className="w-4 h-4" aria-hidden />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ DEPARTURE BOARD ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="board-h">
                <div className="max-w-6xl">
                    <div className="lg:flex lg:items-end lg:justify-between gap-10 mb-10">
                        <h2 id="board-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight max-w-xl">
                            Where can I go by taxi from Khafji?
                        </h2>
                        <p className="mt-4 lg:mt-0 text-gray-600 max-w-md">
                            Distances are approximate road figures from published route calculators. Your actual time depends on the
                            pickup point, traffic, stops and weather.
                        </p>
                    </div>
                    <div className="border-t-2 border-brand-navy">
                        {BOARD.map(r => (
                            <div key={r.to} className="grid grid-cols-12 gap-x-4 gap-y-1 py-5 border-b border-gray-300 items-center">
                                <div className="col-span-12 sm:col-span-4">
                                    <p className="text-xl font-bold">{r.to}</p>
                                    <p className="text-sm text-gray-500">{r.detail}</p>
                                </div>
                                <p className="col-span-12 sm:col-span-4 text-gray-700 tabular-nums">{r.approx}</p>
                                <div className="col-span-12 sm:col-span-4 flex sm:justify-end gap-5 text-sm font-semibold mt-2 sm:mt-0">
                                    <a href={wa(r.msg)} target="_blank" rel="noopener noreferrer" className="text-brand-navy hover:underline underline-offset-4">
                                        Ask for a quote
                                    </a>
                                    {r.href && (
                                        <Link href={r.href} className="inline-flex items-center gap-1 text-gray-500 hover:text-brand-navy">
                                            More <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ KJO ============ */}
            <section className="bg-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="kjo-h">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Work travel</p>
                        <h2 id="kjo-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            Transport for KJO staff, contractors and visitors
                        </h2>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Al Khafji Joint Operations is the 50:50 joint venture between Aramco Gulf Operations Company and Kuwait Gulf
                            Oil Company that runs offshore oil and gas operations in the Saudi–Kuwaiti Divided Zone. Much of Khafji’s
                            daily traffic revolves around it — and so do many of our enquiries.
                        </p>
                        <p className="mt-4 text-sm text-gray-500">
                            Haram Taxi Service is an independent transport provider and is not affiliated with KJO, Aramco or KGOC.
                        </p>
                    </div>
                    <dl className="lg:col-span-6 lg:col-start-7 divide-y divide-gray-200 border-y border-gray-200">
                        {[
                            { t: 'Office and accommodation runs', d: 'Rides between accommodation, offices and sites in the Khafji area, booked one trip at a time or as a regular schedule.' },
                            { t: 'Scheduled journeys', d: 'Shift changes, early starts and regular commutes are easier to cover when booked ahead. Send the pattern and we tell you what we can cover.' },
                            { t: 'Rotations and airport runs', d: 'Transfers to Dammam Airport (DMM) at the start or end of a rotation, with flight times shared in advance.' },
                            { t: 'Crew and group moves', d: 'A Toyota Hiace carries up to 11 people for team transfers.' },
                            { t: 'Site access', d: 'Share the location pin. Gate passes or site approvals, where needed, must be arranged by you or your employer before pickup.' },
                        ].map(x => (
                            <div key={x.t} className="py-5">
                                <dt className="font-bold">{x.t}</dt>
                                <dd className="mt-1 text-gray-600">{x.d}</dd>
                            </div>
                        ))}
                        <div className="py-5">
                            <a
                                href={wa('Hello, I would like to discuss transport for KJO staff in Khafji.')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 font-semibold text-brand-navy hover:underline underline-offset-4"
                            >
                                Send a KJO transport enquiry <ArrowUpRight className="w-4 h-4" aria-hidden />
                            </a>
                        </div>
                    </dl>
                </div>
            </section>

            {/* ============ DAMMAM AIRPORT ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="dmm-h">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-10 items-center">
                    <div className="relative lg:col-span-5 aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] overflow-hidden rounded-sm">
                        <Image
                            src="/driver-nameboard.webp"
                            alt="Driver holding a name board for an airport pickup"
                            fill
                            sizes="(min-width: 1024px) 40vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-500 mb-4">Long-distance airport transfer</p>
                        <h2 id="dmm-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            How do I get from Khafji to Dammam Airport?
                        </h2>
                        <p className="mt-6 text-gray-700 leading-relaxed">
                            King Fahd International Airport (DMM) is the nearest major international airport to Khafji. Route
                            calculators put it at roughly 250–270 km by road, which usually means about 3 to 3.5 hours of driving.
                            A private transfer takes you from your door to the terminal without changes.
                        </p>

                        <div className="mt-8 border-l-2 border-brand-gold pl-6">
                            <p className="font-bold">Working out your pickup time</p>
                            <p className="mt-2 text-gray-600">
                                Driving time <span className="text-gray-400">+</span> any rest stop{' '}
                                <span className="text-gray-400">+</span> the check-in time your airline recommends{' '}
                                <span className="text-gray-400">+</span> a margin for traffic. Send us your flight number and
                                departure time and we suggest a pickup time for you.
                            </p>
                        </div>

                        <ul className="mt-8 space-y-2 text-gray-700">
                            <li>— Drop-off at your terminal; pickups from arrivals on the way back</li>
                            <li>— Sedan for light luggage, SUV or Staria for families and big suitcases</li>
                            <li>— Return transfer can be booked at the same time</li>
                        </ul>
                        <div className="mt-8 flex flex-wrap gap-5">
                            <a
                                href={wa('Hello, I need a taxi from Khafji to Dammam Airport (DMM). My flight is at: ')}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-6 py-3.5 rounded-lg bg-brand-navy text-white font-semibold hover:bg-black transition-colors"
                            >
                                Plan my airport transfer
                            </a>
                            <Link href="/services/dammam-airport-transfer" className="inline-flex items-center gap-1 font-semibold text-gray-600 hover:text-brand-navy">
                                Dammam Airport transfers <ArrowUpRight className="w-4 h-4" aria-hidden />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section className="bg-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="veh-h">
                <div className="max-w-6xl">
                    <div className="grid lg:grid-cols-12 gap-8 mb-12">
                        <h2 id="veh-h" className="lg:col-span-5 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            Which vehicle should I choose?
                        </h2>
                        <p className="lg:col-span-6 lg:col-start-7 text-gray-600 leading-relaxed">
                            Choose by luggage first, then by passengers — boot space runs out before seats do on border and airport
                            trips. Figures below are a guide; tell us your exact numbers and we suggest the right car. Child seats can be
                            requested and we confirm availability when we quote.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-10">
                        {/* Feature vehicle */}
                        <figure className="lg:col-span-7">
                            <div className="relative aspect-[16/10] bg-[#F6F4EF] overflow-hidden">
                                <Image src={VEHICLES[0].img} alt="GMC Yukon SUV used for Khafji border and highway transfers" fill
                                    sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                            </div>
                            <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                                <span>
                                    <span className="text-2xl font-bold">{VEHICLES[0].name}</span>
                                    <span className="ml-3 text-gray-500 tabular-nums">{VEHICLES[0].seats} passengers · ~{VEHICLES[0].bags} bags</span>
                                </span>
                                <Link href={VEHICLES[0].href} className="text-sm font-semibold text-brand-navy hover:underline underline-offset-4">View vehicle</Link>
                                <span className="block w-full text-gray-600">{VEHICLES[0].use}</span>
                            </figcaption>
                        </figure>

                        {/* Others */}
                        <ul className="lg:col-span-5 divide-y divide-gray-200 border-y border-gray-200 self-start">
                            {VEHICLES.slice(1).map(v => (
                                <li key={v.name} className="py-5 flex gap-5 items-center">
                                    <div className="relative w-28 h-20 sm:w-32 shrink-0 bg-[#F6F4EF] overflow-hidden">
                                        <Image src={v.img} alt={`${v.name}`} fill sizes="128px" className="object-cover" />
                                    </div>
                                    <div className="min-w-0">
                                        <Link href={v.href} className="font-bold hover:underline underline-offset-4">{v.name}</Link>
                                        <p className="text-sm text-gray-500 tabular-nums">{v.seats} passengers · ~{v.bags} bags</p>
                                        <p className="text-sm text-gray-600 mt-1">{v.use}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============ LOCAL ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="local-h">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-5">
                        <h2 id="local-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                            Getting around Khafji
                        </h2>
                        <p className="mt-6 text-gray-600 leading-relaxed">
                            Khafji is a compact coastal town, but distances between the corniche, offices, shops and the border are easier
                            by car — especially in summer heat or with luggage. Book a single ride, a return, or a driver by the hour for
                            several stops.
                        </p>
                        <Link href="/services/hourly-chauffeur" className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-navy hover:underline underline-offset-4">
                            Hourly driver hire <ArrowUpRight className="w-4 h-4" aria-hidden />
                        </Link>
                    </div>
                    <dl className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                        {[
                            { t: 'Khafji Corniche', d: 'The Gulf seafront, with its walkways, cafés and restaurants — popular in the evenings and on weekends.' },
                            { t: 'Hotels', d: 'Pickups and drop-offs at hotels around the corniche and the King Faisal and King Abdullah road areas.' },
                            { t: 'Shopping', d: 'Rides to Khafji Mall, supermarkets and the town’s commercial streets, with waiting time on request.' },
                            { t: 'KJO and work areas', d: 'Offices, accommodation and sites connected with Al Khafji Joint Operations.' },
                        ].map(x => (
                            <div key={x.t} className="border-t-2 border-brand-navy pt-4">
                                <dt className="font-bold">{x.t}</dt>
                                <dd className="mt-2 text-gray-600 leading-relaxed">{x.d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ HOW BOOKING WORKS ============ */}
            <section className="bg-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="steps-h">
                <div className="max-w-6xl">
                    <h2 id="steps-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight max-w-2xl">
                        How do I book a taxi in Khafji?
                    </h2>
                    <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-10">
                        {STEPS.map((s, i) => (
                            <li key={s.t} className="relative">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="w-9 h-9 rounded-full bg-brand-gold text-brand-navy font-bold flex items-center justify-center tabular-nums">{i + 1}</span>
                                    <span className="hidden lg:block flex-1 h-px bg-gray-300" aria-hidden />
                                </div>
                                <h3 className="font-bold">{s.t}</h3>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ PRACTICAL ADVICE ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="tips-h">
                <div className="max-w-6xl">
                    <h2 id="tips-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight max-w-2xl">
                        Practical tips for travelling from Khafji
                    </h2>
                    <div className="mt-12 grid md:grid-cols-2 gap-x-16 gap-y-10">
                        {[
                            { t: 'Share an exact pickup point', d: 'Send a location pin, the hotel name or the building and gate. At camps and large sites, say which entrance the driver should use.' },
                            { t: 'Confirm where the trip ends', d: 'For border journeys especially, make sure your confirmation states whether the trip ends at the Saudi checkpoint or continues to an address.' },
                            { t: 'Plan time, not just distance', d: 'Border queues, traffic around Dammam and weather on the coastal highway can all add time. Build in a margin rather than planning to the minute.' },
                            { t: 'Rest on long trips', d: 'A three-hour drive to Dammam is a good point for a short stop. Ask for prayer, coffee or meal stops when you book.' },
                            { t: 'Airport trips: start from your flight time', d: 'Give us the flight number and departure time, and we work backwards to a pickup time that leaves room for check-in.' },
                            { t: 'Keep documents to hand', d: 'Passports, IDs and visas should travel with you in the cabin, not packed in a suitcase in the boot.' },
                        ].map((x, i) => (
                            <div key={x.t} className="flex gap-5">
                                <span className="font-serif text-2xl font-bold text-gray-300 tabular-nums w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                                <div>
                                    <h3 className="font-bold">{x.t}</h3>
                                    <p className="mt-2 text-gray-600 leading-relaxed">{x.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-12 text-sm text-gray-500 max-w-3xl">
                        These are general travel tips. For visas, exit/re-entry and customs rules, rely on the official Saudi and Kuwaiti
                        authorities.
                    </p>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section className="bg-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="faq-h">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-4">
                        <h2 id="faq-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Khafji taxi questions</h2>
                        <p className="mt-4 text-gray-600">Can’t find your answer? Ask us on WhatsApp — we usually reply quickly.</p>
                        <a
                            href={wa('Hello, I have a question about a taxi in Khafji.')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-navy hover:underline underline-offset-4"
                        >
                            Ask a question <ArrowUpRight className="w-4 h-4" aria-hidden />
                        </a>
                    </div>
                    <div className="lg:col-span-8 border-t border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-gray-200">
                                <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span className="mt-1 text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden>+</span>
                                </summary>
                                <p className="pb-6 pr-10 text-gray-600 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ CONTINUE PLANNING ============ */}
            <section className="px-5 sm:px-8 lg:px-16 py-14 border-t border-gray-200" aria-labelledby="links-h">
                <div className="max-w-6xl">
                    <h2 id="links-h" className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500 mb-5">Continue planning</h2>
                    <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] font-semibold">
                        {[
                            { l: 'Khafji to Kuwait', h: '/routes/khafji-to-kuwait' },
                            { l: 'Kuwait to Khafji', h: '/routes/kuwait-to-khafji' },
                            { l: 'Kuwait border taxi', h: '/services/kuwait-border-taxi' },
                            { l: 'Dammam Airport transfers', h: '/services/dammam-airport-transfer' },
                            { l: 'Dammam taxi', h: '/locations/dammam' },
                            { l: 'Al Khobar taxi', h: '/locations/khobar' },
                            { l: 'Jubail taxi', h: '/locations/jubail' },
                            { l: 'Hafr Al Batin & Al Raqai border', h: '/locations/hafr-al-batin' },
                            { l: 'Chauffeur service', h: '/services/chauffeur-service' },
                            { l: 'All GCC cross-border routes', h: '/gcc-cross-border-taxi' },
                        ].map(x => (
                            <li key={x.h}>
                                <Link href={x.h} className="text-brand-navy hover:underline underline-offset-4">{x.l}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="bg-brand-navy text-white px-5 sm:px-8 lg:px-16 py-20 lg:py-28" aria-labelledby="final-h">
                <div className="max-w-6xl grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-5">
                        <h2 id="final-h" className="font-serif text-4xl sm:text-5xl font-bold leading-tight">
                            Planning a journey from Khafji?
                        </h2>
                        <p className="mt-6 text-white/75 text-lg leading-relaxed">
                            Share your route and travel time, and we will come back with a vehicle and a fixed price. No commitment until
                            you confirm.
                        </p>
                        <div className="mt-8 border-t border-white/15 pt-6">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/50">What to include</p>
                            <p className="mt-3 text-white/80">Pickup · destination · date and time · passengers · large bags · flight details for airport trips</p>
                        </div>
                        <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-3 text-xl font-bold hover:text-brand-gold transition-colors">
                            <Phone className="w-5 h-5 text-brand-gold" aria-hidden /> {PHONE_DISPLAY}
                        </a>
                        <p className="text-sm text-white/50 mt-1">Call or WhatsApp the same number</p>
                    </div>
                    <div className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-xl p-5 sm:p-8">
                        <TripPlanner variant="dark" heading="Send your journey details" />
                    </div>
                </div>
            </section>
        </div>
    );
}
