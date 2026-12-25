import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import YukonBooking from './YukonBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/fleet/gmc-yukon';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello Haram Taxi Service, I would like to check availability for a GMC Yukon with driver.')}`;

const TITLE = 'GMC Yukon Taxi Saudi Arabia | Private Luxury SUV';
const DESCRIPTION =
    'Book a GMC Yukon with a private driver in Saudi Arabia for airport transfers, executive travel, family trips and intercity journeys. Check availability.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const SPECS: { k: string; v: string; note: string; confirm?: boolean }[] = [
    { k: 'Vehicle', v: 'GMC Yukon', note: 'Standard Yukon or Yukon XL depending on availability — confirmed in your quote.' },
    { k: 'Category', v: 'Full-size premium SUV', note: 'Three rows of seating.' },
    { k: 'Passengers', v: 'Up to 7', note: 'Passenger seats, not counting the driver. Children count as passengers.' },
    { k: 'Luggage', v: 'Depends on seats in use', note: 'More passengers means less cargo space. Share your bag count and sizes.', confirm: true },
    { k: 'Transmission', v: 'Confirmed with booking', note: 'Ask if it matters for your trip.', confirm: true },
    { k: 'Interior & trim', v: 'Varies by vehicle', note: 'Seat material and equipment depend on the vehicle assigned.', confirm: true },
    { k: 'Service', v: 'Private, with driver', note: 'Booked for your party only. Not a self-drive rental.' },
    { k: 'Availability', v: 'Subject to confirmation', note: 'We confirm the vehicle for your date when we reply.', confirm: true },
];

const COMFORT = [
    { t: 'Room to sit properly', d: 'Compared with a sedan, a full-size SUV gives passengers more space in the second row and a third row for extra travellers — useful when nobody wants to sit squeezed for a long drive.' },
    { t: 'A calm arrival after a flight', d: 'After a long flight, a private SUV waiting for your party only means no queue, no sharing and a straight drive to your hotel, home or meeting.' },
    { t: 'Families in one vehicle', d: 'Parents, children and grandparents can travel together instead of splitting across two cars. Tell us about child seats when you enquire.' },
    { t: 'Long intercity drives', d: 'On journeys of several hours — such as Makkah to Madinah — a higher seating position and more cabin space make the hours easier. Rest and prayer stops can be agreed in advance.' },
];

const USES = [
    { key: 'airport', t: 'VIP Airport Transfers', d: 'Private transport between airports, hotels, residences and meeting places. Share your flight number when you enquire.' },
    { key: 'executive', t: 'Executive Business Travel', d: 'For business travellers who prefer a private SUV for meetings, office visits and scheduled journeys through the day.' },
    { key: 'family', t: 'Family Trips', d: 'A practical choice for families who need more cabin space than a standard sedan offers.' },
    { key: 'delegation', t: 'Corporate Delegations', d: 'For small executive groups of up to 7 passengers. Larger delegations need more than one vehicle or a van.' },
    { key: 'umrah', t: 'Umrah & Pilgrimage Transfers', d: 'Private journeys between Jeddah, Makkah and Madinah, subject to availability and the route arrangements we confirm.' },
    { key: 'tour', t: 'Private Tours', d: 'Sightseeing and planned visits with an itinerary and waiting time agreed before the day.' },
    { key: 'event', t: 'Special Events', d: 'Transport for conferences, business events and private occasions, with timings set in advance.' },
];

const FIT = [
    { who: '1–3 travellers, light luggage', rec: 'A Toyota Camry may be all you need.', href: '/fleet/toyota-camry', cta: 'Toyota Camry' },
    { who: 'Up to 4 travellers with full-size suitcases', rec: 'Usually a comfortable fit — unused rear seats leave more room for luggage. We confirm when we reply.', yukon: true },
    { who: '5–7 travellers with cabin bags', rec: 'Fits the Yukon’s seats. Tell us the bag count so we can check cargo space.', yukon: true },
    { who: '6–7 travellers, each with a large suitcase', rec: 'Likely too much luggage for one Yukon. A Hyundai Staria or Toyota Hiace may suit better.', href: '/fleet/hyundai-staria', cta: 'Hyundai Staria' },
    { who: '8 or more travellers', rec: 'More than a Yukon seats. A Toyota Hiace takes up to 11, or ask about two vehicles.', href: '/fleet/toyota-hiace', cta: 'Toyota Hiace' },
];

const ROUTES = [
    { href: '/routes/jeddah-airport-to-makkah', from: 'Jeddah Airport', to: 'Makkah', d: 'Arrival transfer from King Abdulaziz International Airport to your Makkah hotel.', dist: 'About 100 km' },
    { href: '/routes/jeddah-to-madinah', from: 'Jeddah', to: 'Madinah', d: 'A long private drive north, with rest stops agreed before you leave.', dist: 'About 400 km' },
    { href: '/routes/makkah-to-madinah', from: 'Makkah', to: 'Madinah', d: 'Hotel to hotel between the two holy cities, with optional stops on request.', dist: 'About 435–450 km' },
    { href: '/routes/makkah-to-jeddah-airport', from: 'Makkah hotel', to: 'Jeddah Airport', d: 'Departure transfer timed around your flight and check-in.', dist: 'About 100 km' },
    { href: '/routes/madinah-hotel-to-jeddah-airport', from: 'Madinah hotel', to: 'Jeddah Airport', d: 'A long departure drive for flights leaving from Jeddah.', dist: 'About 415 km' },
    { href: '/routes/madinah-hotel-to-madinah-airport', from: 'Madinah hotel', to: 'Madinah Airport', d: 'A short transfer from your hotel to Prince Mohammad bin Abdulaziz Airport.', dist: 'About 20 km' },
];

const SERVICES = [
    { href: '/locations/makkah', t: 'Makkah Taxi Service', d: 'Hotel, Haram-area and city journeys' },
    { href: '/locations/madinah', t: 'Madinah Taxi Service', d: 'Hotel, airport and Ziyarat trips' },
    { href: '/services/umrah-taxi', t: 'Umrah Taxi', d: 'Jeddah, Makkah and Madinah legs' },
    { href: '/services/airport-transfers', t: 'Airport Transfers', d: 'Arrivals and departures across KSA' },
    { href: '/services/business-travel', t: 'Business Travel', d: 'Meetings, offices and events' },
    { href: '/services/intercity-taxi', t: 'Intercity Transfers', d: 'Long-distance private journeys' },
    { href: '/services/family-taxi', t: 'Family Transport', d: 'Space for families and children' },
    { href: '/services/hourly-chauffeur', t: 'Hourly Chauffeur', d: 'A driver for a set number of hours' },
];

const SIMILAR = [
    { href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', tag: 'Sedan · up to 4', d: 'A standard private sedan for individual travellers and small parties with light luggage.' },
    { href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp', t: 'Hyundai Staria', tag: 'Van · up to 7', d: 'A modern van-style option when a family or small group has more luggage.' },
    { href: '/fleet/toyota-hiace', img: '/toyota-hiace-commuter-van.webp', t: 'Toyota Hiace', tag: 'Group van · up to 11', d: 'For larger parties that want to travel together. Luggage space is confirmed per booking.' },
];

const FAQS = [
    { q: 'Does the GMC Yukon come with a private driver?', a: 'Yes. Every GMC Yukon booking is a private vehicle with a driver, reserved for your party only. This is not a self-drive car rental. English-speaking drivers are available — mention it when you enquire.' },
    { q: 'How many passengers can the GMC Yukon accommodate?', a: 'Up to 7 passengers, not counting the driver. Children count as passengers and each needs a seat. If your party is larger, we can suggest a Toyota Hiace or two vehicles.' },
    { q: 'How much luggage can fit inside the GMC Yukon?', a: 'It depends on how many seats are in use and how big the bags are. With fewer passengers, rear seats can make room for more suitcases; with all 7 seats filled, cargo space for large suitcases is limited. Tell us your bag count and sizes and we confirm before you book.' },
    { q: 'Is the GMC Yukon suitable for airport transfers?', a: 'Yes. It is a popular choice for airport arrivals and departures, especially for families and business travellers with luggage. Share your flight number and arrival time and we confirm the pickup arrangements in our reply.' },
    { q: 'Can I book a GMC Yukon from Jeddah Airport to Makkah?', a: 'Yes, subject to availability on your date. Send your arrival details, hotel name, passengers and bags, and we reply with availability and a quote.' },
    { q: 'Is the GMC Yukon suitable for Makkah to Madinah journeys?', a: 'Yes. For a drive of around 4–5 hours, the extra cabin space is welcome. Rest stops, prayer stops or a visit on the way can be requested and included in the quote.' },
    { q: 'Can I book a GMC Yukon for executive business travel?', a: 'Yes. You can book point-to-point journeys or a driver for a set number of hours. Share your schedule, pickup addresses and any billing details you need on the quote.' },
    { q: 'Is fuel included in the booking?', a: 'Your confirmed quotation states what is included. Please check it for fuel, and ask us if anything is unclear before you accept.' },
    { q: 'Are tolls included in the quoted fare?', a: 'This depends on the route and the quote. The confirmed quotation should list inclusions and exclusions such as tolls, parking and waiting time — ask us if any of these are not mentioned.' },
    { q: 'Can I request a child seat?', a: 'Yes, child seats can be requested and are subject to availability. Tick the option in the form and we confirm before the trip.' },
    { q: 'Is the GMC Yukon XL available?', a: 'Sometimes. The vehicle offered may be a standard GMC Yukon or a Yukon XL, depending on availability. If you need the XL — for example for extra luggage space — tick the preference in the form and we will tell you whether we can confirm one. Please don’t assume an XL unless your quote says so.' },
    { q: 'How can I confirm availability and pricing?', a: 'Send your route, date, passengers and luggage on WhatsApp or through the booking form. We check availability and reply with a quote. Nothing is booked until you accept it. Card payment is accepted.' },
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
        name: 'GMC Yukon private SUV with driver',
        description: 'Private GMC Yukon with driver for up to 7 passengers in Saudi Arabia.',
        url: URL,
        serviceType: 'Private SUV with driver',
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const eyebrow = 'text-[11px] font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-4xl font-bold leading-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy';
const btnGhost = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md border border-white/40 text-white font-semibold hover:border-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function GmcYukonPage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section className="relative bg-brand-navy text-white overflow-hidden">
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-white">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/fleet" className="hover:text-white">Fleet</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-white">GMC Yukon</li>
                        </ol>
                    </nav>
                </div>

                <div className={`${wrap} pt-10 pb-14 lg:pb-20 grid gap-10 lg:grid-cols-12 items-center`}>
                    <div className="lg:col-span-5 relative z-10">
                        <p className={`${eyebrow} text-brand-gold`}>Premium SUV · Private driver</p>
                        <h1 className="mt-4 font-serif text-4xl md:text-5xl xl:text-[3.5rem] font-bold leading-[1.05]">
                            GMC Yukon Private Luxury SUV in Saudi Arabia
                        </h1>
                        <p className="mt-6 text-lg text-white/80 leading-relaxed">
                            Travel in a spacious private SUV with a driver. Book a GMC Yukon for airport pickups, executive
                            journeys, family transportation and intercity transfers across Saudi Arabia.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className={btnGold}>Book GMC Yukon</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnGhost}>Check Availability</a>
                        </div>
                        <p className="mt-4 text-sm text-white/60">WhatsApp {PHONE_DISPLAY} · Card payment accepted</p>
                    </div>

                    <div className="lg:col-span-7">
                        <figure className="relative">
                            <div className="relative aspect-square sm:aspect-[5/4] lg:aspect-square w-full overflow-hidden rounded-lg">
                                <Image
                                    src="/gmc-yukon-xl-taxi.webp"
                                    alt="Black GMC Yukon SUV parked in front of a modern stone and glass building"
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 58vw, 100vw"
                                    className="object-cover"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-navy/90 to-transparent" aria-hidden />
                            </div>
                            <figcaption className="mt-2 text-xs text-white/50">Illustrative image. The vehicle assigned may differ in colour, trim and length.</figcaption>
                        </figure>
                    </div>
                </div>

                {/* key facts bar */}
                <div className="border-t border-white/15">
                    <dl className={`${wrap} grid grid-cols-2 md:grid-cols-4`}>
                        {[
                            ['Category', 'Premium SUV'],
                            ['Passengers', 'Up to 7'],
                            ['Luggage', 'Ask by bag size'],
                            ['Service', 'Private, with driver'],
                        ].map(([k, v], i) => (
                            <div key={k} className={`py-5 ${i % 2 ? 'pl-4 md:pl-6' : 'pr-4'} ${i > 0 ? 'md:border-l md:border-white/15 md:pl-6' : ''} ${i > 1 ? 'border-t border-white/15 md:border-t-0' : ''}`}>
                                <dt className={`${eyebrow} text-white/50`}>{k}</dt>
                                <dd className="mt-1 font-serif text-xl font-bold">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ------------------------------------------------ specs */}
            <section aria-labelledby="specs-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="grid gap-6 lg:grid-cols-12 items-end">
                        <div className="lg:col-span-6">
                            <p className={`${eyebrow} text-gray-500`}>Specification</p>
                            <h2 id="specs-h" className={`mt-3 ${h2}`}>The GMC Yukon, as we can confirm it</h2>
                        </div>
                        <p className="lg:col-span-6 text-gray-600 leading-relaxed">
                            Yukons differ by trim, length and year, so we don’t publish one invented profile. Items marked
                            <span className="mx-1 inline-block rounded bg-brand-gold-pale px-1.5 text-xs font-bold">Confirm</span>
                            are checked for your date when we reply.
                        </p>
                    </div>
                    <dl className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-gray-200">
                        {SPECS.map(s => (
                            <div key={s.k} className="border-r border-b border-gray-200 p-5 sm:p-6">
                                <dt className="flex items-center justify-between gap-2">
                                    <span className={`${eyebrow} text-gray-500`}>{s.k}</span>
                                    {s.confirm && <span className="rounded bg-brand-gold-pale px-1.5 text-[10px] font-bold uppercase tracking-wider">Confirm</span>}
                                </dt>
                                <dd className="mt-3">
                                    <span className="block font-serif text-xl font-bold">{s.v}</span>
                                    <span className="block mt-2 text-sm text-gray-600 leading-relaxed">{s.note}</span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ------------------------------------------------ comfort */}
            <section aria-labelledby="comfort-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200">
                <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${eyebrow} text-gray-500`}>Why an SUV</p>
                        <h2 id="comfort-h" className={`mt-3 ${h2}`}>Comfortable private travel in a premium SUV</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            The reasons people choose a Yukon are practical: space, privacy and a calmer journey — not a list of gadgets.
                        </p>
                    </div>
                    <ol className="lg:col-span-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
                        {COMFORT.map((c, i) => (
                            <li key={c.t} className="border-t-2 border-brand-navy pt-5">
                                <span className="font-serif text-sm font-bold text-gray-400">0{i + 1}</span>
                                <h3 className="mt-1 font-serif text-xl font-bold">{c.t}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{c.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------ perfect for */}
            <section aria-labelledby="uses-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={`${eyebrow} text-gray-500`}>Perfect for</p>
                    <h2 id="uses-h" className={`mt-3 ${h2}`}>Where the Yukon makes sense</h2>
                    <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
                        {USES.map(u => (
                            <li key={u.key} className="grid gap-2 md:grid-cols-12 md:items-center py-6">
                                <h3 className="md:col-span-4 font-serif text-xl font-bold">{u.t}</h3>
                                <p className="md:col-span-6 text-gray-600 leading-relaxed">{u.d}</p>
                                <div className="md:col-span-2 md:text-right">
                                    <a href={`#book-${u.key}`} className="inline-flex items-center gap-1 min-h-[40px] text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        Enquire <span aria-hidden>→</span>
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ fit */}
            <section aria-labelledby="fit-h" className="py-16 lg:py-24 bg-brand-navy text-white">
                <div className={wrap}>
                    <div className="grid gap-10 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <p className={`${eyebrow} text-brand-gold`}>Passengers &amp; luggage</p>
                            <h2 id="fit-h" className={`mt-3 ${h2}`}>Is the GMC Yukon right for your group?</h2>
                            <p className="mt-4 text-white/75 leading-relaxed">Suitability depends on more than the seat count. Before we confirm, we look at:</p>
                            <ul className="mt-4 space-y-2 text-sm text-white/85">
                                {['Number of adults and children', 'Child seats needed', 'How many suitcases, and how big', 'Extra items — strollers, wheelchairs, equipment', 'The exact vehicle available on your date'].map(x => (
                                    <li key={x} className="flex gap-2"><span aria-hidden className="text-brand-gold">—</span>{x}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:col-span-8">
                            <table className="w-full text-left border-collapse">
                                <caption className="sr-only">Which vehicle suits your group</caption>
                                <thead>
                                    <tr className="border-b border-white/25">
                                        <th scope="col" className={`${eyebrow} text-white/50 py-3 pr-4 font-bold`}>Your group</th>
                                        <th scope="col" className={`${eyebrow} text-white/50 py-3 font-bold`}>Our guide</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {FIT.map(f => (
                                        <tr key={f.who} className="border-b border-white/15 align-top">
                                            <th scope="row" className="py-5 pr-4 font-semibold w-[42%]">
                                                {f.yukon && <span className="mr-2 inline-block rounded bg-brand-gold px-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-navy align-middle">Yukon</span>}
                                                {f.who}
                                            </th>
                                            <td className="py-5 text-white/80">
                                                {f.rec}
                                                {f.href && <> <Link href={f.href} className="font-semibold text-brand-gold underline underline-offset-2">See {f.cta}</Link></>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <p className="mt-4 text-xs text-white/50">A guide only. We confirm the vehicle and space for your party before you book; alternative vehicles are subject to availability.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ booking */}
            <section id="book" aria-labelledby="book-h" className="py-16 lg:py-24 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12 items-start`}>
                    <div className="lg:col-span-4 lg:sticky lg:top-28">
                        <p className={`${eyebrow} text-gray-500`}>Enquire</p>
                        <h2 id="book-h" className={`mt-3 ${h2}`}>Book a GMC Yukon</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            The Yukon is already selected. Three short steps — only pickup, destination, date and adults are required.
                        </p>
                        <div className="mt-8 rounded-lg bg-gray-50 border border-gray-200 p-5 text-sm text-gray-700 space-y-2">
                            <p className="font-semibold text-brand-navy">What happens next</p>
                            <p>We check Yukon availability for your date and reply with a quote that lists what is included — fuel, tolls, parking or waiting time where relevant.</p>
                            <p>Nothing is booked until you accept.</p>
                        </div>
                    </div>
                    <div className="lg:col-span-8 rounded-lg border border-gray-200 bg-white shadow-sm p-5 sm:p-8">
                        <YukonBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ routes */}
            <section aria-labelledby="routes-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={`${eyebrow} text-gray-500`}>Popular routes</p>
                            <h2 id="routes-h" className={`mt-3 ${h2}`}>Journeys often booked in a Yukon</h2>
                        </div>
                        <Link href="/routes" className="text-sm font-semibold underline underline-offset-4">All routes</Link>
                    </div>
                    <ul className="mt-10 grid gap-px bg-gray-200 border border-gray-200 sm:grid-cols-2 lg:grid-cols-3">
                        {ROUTES.map(r => (
                            <li key={r.href} className="bg-white">
                                <Link href={r.href} className="group flex h-full flex-col p-6 hover:bg-brand-gold-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className={`${eyebrow} text-gray-400`}>{r.dist} · approx.</span>
                                    <span className="mt-2 font-serif text-xl font-bold">
                                        {r.from} <span aria-hidden className="text-gray-400">→</span><span className="sr-only">to</span> {r.to}
                                    </span>
                                    <span className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">{r.d}</span>
                                    <span className="mt-4 text-sm font-semibold group-hover:underline underline-offset-4">View route</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs text-gray-500">Yukon availability is confirmed per booking for every route.</p>
                </div>
            </section>

            {/* ------------------------------------------------ services */}
            <section aria-labelledby="svc-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={`${eyebrow} text-gray-500`}>Services</p>
                    <h2 id="svc-h" className={`mt-3 ${h2}`}>Book the Yukon with these services</h2>
                    <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {SERVICES.map(s => (
                            <li key={s.href} className="border-t border-gray-200">
                                <Link href={s.href} className="group block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="flex items-center justify-between font-semibold">
                                        {s.t} <span aria-hidden className="text-gray-400 group-hover:text-brand-navy motion-safe:transition-transform group-hover:translate-x-0.5">→</span>
                                    </span>
                                    <span className="block mt-1 text-sm text-gray-600">{s.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ similar */}
            <section aria-labelledby="sim-h" className="py-16 lg:py-24 bg-gray-50 border-t border-gray-200">
                <div className={wrap}>
                    <p className={`${eyebrow} text-gray-500`}>Other vehicles</p>
                    <h2 id="sim-h" className={`mt-3 ${h2}`}>Not quite the right size?</h2>
                    <ul className="mt-10 grid gap-6 md:grid-cols-3">
                        {SIMILAR.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group flex md:block gap-4 rounded-lg bg-white border border-gray-200 overflow-hidden hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="relative w-32 md:w-full shrink-0 aspect-square md:aspect-[16/10] bg-gray-100">
                                        <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="(min-width: 768px) 33vw, 128px" className="object-cover" />
                                    </div>
                                    <div className="py-4 pr-4 md:p-5">
                                        <span className={`${eyebrow} text-gray-500`}>{v.tag}</span>
                                        <h3 className="mt-1 font-serif text-xl font-bold group-hover:underline underline-offset-4">{v.t}</h3>
                                        <p className="mt-1 text-sm text-gray-600 leading-relaxed">{v.d}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${eyebrow} text-gray-500`}>FAQ</p>
                        <h2 id="faq-h" className={`mt-3 ${h2}`}>GMC Yukon questions</h2>
                        <p className="mt-4 text-gray-600">Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Ask on WhatsApp</a>.</p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden className="text-xl text-gray-400 motion-safe:transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-600 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ final cta */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} py-14 lg:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">A private SUV, booked around your schedule.</h2>
                        <p className="mt-3 text-white/75">Tell us the route, date and party size. We reply with availability and a quote.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a href="#book" className={btnGold}>Book GMC Yukon</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnGhost}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
