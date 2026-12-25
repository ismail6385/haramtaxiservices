import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CamryBooking from './CamryBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/fleet/toyota-camry';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello, I would like to book a Toyota Camry private transfer. Please share the fare and availability.')}`;

const TITLE = 'Toyota Camry Taxi Saudi Arabia | Private Sedan';
const DESCRIPTION =
    'Book a private Toyota Camry with a driver in Saudi Arabia. Ideal for airport transfers, hotel pickups, business travel and comfortable sedan journeys.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const SPECS: [string, string, string?][] = [
    ['Vehicle', 'Toyota Camry'],
    ['Category', 'Private sedan'],
    ['Passengers', 'Up to 4', 'Passenger seats, not counting the driver. Three in the back is a squeeze on long drives.'],
    ['Luggage', 'Boot space for typical travel bags', 'Around two large suitcases plus small bags, depending on size. Tell us what you carry.'],
    ['Transmission', 'Confirmed with booking'],
    ['Service', 'Private transfer with driver', 'Your party only — no shared seats.'],
];

const COMFORT = [
    { t: 'Comfortable seating', d: 'A quiet, settled sedan ride for airport runs, hotel pickups and everyday journeys.' },
    { t: 'Air-conditioned', d: 'Climate control matters in Saudi heat. Air-conditioning is standard on the Toyota Camry.' },
    { t: 'Practical boot', d: 'A sedan boot suits typical luggage. The number and size of bags decide what fits.' },
    { t: 'Private, not shared', d: 'Your own vehicle and driver from pickup to drop-off — no other passengers.' },
];

const WHO = [
    { t: 'Business travel', d: 'Meetings, office visits and hotel transfers where you want a tidy, professional car without paying for an SUV.' },
    { t: 'Airport transfers', d: 'Individuals and small parties travelling between airports, hotels and city addresses.' },
    { t: 'Solo and couple travel', d: 'One or two travellers who simply don’t need a large SUV or van.' },
    { t: 'Hotel pickups', d: 'Hotel to airport, hotel to hotel, or hotel to anywhere in the city.' },
    { t: 'City transportation', d: 'Private point-to-point journeys within the city, subject to service coverage.' },
    { t: 'Intercity travel', d: 'Longer drives — such as Makkah to Madinah — when the passenger count and luggage suit a sedan.' },
];

const BIGGER = [
    'More than 4 passengers',
    'Three or more large suitcases',
    'A family with children, a stroller and luggage',
    'Four adults on a long intercity drive who want more room',
];

const ROUTES = [
    { href: '/routes/jeddah-airport-to-makkah', name: 'Jeddah Airport to Makkah', note: 'Arrival transfer to your Makkah hotel', dist: '~100 km' },
    { href: '/routes/jeddah-to-madinah', name: 'Jeddah to Madinah', note: 'Long drive north, stops on request', dist: '~400 km' },
    { href: '/routes/makkah-to-madinah', name: 'Makkah to Madinah', note: 'Hotel to hotel between the two cities', dist: '~435–450 km' },
    { href: '/routes/makkah-to-jeddah-airport', name: 'Makkah hotel to Jeddah Airport', note: 'Departure timed around your flight', dist: '~100 km' },
    { href: '/routes/madinah-hotel-to-jeddah-airport', name: 'Madinah hotel to Jeddah Airport', note: 'Long departure drive to JED', dist: '~415 km' },
    { href: '/routes/madinah-hotel-to-madinah-airport', name: 'Madinah hotel to Madinah Airport', note: 'Short hop to MED', dist: '~20 km' },
];

const SERVICES = [
    { href: '/locations/makkah', t: 'Makkah Taxi Service', when: 'Staying in Makkah and need hotel, city or airport rides.' },
    { href: '/services/jeddah-airport-transfer', t: 'Jeddah Airport Transfer', when: 'Landing at or flying out of King Abdulaziz Airport.' },
    { href: '/services/umrah-taxi', t: 'Umrah Taxi Service', when: 'Planning the Jeddah, Makkah and Madinah legs of an Umrah trip.' },
    { href: '/services/chauffeur-service', t: 'Private Chauffeur Service', when: 'Want a car and driver for a planned schedule.' },
];

const SIMILAR = [
    { href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon', d: 'A 7-seat SUV for travellers who need more space and a larger vehicle.' },
    { href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp', t: 'Hyundai Staria', d: 'A practical family van with extra seating and room for luggage.' },
    { href: '/fleet/toyota-hiace', img: '/toyota-hiace-commuter-van.webp', t: 'Toyota Hiace', d: 'Group transport for larger parties travelling together.' },
];

const FAQS = [
    { q: 'Is the Toyota Camry suitable for airport transfers?', a: 'Yes, for individuals and small parties. It works best when luggage is moderate — for example, around two large suitcases and some cabin bags. If you are carrying more, tell us your bag count and we will confirm whether a Camry fits or suggest a larger vehicle.' },
    { q: 'How many passengers can the Toyota Camry accommodate?', a: 'Up to 4 passengers, not counting the driver. With four adults, boot space is shared by everyone’s bags, so the more luggage you have, the more sense a larger vehicle makes. Three adults in the back is fine for short trips but tight on long drives.' },
    { q: 'Is fuel included in the price?', a: 'What is included depends on your confirmed quotation. Check it for fuel, tolls, parking and waiting time, and ask us if anything is not listed.' },
    { q: 'Can I book the Toyota Camry for city trips?', a: 'Yes. Send your pickup point and destination through the form or on WhatsApp and we reply with a fare, subject to service coverage in that city.' },
    { q: 'Can I book a Toyota Camry for intercity travel?', a: 'Yes, longer journeys can be requested — Makkah to Madinah is a common one. Whether a Camry is the right choice depends on how many people are travelling and how much luggage you have.' },
    { q: 'Is the Toyota Camry a private taxi or a shared ride?', a: 'Private. The car and driver are booked for you and your party only. We do not add other passengers.' },
    { q: 'Can I request a child seat?', a: 'Mention the child’s age and that you need a child seat when you enquire. Child seats depend on availability, so we confirm before the trip.' },
    { q: 'How can I receive a fare quotation?', a: 'Fill in the quote form on this page and send it on WhatsApp, or use the booking form if you prefer. Include pickup, destination, date, passengers and bags. We reply with a journey-specific fare and availability. Nothing is booked until you accept, and card payment is accepted.' },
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
        name: 'Toyota Camry private sedan with driver',
        description: 'Private Toyota Camry with driver for up to 4 passengers in Saudi Arabia.',
        url: URL,
        serviceType: 'Private sedan transfer with driver',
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

const wrap = 'max-w-6xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-semibold uppercase tracking-[0.22em] text-gray-500';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-tight text-brand-navy';
const btnPrimary = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-navy text-white font-semibold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnText = 'inline-flex items-center gap-2 min-h-[52px] px-1 font-semibold text-brand-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function ToyotaCamryPage() {
    return (
        <div className="bg-[#FAFAF8] text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section className="overflow-hidden">
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/fleet" className="hover:text-brand-navy">Fleet</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Toyota Camry</li>
                        </ol>
                    </nav>
                </div>
                <div className={`${wrap} pt-10 pb-12 lg:pt-14 lg:pb-16 grid gap-10 lg:grid-cols-2 lg:items-center`}>
                    <div>
                        <p className={kicker}>Private sedan transportation</p>
                        <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] md:text-6xl font-bold">
                            Toyota Camry Taxi in Saudi Arabia
                        </h1>
                        <p className="mt-6 max-w-xl text-lg text-gray-700 leading-relaxed">
                            Travel comfortably in a private Toyota Camry with a driver. A practical choice for airport transfers,
                            hotel pickups, business journeys and everyday transportation across Saudi Arabia.
                        </p>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                            <a href="#quote" className={btnPrimary}>Check Fare</a>
                            <a href="#details" className={btnText}>Explore Vehicle Details <span aria-hidden>↓</span></a>
                        </div>
                        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
                            <li><strong className="text-brand-navy">Up to 4</strong> passengers</li>
                            <li><strong className="text-brand-navy">Private</strong> car &amp; driver</li>
                            <li><strong className="text-brand-navy">Card</strong> payment accepted</li>
                        </ul>
                    </div>
                    <figure className="relative lg:-mr-24 xl:-mr-40">
                        <div className="relative aspect-[4/3] lg:aspect-[5/4] w-full overflow-hidden rounded-l-lg rounded-r-lg lg:rounded-r-none">
                            <Image
                                src="/toyota-camry-taxi-sedan.webp"
                                alt="Silver Toyota Camry sedan parked on a quiet street beside a modern office building"
                                fill
                                priority
                                sizes="(min-width: 1024px) 55vw, 100vw"
                                className="object-cover object-[50%_70%]"
                            />
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-500">Illustrative image. The car assigned may differ in colour, trim and year.</figcaption>
                    </figure>
                </div>
            </section>

            {/* ------------------------------------------------ specs */}
            <section id="details" aria-labelledby="details-h" className="bg-white border-y border-gray-200 scroll-mt-24">
                <div className={`${wrap} py-16 lg:py-20 grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
                    <div>
                        <p className={kicker}>Vehicle details</p>
                        <h2 id="details-h" className={`mt-3 ${h2}`}>A sensible sedan, described honestly</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            We list what holds true for the Camry we send. Model year, colour and trim vary — if something
                            specific matters to you, ask and we’ll tell you what we can confirm.
                        </p>
                        <a href="#quote" className={`${btnPrimary} mt-8`}>Request a Quote</a>
                    </div>
                    <dl className="divide-y divide-gray-200">
                        {SPECS.map(([k, v, n]) => (
                            <div key={k} className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[10rem_1fr] gap-4 py-4 first:pt-0">
                                <dt className="text-sm text-gray-500 pt-0.5">{k}</dt>
                                <dd>
                                    <span className="font-serif text-lg font-bold">{v}</span>
                                    {n && <span className="block mt-1 text-sm text-gray-600 leading-relaxed">{n}</span>}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ------------------------------------------------ comfort */}
            <section aria-labelledby="comfort-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <h2 id="comfort-h" className={`${h2} max-w-2xl`}>What a Camry gives you</h2>
                    <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {COMFORT.map(c => (
                            <div key={c.t}>
                                <span aria-hidden className="block h-0.5 w-10 bg-brand-gold" />
                                <h3 className="mt-4 font-serif text-xl font-bold">{c.t}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{c.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ who */}
            <section aria-labelledby="who-h" className="pb-16 lg:pb-20">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[1.5fr_1fr]`}>
                    <div>
                        <p className={kicker}>Who it suits</p>
                        <h2 id="who-h" className={`mt-3 ${h2}`}>Who should choose the Toyota Camry?</h2>
                        <dl className="mt-8 grid gap-x-10 sm:grid-cols-2">
                            {WHO.map(w => (
                                <div key={w.t} className="border-t border-gray-300 py-5">
                                    <dt><h3 className="font-semibold text-lg">{w.t}</h3></dt>
                                    <dd className="mt-1 text-gray-600 leading-relaxed">{w.d}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <aside aria-labelledby="bigger-h" className="self-start rounded-lg bg-brand-gold-pale p-6 sm:p-8 lg:mt-16">
                        <h3 id="bigger-h" className="font-serif text-2xl font-bold">When a larger vehicle is better</h3>
                        <p className="mt-2 text-gray-700">Choose something bigger if you have:</p>
                        <ul className="mt-4 space-y-2.5">
                            {BIGGER.map(b => (
                                <li key={b} className="flex gap-3 text-gray-800"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy" />{b}</li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-gray-700">
                            Compare the <Link href="/fleet/hyundai-staria" className="font-semibold underline underline-offset-2">Hyundai Staria</Link>,{' '}
                            <Link href="/fleet/gmc-yukon" className="font-semibold underline underline-offset-2">GMC Yukon</Link> or{' '}
                            <Link href="/fleet/toyota-hiace" className="font-semibold underline underline-offset-2">Toyota Hiace</Link>.
                        </p>
                    </aside>
                </div>
            </section>

            {/* ------------------------------------------------ quote form */}
            <section id="quote" aria-labelledby="quote-h" className="bg-white border-y border-gray-200 scroll-mt-24">
                <div className={`${wrap} py-16 lg:py-20 grid gap-10 lg:grid-cols-[1fr_1.35fr] items-start`}>
                    <div>
                        <p className={kicker}>Fare enquiry</p>
                        <h2 id="quote-h" className={`mt-3 ${h2}`}>Get a Private Toyota Camry Quote</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Share your pickup point, destination, date and passenger details to receive a journey-specific fare.
                        </p>
                        <h3 className="mt-8 font-semibold">For an accurate quote, include</h3>
                        <ul className="mt-3 space-y-2 text-gray-700">
                            {['Exact pickup — hotel name, terminal or address', 'Destination and date', 'Number of passengers', 'Large and small bags', 'Flight number for airport pickups', 'Any return journey or extra stop'].map(x => (
                                <li key={x} className="flex gap-3"><span aria-hidden className="text-brand-gold font-bold">✓</span>{x}</li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-gray-600">
                            Prefer to message directly? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">WhatsApp {PHONE_DISPLAY}</a>
                        </p>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-[#FAFAF8] p-5 sm:p-7">
                        <CamryBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ routes */}
            <section aria-labelledby="routes-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={kicker}>Routes</p>
                        <h2 id="routes-h" className={`mt-3 ${h2}`}>Popular Routes for Toyota Camry Transfers</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Whether a Camry suits a route depends on your passengers, luggage and plans for the journey. Availability is confirmed per booking.
                        </p>
                    </div>
                    <ol className="mt-10 border-t border-gray-300">
                        {ROUTES.map((r, i) => (
                            <li key={r.href} className="border-b border-gray-300">
                                <Link href={r.href} className="group grid grid-cols-[2rem_1fr_auto] sm:grid-cols-[3rem_1fr_1fr_auto] items-center gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="font-serif text-sm text-gray-400 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="font-serif text-lg md:text-xl font-bold group-hover:underline underline-offset-4">{r.name}</span>
                                    <span className="hidden sm:block text-sm text-gray-600">{r.note}</span>
                                    <span className="text-sm text-gray-500 tabular-nums whitespace-nowrap">{r.dist}</span>
                                </Link>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-3 text-xs text-gray-500">Distances are approximate.</p>
                    <a href="#quote" className={`${btnPrimary} mt-8`}>Book Toyota Camry</a>
                </div>
            </section>

            {/* ------------------------------------------------ services */}
            <section aria-labelledby="svc-h" className="bg-white border-y border-gray-200">
                <div className={`${wrap} py-16 lg:py-20`}>
                    <h2 id="svc-h" className={h2}>Related services</h2>
                    <div className="mt-8 grid gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden md:grid-cols-2">
                        {SERVICES.map(s => (
                            <Link key={s.href} href={s.href} className="group bg-white p-6 hover:bg-[#FAFAF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                <span className="block text-sm text-gray-500">{s.when}</span>
                                <span className="mt-2 flex items-center gap-2 font-serif text-xl font-bold">
                                    {s.t} <span aria-hidden className="motion-safe:transition-transform group-hover:translate-x-1">→</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ similar */}
            <section aria-labelledby="sim-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <h2 id="sim-h" className={h2}>Need more room than a sedan?</h2>
                    <ul className="mt-8 space-y-4">
                        {SIMILAR.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group grid grid-cols-[7rem_1fr] sm:grid-cols-[12rem_1fr_auto] items-center gap-5 rounded-lg border border-gray-200 bg-white p-3 pr-5 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-gray-100">
                                        <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="(min-width: 640px) 192px, 112px" className="object-cover" />
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-xl font-bold group-hover:underline underline-offset-4">{v.t}</h3>
                                        <p className="mt-1 text-sm text-gray-600 leading-relaxed">{v.d}</p>
                                    </div>
                                    <span aria-hidden className="hidden sm:block text-gray-400 group-hover:text-brand-navy">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="bg-white border-t border-gray-200">
                <div className={`${wrap} py-16 lg:py-20 max-w-3xl`}>
                    <h2 id="faq-h" className={h2}>Toyota Camry FAQs</h2>
                    <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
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
            <section className="border-t-4 border-brand-gold bg-[#FAFAF8]">
                <div className={`${wrap} py-14 lg:py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6`}>
                    <div>
                        <h2 className="font-serif text-3xl font-bold">Book the Toyota Camry</h2>
                        <p className="mt-2 text-gray-600">Send your journey details and we reply with a fare and availability.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href="#quote" className={btnPrimary}>Book This Vehicle</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
