import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import StariaBooking from './StariaBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/fleet/hyundai-staria';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello, I would like to enquire about booking a Hyundai Staria with a driver. My pickup location is ___, destination is ___, and I have ___ passengers with ___ bags. Please share the fare and availability.')}`;

const TITLE = 'Hyundai Staria Taxi Saudi Arabia | Private Family Van';
const DESCRIPTION =
    'Book a private Hyundai Staria with a driver in Saudi Arabia for family trips, airport transfers, hotel pickups and comfortable group travel.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const SPECS = [
    { k: 'Vehicle', v: 'Hyundai Staria' },
    { k: 'Category', v: 'Modern family van' },
    { k: 'Passengers', v: 'Up to 7', n: 'Not counting the driver. Seat layout can vary by vehicle.' },
    { k: 'Luggage', v: 'Depends on seats in use', n: 'Confirmed from your passenger count and bag sizes.' },
    { k: 'Transmission', v: 'Confirmed with booking' },
    { k: 'Service', v: 'Private, with driver', n: 'Your family or group only.' },
];

const COMFORT = [
    { t: 'Van-style cabin', d: 'Sliding side doors and a tall, open interior make it easier to get children, grandparents and bags in and out than a sedan or SUV.' },
    { t: 'Everyone in one vehicle', d: 'A family of five to seven can travel together instead of splitting across two cars — one pickup, one driver, one arrival.' },
    { t: 'Big windows, bright interior', d: 'The Staria’s long glasshouse gives the cabin an open, airy feel on a long drive.' },
    { t: 'Air-conditioned', d: 'Air-conditioning is standard on the Staria — important for Saudi summers.' },
    { t: 'Charging', d: 'Charging points vary by vehicle. If you need them, mention it and we confirm.' },
];

const WHO = [
    { t: 'Family travel', d: 'More room than a sedan for parents, children and their bags.' },
    { t: 'Airport transfers', d: 'Family arrivals and departures — tell us how many suitcases you have.' },
    { t: 'Umrah family transfers', d: 'Airport to Makkah hotel, Makkah to Madinah, and back to the airport in one private vehicle.' },
    { t: 'Small group tours', d: 'Friends or relatives touring a city together, with stops agreed in advance.' },
    { t: 'Hotel transfers', d: 'Hotel pickups and drop-offs, including hotel-to-hotel moves.' },
    { t: 'Intercity travel', d: 'Jeddah–Makkah, Makkah–Madinah and similar drives, subject to availability.' },
];

const LADDER = [
    { href: '/fleet/toyota-camry', t: 'Toyota Camry', pax: 'Up to 4', d: 'Sedan for small parties with modest luggage', me: false },
    { href: '', t: 'Hyundai Staria', pax: 'Up to 7', d: 'Family van — more seats and an easier cabin', me: true },
    { href: '/fleet/toyota-hiace', t: 'Toyota Hiace', pax: 'Up to 11', d: 'Group van for larger parties or more luggage', me: false },
];

const SHARE = ['Number of adults', 'Number of children and their ages', 'Large suitcases', 'Cabin bags', 'Unusually large items — strollers, wheelchairs, boxes', 'Any special requirement, such as a child seat'];

const ROUTE_GROUPS = [
    {
        city: 'From Jeddah',
        routes: [
            { href: '/routes/jeddah-airport-to-makkah', t: 'Jeddah Airport to Makkah', d: '~100 km · arrival to your hotel' },
            { href: '/routes/jeddah-to-madinah', t: 'Jeddah to Madinah', d: '~400 km · long drive with stops on request' },
        ],
    },
    {
        city: 'From Makkah',
        routes: [
            { href: '/routes/makkah-to-madinah', t: 'Makkah to Madinah', d: '~435–450 km · hotel to hotel' },
            { href: '/routes/makkah-to-jeddah-airport', t: 'Makkah hotel to Jeddah Airport', d: '~100 km · timed around your flight' },
        ],
    },
    {
        city: 'From Madinah',
        routes: [
            { href: '/routes/madinah-hotel-to-jeddah-airport', t: 'Madinah hotel to Jeddah Airport', d: '~415 km · departure via Jeddah' },
            { href: '/routes/madinah-hotel-to-madinah-airport', t: 'Madinah hotel to Madinah Airport', d: '~20 km · short airport run' },
        ],
    },
];

const SERVICES = [
    { href: '/locations/makkah', t: 'Makkah Taxi Service', d: 'Rides from your Makkah hotel — city, Ziyarat and airport.' },
    { href: '/locations/madinah', t: 'Madinah Taxi Service', d: 'Hotel, airport and visit journeys around Madinah.' },
    { href: '/services/umrah-taxi', t: 'Umrah Taxi Service', d: 'Plan every leg of an Umrah trip in one request.' },
    { href: '/services/family-taxi', t: 'Family Taxi Service', d: 'Private transport planned around families and children.' },
];

const SIMILAR = [
    { href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', type: 'Sedan', when: 'You are one to three travellers with modest luggage.' },
    { href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon', type: 'Premium SUV', when: 'You prefer an SUV-style vehicle for a similar party size.' },
    { href: '/fleet/toyota-hiace', img: '/toyota-hiace-commuter-van.webp', t: 'Toyota Hiace', type: 'Group van', when: 'You have more than 7 people, or a full group with a lot of luggage.' },
];

const FAQS = [
    { q: 'How many people can the Hyundai Staria accommodate?', a: 'Up to 7 passengers, not counting the driver. Seat layouts can differ between vehicles, so tell us your group and we confirm the seating for your date.' },
    { q: 'Is the Hyundai Staria suitable for families with children?', a: 'Yes — the sliding doors and roomy cabin make it easy for families. Mention your children’s ages and whether you need a child seat; child seats depend on availability, so we confirm before the trip.' },
    { q: 'Can we use the Staria for long-distance travel?', a: 'Yes. You can request intercity journeys such as Makkah to Madinah or Jeddah to Madinah. Whether the Staria is the right choice depends on your passengers and luggage, and the trip is subject to availability.' },
    { q: 'Does the Hyundai Staria have charging ports?', a: 'This varies by vehicle, so we don’t promise it. If charging matters for your trip, mention it in your enquiry and we will confirm.' },
    { q: 'How much luggage can the Hyundai Staria carry?', a: 'It depends on how many seats are in use and the size of your bags. With all seats taken, space for large suitcases is limited; with fewer passengers there is more room. Share your bag count and we check the configuration before confirming.' },
    { q: 'Can I book a Hyundai Staria from Jeddah Airport to Makkah?', a: 'Yes. Send your arrival date and time, flight number, passenger count and bags, plus your hotel in Makkah. We reply with availability and a quote.' },
    { q: 'Is the Hyundai Staria available with a driver?', a: 'Always. It is a private vehicle with a driver, booked for your party only — not a self-drive rental and not a shared ride. English-speaking drivers are available on request.' },
    { q: 'Can I book the Staria for Umrah transportation?', a: 'Yes. Families often book the Staria for the airport-to-Makkah transfer, the drive from Makkah to Madinah, and the return to the airport. Send all the legs together and we quote the full plan.' },
    { q: 'How can I get a quotation?', a: 'Fill in the form on this page and send it on WhatsApp, or continue to the booking form. Include pickup, destination, date, passengers and bags. We reply with a quote — nothing is booked until you accept, and card payment is accepted.' },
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
        name: 'Hyundai Staria private family van with driver',
        description: 'Private Hyundai Staria with driver for families and small groups of up to 7 passengers in Saudi Arabia.',
        url: URL,
        serviceType: 'Private family van with driver',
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
const kicker = 'text-xs font-bold uppercase tracking-[0.22em] text-gray-500';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-tight text-brand-navy';
const pillDark = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-brand-navy text-white font-semibold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const pillLine = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-full border border-brand-navy/30 text-brand-navy font-semibold hover:border-brand-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function HyundaiStariaPage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero (wide) */}
            <section className="bg-gradient-to-b from-brand-gold-pale/60 to-white">
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/fleet" className="hover:text-brand-navy">Fleet</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Hyundai Staria</li>
                        </ol>
                    </nav>
                    <div className="pt-10 lg:pt-14 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
                        <div>
                            <p className={kicker}>Private family transportation</p>
                            <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.05] md:text-6xl font-bold">
                                Hyundai Staria Taxi in Saudi Arabia
                            </h1>
                        </div>
                        <div>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Travel together in a private Hyundai Staria with a driver. Its spacious van-style layout makes it a
                                practical option for family journeys, airport transfers, hotel pickups and small-group transportation
                                across Saudi Arabia.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <a href="#quote" className={pillDark}>Check Fare</a>
                                <a href="#details" className={pillLine}>Explore Vehicle Details</a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`${wrap} mt-10 lg:mt-12 pb-10`}>
                    <figure>
                        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden rounded-[1.75rem]">
                            <Image
                                src="/hyundai-staria-family-taxi.webp"
                                alt="White Hyundai Staria van, side view, parked on a cobbled street outside glass office buildings"
                                fill
                                priority
                                sizes="(min-width: 1280px) 1216px, 100vw"
                                className="object-cover object-[50%_62%]"
                            />
                            <ul className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 flex flex-wrap gap-2">
                                {['Up to 7 passengers', 'Sliding doors', 'Private, with driver'].map(c => (
                                    <li key={c} className="rounded-full bg-white/95 px-4 py-2 text-sm font-semibold shadow-sm">{c}</li>
                                ))}
                            </ul>
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-500">Illustrative image. The vehicle assigned may differ in colour, trim and seat layout.</figcaption>
                    </figure>
                </div>
            </section>

            {/* ------------------------------------------------ specs */}
            <section id="details" aria-labelledby="details-h" className="py-16 lg:py-20 scroll-mt-24">
                <div className={wrap}>
                    <div className="rounded-[1.75rem] bg-gray-50 p-6 sm:p-10 lg:p-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
                        <div>
                            <p className={kicker}>Vehicle details</p>
                            <h2 id="details-h" className={`mt-3 ${h2}`}>The Staria at a glance</h2>
                            <p className="mt-4 text-gray-600 leading-relaxed">
                                What we can say for every Staria we send. Year, colour, trim and extras vary and are confirmed on request.
                            </p>
                        </div>
                        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {SPECS.map(s => (
                                <div key={s.k} className="rounded-2xl bg-white p-5">
                                    <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{s.k}</dt>
                                    <dd className="mt-2">
                                        <span className="block font-serif text-xl font-bold leading-snug">{s.v}</span>
                                        {s.n && <span className="block mt-1.5 text-sm text-gray-600 leading-relaxed">{s.n}</span>}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ comfort (image + text) */}
            <section aria-labelledby="comfort-h" className="pb-16 lg:pb-20">
                <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center`}>
                    <div className="relative aspect-square sm:aspect-[4/3] lg:aspect-square overflow-hidden rounded-[1.75rem] bg-gray-100">
                        <Image
                            src="/hyundai-staria-context.png"
                            alt="Silver Hyundai Staria driving along a coastal highway at sunset"
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <p className={kicker}>Family comfort</p>
                        <h2 id="comfort-h" className={`mt-3 ${h2}`}>Why families pick the Staria</h2>
                        <dl className="mt-8 space-y-6">
                            {COMFORT.map(c => (
                                <div key={c.t} className="grid grid-cols-[auto_1fr] gap-4">
                                    <span aria-hidden className="mt-1.5 h-3 w-3 rounded-full bg-brand-gold" />
                                    <div>
                                        <dt className="font-semibold text-lg">{c.t}</dt>
                                        <dd className="mt-1 text-gray-600 leading-relaxed">{c.d}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ who */}
            <section aria-labelledby="who-h" className="py-16 lg:py-20 bg-brand-gold-pale/50">
                <div className={wrap}>
                    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
                        <div>
                            <p className={kicker}>Travel scenarios</p>
                            <h2 id="who-h" className={`mt-3 ${h2}`}>Who should choose the Hyundai Staria?</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            The Staria sits between a sedan and a full group van. If your party is larger or you have a lot of luggage,
                            the <Link href="/fleet/toyota-hiace" className="font-semibold underline underline-offset-2">Toyota Hiace</Link> may suit you better.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {WHO.map(w => (
                            <li key={w.t} className="rounded-2xl bg-white p-6">
                                <h3 className="font-serif text-xl font-bold">{w.t}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{w.d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ fit */}
            <section aria-labelledby="fit-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="max-w-3xl">
                        <p className={kicker}>Passengers &amp; luggage</p>
                        <h2 id="fit-h" className={`mt-3 ${h2}`}>Will the Hyundai Staria fit your group?</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Picking a vehicle is about more than counting heads. Seven people fit in the seats — but seven people
                            each with a large suitcase is a different question, because every seat in use takes away luggage space.
                        </p>
                    </div>

                    {/* size ladder */}
                    <ol className="mt-10 grid gap-3 md:grid-cols-3" aria-label="Vehicle size comparison">
                        {LADDER.map(l => {
                            const inner = (
                                <>
                                    <span className={`text-xs font-bold uppercase tracking-wider ${l.me ? 'text-brand-navy' : 'text-gray-500'}`}>{l.me ? 'This vehicle' : l.pax === 'Up to 4' ? 'Smaller' : 'Larger'}</span>
                                    <span className="mt-2 block font-serif text-2xl font-bold">{l.t}</span>
                                    <span className="mt-1 block text-lg font-semibold">{l.pax} passengers</span>
                                    <span className="mt-2 block text-sm text-gray-600">{l.d}</span>
                                </>
                            );
                            return (
                                <li key={l.t}>
                                    {l.me ? (
                                        <div aria-current="true" className="h-full rounded-2xl border-2 border-brand-navy bg-brand-gold-pale p-6 md:scale-[1.03]">{inner}</div>
                                    ) : (
                                        <Link href={l.href} className="block h-full rounded-2xl border border-gray-200 p-6 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{inner}</Link>
                                    )}
                                </li>
                            );
                        })}
                    </ol>

                    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
                        <div>
                            <h3 className="font-serif text-2xl font-bold">Tell us before you book</h3>
                            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                                {SHARE.map(s => (
                                    <li key={s} className="flex gap-2 text-gray-700"><span aria-hidden className="text-brand-navy font-bold">·</span>{s}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-2xl bg-brand-navy text-white p-6 sm:p-8">
                            <p className="text-lg leading-relaxed">
                                Please share your passenger count and luggage details before booking so we can check whether the
                                available vehicle configuration is suitable.
                            </p>
                            <a href="#quote" className="mt-6 inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Add my group details
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ quote */}
            <section id="quote" aria-labelledby="quote-h" className="py-16 lg:py-24 bg-gray-50 scroll-mt-24">
                <div className={`${wrap} max-w-4xl`}>
                    <div className="text-center">
                        <p className={kicker}>Fare enquiry</p>
                        <h2 id="quote-h" className={`mt-3 ${h2}`}>Get Your Hyundai Staria Transfer Quote</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed max-w-2xl mx-auto">
                            Share your journey details to receive a suitable quotation. The Staria is already selected — we check seats,
                            luggage space and availability before confirming anything.
                        </p>
                    </div>
                    <div className="mt-10 rounded-[1.75rem] bg-white border border-gray-200 shadow-sm p-5 sm:p-8">
                        <StariaBooking />
                    </div>
                    <p className="mt-4 text-center text-sm text-gray-600">
                        Or message us directly: <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">WhatsApp {PHONE_DISPLAY}</a>
                    </p>
                </div>
            </section>

            {/* ------------------------------------------------ routes (directory) */}
            <section aria-labelledby="routes-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
                        <div>
                            <p className={kicker}>Route directory</p>
                            <h2 id="routes-h" className={`mt-3 ${h2}`}>Popular Routes for Hyundai Staria Transfers</h2>
                        </div>
                        <p className="text-gray-600 leading-relaxed">
                            Whether the Staria suits a route depends on your passengers and luggage. Availability is confirmed for each booking.
                        </p>
                    </div>
                    <div className="mt-10 grid gap-8 md:grid-cols-3">
                        {ROUTE_GROUPS.map(g => (
                            <div key={g.city}>
                                <h3 className="font-serif text-xl font-bold pb-3 border-b-2 border-brand-gold">{g.city}</h3>
                                <ul className="mt-2 divide-y divide-gray-200">
                                    {g.routes.map(r => (
                                        <li key={r.href}>
                                            <Link href={r.href} className="group block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                <span className="font-semibold group-hover:underline underline-offset-4">{r.t}</span>
                                                <span className="block mt-0.5 text-sm text-gray-500">{r.d}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-xs text-gray-500">Distances are approximate.</p>
                </div>
            </section>

            {/* ------------------------------------------------ services */}
            <section aria-labelledby="svc-h" className="pb-16 lg:pb-20">
                <div className={wrap}>
                    <div className="rounded-[1.75rem] border border-gray-200 p-6 sm:p-10">
                        <h2 id="svc-h" className="font-serif text-2xl md:text-3xl font-bold">Related services</h2>
                        <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
                            {SERVICES.map(s => (
                                <li key={s.href}>
                                    <Link href={s.href} className="group inline-flex items-center gap-2 font-semibold text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        {s.t} <span aria-hidden className="motion-safe:transition-transform group-hover:translate-x-1">→</span>
                                    </Link>
                                    <p className="mt-1 text-gray-600">{s.d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ similar (comparison table) */}
            <section aria-labelledby="sim-h" className="py-16 lg:py-20 bg-gray-50">
                <div className={wrap}>
                    <h2 id="sim-h" className={h2}>When another vehicle is the better choice</h2>
                    <div className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        <table className="w-full text-left">
                            <caption className="sr-only">Alternatives to the Hyundai Staria</caption>
                            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                                <tr>
                                    <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Vehicle</th>
                                    <th scope="col" className="hidden sm:table-cell px-6 py-3 font-semibold">Type</th>
                                    <th scope="col" className="px-4 sm:px-6 py-3 font-semibold">Choose it instead when…</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {SIMILAR.map(v => (
                                    <tr key={v.href} className="align-middle">
                                        <th scope="row" className="px-4 sm:px-6 py-4 font-normal">
                                            <Link href={v.href} className="group flex items-center gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                <span className="relative block w-20 sm:w-28 aspect-[4/3] shrink-0 overflow-hidden rounded-lg bg-gray-100">
                                                    <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="112px" className="object-cover" />
                                                </span>
                                                <span className="font-serif text-lg font-bold group-hover:underline underline-offset-4">{v.t}</span>
                                            </Link>
                                        </th>
                                        <td className="hidden sm:table-cell px-6 py-4 text-gray-600">{v.type}</td>
                                        <td className="px-4 sm:px-6 py-4 text-gray-700">{v.when}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-20">
                <div className={`${wrap} max-w-3xl`}>
                    <h2 id="faq-h" className={`${h2} text-center`}>Hyundai Staria FAQs</h2>
                    <div className="mt-10 space-y-3">
                        {FAQS.map(f => (
                            <details key={f.q} className="group rounded-2xl bg-gray-50 px-5 sm:px-6 open:bg-brand-gold-pale/50">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden className="grid place-items-center h-8 w-8 shrink-0 rounded-full bg-white text-lg motion-safe:transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ final cta */}
            <section className="pb-16 lg:pb-20">
                <div className={wrap}>
                    <div className="rounded-[1.75rem] bg-brand-navy text-white px-6 py-12 sm:px-12 text-center">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold">Travelling as a family? Keep everyone together.</h2>
                        <p className="mt-3 text-white/75">Send your route, date, passengers and bags. We reply with a quote and availability.</p>
                        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                            <a href="#quote" className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Check Fare</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-full bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
