import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CoasterBooking from './CoasterBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/fleet/toyota-coaster';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello, I would like to enquire about a Toyota Coaster group transfer. Pickup: ___. Destination: ___. Travel date: ___. Passengers: ___. Large bags: ___. Please share the fare and availability.')}`;

const TITLE = 'Toyota Coaster 17-Seater Saudi Arabia | Group Taxi';
const DESCRIPTION =
    'Book a private Toyota Coaster with a driver in Saudi Arabia for Umrah groups, airport transfers, family travel and private group transportation.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const SPECS: [string, string, string][] = [
    ['Vehicle', 'Toyota Coaster', 'Minibus-size vehicle for groups'],
    ['Category', 'Group transportation', 'For parties larger than a van'],
    ['Seating', 'Up to 17 passengers', 'Subject to the configuration of the vehicle assigned'],
    ['Driver', 'Private driver included', 'The driver is not counted in the passenger figure'],
    ['Luggage', 'Confirmed per booking', 'Depends on group size, bag sizes and the luggage area'],
    ['Service', 'Private transportation', 'Your group only — no other passengers'],
];

const WHY = [
    { t: 'Travel together', d: 'One vehicle instead of three or four cars — everyone leaves together, arrives together and nobody is waiting for a second car.' },
    { t: 'Group airport transfers', d: 'Coordinate a single pickup for a group landing at Jeddah or Madinah, with one driver handling the run to your hotels.' },
    { t: 'Umrah group transportation', d: 'Organised group transfers between Jeddah, Makkah and Madinah, subject to availability and the route arrangements we confirm.' },
    { t: 'Family delegations', d: 'Extended families — several households, grandparents and children — moving as one party.' },
    { t: 'Corporate groups', d: 'Business delegations, staff transport and event shuttles where the seating suits your group.' },
    { t: 'Intercity journeys', d: 'Longer routes between Saudi cities for the whole group, with rest stops planned in advance.' },
];

const SCENARIOS = [
    { t: 'Airport to hotel', d: 'Group pickup at arrivals, straight to your hotel or hotels.' },
    { t: 'Umrah & pilgrimage groups', d: 'Jeddah, Makkah and Madinah legs planned as one enquiry.' },
    { t: 'Family travel', d: 'Extended families coordinated into one suitable vehicle.' },
    { t: 'Corporate delegations', d: 'Transfers for meetings, conferences and events.' },
    { t: 'Hotel to hotel', d: 'Moving the group between accommodation in one trip.' },
    { t: 'Intercity group journeys', d: 'A private vehicle for longer drives between cities.' },
];

const PLAN = [
    'Total adults', 'Total children', 'Children’s ages', 'Large suitcases', 'Medium suitcases', 'Cabin bags',
    'Approximate luggage sizes, if known', 'Pickup location', 'Destination', 'Travel date', 'Any special requirements',
];

const ROUTES = [
    { href: '/routes/jeddah-airport-to-makkah', from: 'Jeddah Airport', to: 'Makkah', dist: '~100 km', note: 'Group arrivals' },
    { href: '/routes/jeddah-to-madinah', from: 'Jeddah', to: 'Madinah', dist: '~400 km', note: 'Intercity' },
    { href: '/routes/makkah-to-madinah', from: 'Makkah', to: 'Madinah', dist: '~435–450 km', note: 'Intercity' },
    { href: '/routes/makkah-to-jeddah-airport', from: 'Makkah hotel', to: 'Jeddah Airport', dist: '~100 km', note: 'Group departures' },
    { href: '/routes/madinah-hotel-to-jeddah-airport', from: 'Madinah hotel', to: 'Jeddah Airport', dist: '~415 km', note: 'Long departure' },
    { href: '/routes/madinah-hotel-to-madinah-airport', from: 'Madinah hotel', to: 'Madinah Airport', dist: '~20 km', note: 'Short transfer' },
];

const SERVICES = [
    { href: '/services/group-transport', t: 'Group Transportation', d: 'Vans and minibuses for parties travelling together.' },
    { href: '/services/hajj-umrah-group-bus-coaster', t: 'Hajj & Umrah Group Coaster', d: 'Group transport for pilgrimage itineraries.' },
    { href: '/services/umrah-taxi', t: 'Umrah Taxi Service', d: 'All Umrah legs — airport, Makkah and Madinah.' },
    { href: '/services/airport-transfers', t: 'Airport Transfers', d: 'Arrivals and departures at Saudi airports.' },
    { href: '/locations/makkah', t: 'Makkah Taxi Service', d: 'Journeys starting from Makkah hotels.' },
    { href: '/locations/madinah', t: 'Madinah Taxi Service', d: 'Hotel, airport and visit trips in Madinah.' },
    { href: '/services/chauffeur-service', t: 'Private Chauffeur Service', d: 'A vehicle and driver for a planned schedule.' },
];

const SIMILAR = [
    { href: '/fleet/toyota-hiace', img: '/toyota-hiace-commuter-van.webp', t: 'Toyota Hiace', pax: 11, d: 'Group van for parties whose size and luggage suit it.' },
    { href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp', t: 'Hyundai Staria', pax: 7, d: 'Modern family van for smaller groups.' },
    { href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon', pax: 7, d: 'Premium SUV for a smaller party.' },
    { href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', pax: 4, d: 'Private sedan for individuals and small parties.' },
];

const FAQS = [
    { q: 'How many passengers can the Toyota Coaster accommodate?', a: 'Up to 17 passengers, with the driver in addition to that figure. Seat layouts can differ between vehicles, so we confirm the exact configuration for your date before you book.' },
    { q: 'Is the Toyota Coaster suitable for Umrah groups?', a: 'It can be — groups often use a Coaster for airport, Makkah and Madinah transfers. Suitability depends on your group size, luggage, route and the vehicle available, which we confirm when we reply.' },
    { q: 'Can I book a Coaster from Jeddah Airport to Makkah?', a: 'Yes, you can request it. Send your flight number and arrival time, the number of passengers and bags, and your hotel in Makkah. If the group is arriving on different flights, list them all.' },
    { q: 'How much luggage can a Toyota Coaster carry?', a: 'It depends on the vehicle’s configuration, how many seats are in use and the size of the bags. We don’t publish a fixed bag count. Share your large, medium and cabin bag numbers and we check before confirming.' },
    { q: 'Can the Coaster be booked for Makkah to Madinah?', a: 'Yes. Request an intercity group transfer with your date, pickup hotel and Madinah hotel, and we reply with a journey-specific quotation.' },
    { q: 'Does the Coaster come with a driver?', a: 'Yes. It is a private vehicle with a driver, booked for your group only. It is not a self-drive rental and not a shared bus.' },
    { q: 'Can I book a Coaster for a return journey?', a: 'Yes. Choose “Return” in the form and add the return date and time. The return is confirmed and quoted along with the outbound trip.' },
    { q: 'Is the Toyota Coaster suitable for corporate transportation?', a: 'Yes, for organised business groups and delegations — airport arrivals, hotel-to-venue shuttles and site visits. Share your schedule and any billing details you need on the quotation.' },
    { q: 'Can I request child seats?', a: 'Mention your children’s ages and any child-seat needs in the enquiry. Child seats depend on availability, so we confirm before the trip.' },
    { q: 'How can I receive a Coaster quotation?', a: 'Fill in the group enquiry form on this page and send it on WhatsApp, or continue to the booking form. Include route, date, passengers and luggage. We reply with a quotation that states what is included — nothing is booked until you accept, and card payment is accepted.' },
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
        name: 'Toyota Coaster private group transport with driver',
        description: 'Private Toyota Coaster with driver for groups of up to 17 passengers in Saudi Arabia.',
        url: URL,
        serviceType: 'Private group transportation with driver',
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
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[54px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-[#e6b800] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnNavy = 'inline-flex items-center justify-center min-h-[54px] px-7 rounded-md bg-brand-navy text-white font-bold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnLine = 'inline-flex items-center justify-center min-h-[54px] px-7 rounded-md border-2 border-brand-navy text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function ToyotaCoasterPage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section>
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/fleet" className="hover:text-brand-navy">Fleet</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Toyota Coaster</li>
                        </ol>
                    </nav>
                </div>

                <div className={`${wrap} pt-10 lg:pt-14 grid gap-8 lg:grid-cols-12 lg:items-end`}>
                    <div className="lg:col-span-8">
                        <p className={`${kicker} text-gray-500`}>Private group transportation</p>
                        <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.03] md:text-6xl xl:text-7xl font-bold">
                            Toyota Coaster 17-Seater in Saudi Arabia
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg text-gray-700 leading-relaxed">
                            Travelling with a larger group? Arrange a private Toyota Coaster with a driver for airport transfers,
                            Umrah journeys, hotel transportation, family groups and intercity travel across Saudi Arabia.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#enquiry" className={btnGold}>Get Group Transfer Quote</a>
                            <a href="#specs" className={btnLine}>Explore Coaster Details</a>
                        </div>
                    </div>

                    {/* capacity panel */}
                    <aside aria-label="Group capacity" className="lg:col-span-4 rounded-lg bg-brand-navy text-white p-6 sm:p-8">
                        <p className={`${kicker} text-brand-gold`}>Group capacity</p>
                        <p className="mt-3 flex items-baseline gap-3">
                            <span className="font-serif text-7xl sm:text-8xl font-bold leading-none tabular-nums">17</span>
                            <span className="text-lg font-semibold leading-tight">passengers<br /><span className="text-white/60 font-normal text-sm">+ driver</span></span>
                        </p>
                        <div aria-hidden className="mt-5 grid grid-cols-[repeat(17,minmax(0,1fr))] gap-1">
                            {Array.from({ length: 17 }).map((_, i) => <span key={i} className="h-5 rounded-sm bg-brand-gold/90" />)}
                        </div>
                        <p className="mt-4 text-sm text-white/70">Up to 17, subject to the configuration of the vehicle assigned. Luggage space is confirmed for each booking.</p>
                    </aside>
                </div>

                <figure className={`${wrap} mt-10 lg:mt-12`}>
                    <div className="relative aspect-[16/10] sm:aspect-[2/1] lg:aspect-[5/2] overflow-hidden rounded-lg bg-gray-100">
                        <Image
                            src="/toyota-coaster-minibus.webp"
                            alt="Black Toyota Coaster minibus, full side view, parked in front of a concrete wall"
                            fill
                            priority
                            sizes="(min-width: 1280px) 1216px, 100vw"
                            className="object-cover object-[50%_52%]"
                        />
                    </div>
                    <figcaption className="mt-2 text-xs text-gray-500">Illustrative image. The vehicle assigned may differ in colour, trim and seat layout.</figcaption>
                </figure>
            </section>

            {/* ------------------------------------------------ specs */}
            <section id="specs" aria-labelledby="specs-h" className="py-16 lg:py-24 scroll-mt-24">
                <div className={wrap}>
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div>
                            <p className={`${kicker} text-gray-500`}>Specifications</p>
                            <h2 id="specs-h" className={`mt-3 ${h2}`}>Coaster capacity and service</h2>
                        </div>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnNavy}>Check Coaster Availability</a>
                    </div>
                    <div className="mt-10 overflow-hidden rounded-lg border border-gray-200">
                        <table className="w-full text-left">
                            <caption className="sr-only">Toyota Coaster specifications</caption>
                            <tbody className="divide-y divide-gray-200">
                                {SPECS.map(([k, v, n]) => (
                                    <tr key={k} className="align-top">
                                        <th scope="row" className="w-[34%] sm:w-[22%] bg-gray-50 px-4 sm:px-6 py-5 text-sm font-semibold text-gray-600">{k}</th>
                                        <td className="px-4 sm:px-6 py-5">
                                            <span className="block font-serif text-lg sm:text-xl font-bold">{v}</span>
                                            <span className="block mt-1 text-sm text-gray-600">{n}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">Transmission, year and interior features vary by vehicle and are confirmed on request.</p>
                </div>
            </section>

            {/* ------------------------------------------------ why */}
            <section aria-labelledby="why-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200">
                <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-gray-500`}>Why a Coaster</p>
                        <h2 id="why-h" className={`mt-3 ${h2}`}>Why choose a Toyota Coaster?</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            When a group outgrows a van, the alternative is several cars — more pickups to coordinate, more drivers to
                            track and a group that arrives in pieces.
                        </p>
                    </div>
                    <ol className="lg:col-span-8 grid gap-x-10 sm:grid-cols-2">
                        {WHY.map((w, i) => (
                            <li key={w.t} className="border-l-4 border-brand-gold pl-5 py-4">
                                <span className="text-xs font-bold text-gray-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="mt-1 font-serif text-xl font-bold">{w.t}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{w.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------ scenarios (journey line) */}
            <section aria-labelledby="scen-h" className="py-16 lg:py-24 bg-brand-navy text-white">
                <div className={wrap}>
                    <p className={`${kicker} text-brand-gold`}>Group travel scenarios</p>
                    <h2 id="scen-h" className={`mt-3 ${h2}`}>One vehicle for your group’s journey</h2>
                    <ol className="relative mt-12 grid gap-8 md:grid-cols-3 lg:grid-cols-6">
                        <span aria-hidden className="hidden lg:block absolute left-0 right-0 top-[11px] h-px bg-white/25" />
                        {SCENARIOS.map(s => (
                            <li key={s.t} className="relative pl-8 lg:pl-0">
                                <span aria-hidden className="absolute left-0 top-0 lg:static lg:block h-[23px] w-[23px] rounded-full border-4 border-brand-navy bg-brand-gold ring-1 ring-brand-gold" />
                                <h3 className="lg:mt-5 font-semibold text-lg leading-snug">{s.t}</h3>
                                <p className="mt-1.5 text-sm text-white/70 leading-relaxed">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------ planning */}
            <section aria-labelledby="plan-h" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-start`}>
                    <div className="lg:col-span-5">
                        <p className={`${kicker} text-gray-500`}>Before you book</p>
                        <h2 id="plan-h" className={`mt-3 ${h2}`}>Plan your group transfer before booking</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Choosing a Coaster is about more than the seat count. Passenger seating and luggage capacity depend on the
                            available vehicle configuration. Please share your complete group and luggage details so we can confirm a
                            suitable arrangement before booking.
                        </p>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            If your group is larger than one Coaster seats, alternative arrangements may be required — we will tell you
                            what we can offer for your date.
                        </p>
                        <a href="#enquiry" className={`${btnNavy} mt-8`}>Plan Your Group Journey</a>
                    </div>
                    <div className="lg:col-span-7 rounded-lg border-2 border-dashed border-gray-300 p-6 sm:p-8">
                        <h3 className="font-serif text-xl font-bold">Your group checklist</h3>
                        <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                            {PLAN.map(p => (
                                <li key={p} className="flex items-center gap-3 text-gray-800">
                                    <span aria-hidden className="h-5 w-5 shrink-0 rounded border-2 border-brand-navy" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ enquiry */}
            <section id="enquiry" aria-labelledby="enq-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12 items-start`}>
                    <div className="lg:col-span-4 lg:sticky lg:top-28">
                        <p className={`${kicker} text-gray-500`}>Group enquiry</p>
                        <h2 id="enq-h" className={`mt-3 ${h2}`}>Get a Toyota Coaster Group Transfer Quote</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Share your route, travel date, group size and luggage details to receive a suitable quotation.
                        </p>
                        <div className="mt-8 space-y-3 text-sm text-gray-700">
                            <p className="font-semibold text-brand-navy">Before we confirm, we check:</p>
                            <p>Passenger seats and driver seating · luggage space · date and time · route · availability · any special requirements.</p>
                        </div>
                        <p className="mt-6 text-sm text-gray-600">
                            Rather message? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">WhatsApp {PHONE_DISPLAY}</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 rounded-lg bg-white border border-gray-200 shadow-sm p-5 sm:p-8">
                        <CoasterBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ routes (board) */}
            <section aria-labelledby="routes-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={`${kicker} text-gray-500`}>Routes</p>
                    <h2 id="routes-h" className={`mt-3 ${h2}`}>Popular Routes for Toyota Coaster Group Transfers</h2>
                    <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">
                        Common group journeys. Coaster availability is confirmed for each enquiry — it is not guaranteed on every route at every time.
                    </p>
                    <div className="mt-10 overflow-x-auto rounded-lg border border-gray-200">
                        <table className="w-full min-w-[560px] text-left">
                            <caption className="sr-only">Popular Coaster routes</caption>
                            <thead className="bg-brand-navy text-white text-xs uppercase tracking-[0.14em]">
                                <tr>
                                    <th scope="col" className="px-5 py-3 font-semibold">From</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">To</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">Approx. distance</th>
                                    <th scope="col" className="px-5 py-3 font-semibold">Trip type</th>
                                    <th scope="col" className="px-5 py-3"><span className="sr-only">Link</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {ROUTES.map(r => (
                                    <tr key={r.href} className="hover:bg-brand-gold-pale/60">
                                        <td className="px-5 py-4 font-semibold">{r.from}</td>
                                        <td className="px-5 py-4 font-semibold">{r.to}</td>
                                        <td className="px-5 py-4 text-gray-600 tabular-nums">{r.dist}</td>
                                        <td className="px-5 py-4 text-gray-600">{r.note}</td>
                                        <td className="px-5 py-4 text-right">
                                            <Link href={r.href} className="inline-flex items-center gap-1 min-h-[40px] font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                {r.from} to {r.to} <span aria-hidden>→</span>
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ services */}
            <section aria-labelledby="svc-h" className="py-16 lg:py-20 bg-gray-50 border-y border-gray-200">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <h2 id="svc-h" className={h2}>Related transportation services</h2>
                    </div>
                    <ul className="lg:col-span-8 divide-y divide-gray-200 border-y border-gray-200">
                        {SERVICES.map(s => (
                            <li key={s.href}>
                                <Link href={s.href} className="group grid sm:grid-cols-[16rem_1fr_auto] gap-1 sm:gap-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="font-semibold group-hover:underline underline-offset-4">{s.t}</span>
                                    <span className="text-gray-600">{s.d}</span>
                                    <span aria-hidden className="hidden sm:block text-gray-400 group-hover:text-brand-navy">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ similar (capacity bars) */}
            <section aria-labelledby="sim-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <h2 id="sim-h" className={h2}>Smaller vehicles in the fleet</h2>
                    <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">
                        If your group is smaller, one of these may suit you better. Bars show passenger seats compared with the Coaster’s 17.
                    </p>
                    <ul className="mt-10 space-y-4">
                        {SIMILAR.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group grid grid-cols-[5.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 sm:gap-6 items-center rounded-lg border border-gray-200 p-3 sm:p-4 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-gray-100">
                                        <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="(min-width: 640px) 144px, 88px" className="object-cover" />
                                    </span>
                                    <div>
                                        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                            <h3 className="font-serif text-xl font-bold group-hover:underline underline-offset-4">{v.t}</h3>
                                            <span className="text-sm font-semibold text-gray-600">Up to {v.pax} passengers</span>
                                        </div>
                                        <span aria-hidden className="mt-2 block h-2 rounded-full bg-gray-100 overflow-hidden">
                                            <span className="block h-full rounded-full bg-brand-navy" style={{ width: `${(v.pax / 17) * 100}%` }} />
                                        </span>
                                        <span className="mt-2 block text-sm text-gray-600">{v.d}</span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-24 bg-gray-50 border-t border-gray-200">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq-h" className={`mt-3 ${h2}`}>Toyota Coaster questions</h2>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-300 border-y border-gray-300">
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
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Moving a group? Start with one enquiry.</h2>
                        <p className="mt-3 text-brand-navy/80">Route, date, passengers and luggage — we reply with a quotation and availability.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a href="#enquiry" className={btnNavy}>Book This Vehicle</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-md bg-white text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
