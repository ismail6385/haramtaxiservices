import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HiaceGallery, { type GalleryImage } from './HiaceGallery';
import FitCheck from './FitCheck';
import HiaceBooking from './HiaceBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/fleet/toyota-hiace';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello Haram Taxi Service, I would like to check availability for a Toyota Hiace with driver.')}`;

const TITLE = 'Toyota Hiace Taxi Saudi Arabia | Private Group Van';
const DESCRIPTION =
    'Book a Toyota Hiace with a private driver in Saudi Arabia. Ideal for group tours, airport transfers, Umrah journeys and family travel. Check availability.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const GALLERY: GalleryImage[] = [
    {
        src: '/toyota-hiace-commuter-van.webp',
        alt: 'Toyota Hiace van, front three-quarter view',
        caption: 'Illustrative image. The vehicle assigned may differ in colour, trim and generation.',
    },
    {
        src: '/toyota-hiace-group-transport-saudi.webp',
        alt: 'Driver loading suitcases into the back of a white Toyota Hiace at an airport kerb',
        caption: 'Illustrative image of an airport pickup with luggage loaded at the rear.',
    },
];

const SPECS: { k: string; v: string; note?: string }[] = [
    { k: 'Vehicle', v: 'Toyota Hiace' },
    { k: 'Category', v: 'Group van' },
    { k: 'Passengers', v: 'Up to 11', note: 'Children included — every passenger needs a seat' },
    { k: 'Luggage', v: 'Depends on group size', note: 'Fewer passengers leaves more room. Share bag count and sizes before booking' },
    { k: 'Transmission', v: 'Confirmed with booking', note: 'Ask if it matters for your trip' },
    { k: 'Service', v: 'Private vehicle with driver', note: 'Booked for your group only — not shared, not self-drive' },
    { k: 'Availability', v: 'Subject to confirmation', note: 'We confirm the vehicle when we reply' },
];

const USES = [
    { key: 'tours', n: '01', t: 'Group Tours', d: 'City sightseeing or a day out for a group that wants to stay together in one vehicle, with stops agreed in advance.' },
    { key: 'family', n: '02', t: 'Family Trips', d: 'Large or multi-generation families who would otherwise split across two cars — grandparents, parents and children together.' },
    { key: 'umrah', n: '03', t: 'Umrah Journeys', d: 'Jeddah Airport to Makkah, Makkah to Madinah and back. Share your hotels and timings and we plan the legs.' },
    { key: 'airport', n: '04', t: 'Airport Transfers', d: 'Group arrivals and departures with luggage. Send your flight number and the number of bags with your request.' },
    { key: 'corporate', n: '05', t: 'Corporate Travel', d: 'Teams moving between hotel, office, site or event. Tell us the schedule and any billing details you need on the quote.' },
    { key: 'intercity', n: '06', t: 'Intercity Journeys', d: 'Longer drives between cities for one group, with rest and prayer stops planned as part of the journey.' },
];

const SERVICES = [
    { href: '/services/umrah-taxi', t: 'Umrah Taxi', d: 'Airport, Makkah and Madinah transfers' },
    { href: '/services/group-transport', t: 'Group Transport', d: 'Vans and minibuses for groups' },
    { href: '/services/family-taxi', t: 'Family Taxi', d: 'Space for families and children' },
    { href: '/services/jeddah-airport-transfer', t: 'Jeddah Airport Transfer', d: 'Pickups and drop-offs at JED' },
    { href: '/services/madinah-airport-transfer', t: 'Madinah Airport Transfer', d: 'Pickups and drop-offs at MED' },
    { href: '/services/intercity-taxi', t: 'Intercity Taxi', d: 'Long-distance private transfers' },
    { href: '/services/business-travel', t: 'Business Travel', d: 'Teams, meetings and events' },
    { href: '/services/ziyarat-tours', t: 'Ziyarat Tours', d: 'Visits around Makkah and Madinah' },
];

const ROUTES = [
    { href: '/routes/jeddah-airport-to-makkah', from: 'Jeddah Airport', to: 'Makkah' },
    { href: '/routes/makkah-to-madinah', from: 'Makkah', to: 'Madinah' },
    { href: '/routes/madinah-to-makkah', from: 'Madinah', to: 'Makkah' },
    { href: '/routes/makkah-to-jeddah-airport', from: 'Makkah', to: 'Jeddah Airport' },
    { href: '/routes/madinah-hotel-to-jeddah-airport', from: 'Madinah hotel', to: 'Jeddah Airport' },
    { href: '/routes/haradh-to-dammam', from: 'Haradh', to: 'Dammam' },
];

const SIMILAR = [
    { href: '/fleet/toyota-coaster', img: '/toyota-coaster-minibus.webp', t: 'Toyota Coaster', pax: 'Up to 17 passengers', d: 'For groups larger than 11, or 11 with heavy luggage.' },
    { href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp', t: 'Hyundai Staria', pax: 'Up to 7 passengers', d: 'For a family or small group that doesn’t need a full van.' },
    { href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon XL', pax: 'Up to 7 passengers', d: 'A large SUV for smaller groups who want an SUV ride.' },
    { href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', pax: 'Up to 4 passengers', d: 'For couples and small parties with light luggage.' },
];

const FAQS = [
    { q: 'How many passengers can the Toyota Hiace take?', a: 'Up to 11 passengers. Children count as passengers and each needs their own seat, so a group of 9 adults and 2 children fills the van.' },
    { q: 'How much luggage fits in the Hiace?', a: 'It depends on how many seats are filled and the size of the bags. With fewer passengers there is more room behind the seats; with all 11 seats in use, space for large suitcases is reduced. Tell us your bag count and sizes and we confirm before you book.' },
    { q: 'Is the Hiace private or shared?', a: 'Private. The van and driver are booked for your group only. We do not add other passengers to your trip.' },
    { q: 'Does the Hiace come with a driver?', a: 'Yes. This is a private vehicle with a driver, not a self-drive rental. English-speaking drivers are available — mention it in your request.' },
    { q: 'Can I book a Hiace for Umrah between Jeddah, Makkah and Madinah?', a: 'Yes. Groups often book the Hiace for Jeddah Airport to Makkah, Makkah to Madinah and the return to the airport. Send all the legs with dates and hotel names and we quote the full plan.' },
    { q: 'Can the Hiace pick us up from the airport?', a: 'Yes. Share your flight number, arrival time and the number of bags. We confirm the pickup point and how the driver will contact you when we reply.' },
    { q: 'What if our group is larger than 11 people?', a: 'One Hiace will not be enough. We can quote a Toyota Coaster, which seats up to 17, or two vehicles travelling together.' },
    { q: 'Can we add stops during the journey?', a: 'Yes, on request. Add stops such as a second hotel, a Miqat, a meal or a rest break to your request so they are included in the quote.' },
    { q: 'Are child seats available?', a: 'Child seats can be requested and are subject to availability. Tick the option in the form and we confirm before the trip.' },
    { q: 'Can you carry a wheelchair?', a: 'Tell us if a passenger uses a wheelchair. A folding wheelchair can be carried as luggage when space allows — we confirm this before booking. Please ask if you need step-free access.' },
    { q: 'Which Hiace model will we get?', a: 'The exact model, colour and features depend on availability on your date, and the images on this page are illustrative. If something specific matters to you, ask in your request and we will tell you what we can confirm.' },
    { q: 'How much does a Hiace cost and how do I pay?', a: 'Hiace fares are quoted per trip based on the route, date, waiting time and stops. Send your details for a quote — nothing is booked until you accept it. Card payment is accepted.' },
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
        name: 'Toyota Hiace private group van with driver',
        description: 'Private Toyota Hiace with driver for groups of up to 11 passengers in Saudi Arabia.',
        url: URL,
        serviceType: 'Private group van with driver',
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
const eyebrow = 'text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500';
const h2 = 'font-serif text-3xl md:text-4xl font-bold leading-tight text-brand-navy';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-6 rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnLine = 'inline-flex items-center justify-center min-h-[52px] px-6 rounded-md border border-brand-navy text-brand-navy font-semibold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function ToyotaHiacePage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section className="border-b border-gray-200 bg-gray-50">
                <div className={`${wrap} pt-6 pb-12 lg:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/fleet" className="hover:text-brand-navy">Fleet</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Toyota Hiace</li>
                        </ol>
                    </nav>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] items-start">
                        <HiaceGallery images={GALLERY} />

                        <div>
                            <p className={eyebrow}>Fleet · Group van</p>
                            <h1 className="mt-3 font-serif text-4xl md:text-5xl font-bold leading-[1.08]">
                                Toyota Hiace Private Taxi in Saudi Arabia
                            </h1>
                            <p className="mt-5 text-lg text-gray-700 leading-relaxed">
                                One van, one driver, your whole group. Book a Toyota Hiace for up to 11 passengers — for airport
                                arrivals, Umrah journeys, family trips, group tours and travel between cities.
                            </p>

                            <dl className="mt-7 grid grid-cols-3 divide-x divide-gray-300 border-y border-gray-300">
                                <div className="py-4 pr-3">
                                    <dt className={eyebrow}>Seats</dt>
                                    <dd className="mt-1 font-serif text-2xl font-bold">Up to 11</dd>
                                </div>
                                <div className="py-4 px-3">
                                    <dt className={eyebrow}>Type</dt>
                                    <dd className="mt-1 font-serif text-2xl font-bold">Private</dd>
                                </div>
                                <div className="py-4 pl-3">
                                    <dt className={eyebrow}>Driver</dt>
                                    <dd className="mt-1 font-serif text-2xl font-bold">Included</dd>
                                </div>
                            </dl>

                            <div className="mt-7 flex flex-col sm:flex-row gap-3">
                                <a href="#book" className={btnWa}>Check availability</a>
                                <a href="#fit" className={btnLine}>Will my group fit?</a>
                            </div>
                            <p className="mt-4 text-sm text-gray-600">
                                Or WhatsApp <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">{PHONE_DISPLAY}</a>.
                                Card payment accepted · English-speaking drivers available.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ specs */}
            <section aria-labelledby="specs-h" className="py-16 lg:py-20">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.6fr]`}>
                    <div>
                        <p className={eyebrow}>Specification</p>
                        <h2 id="specs-h" className={`mt-3 ${h2}`}>What you are booking</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            We only list what we can stand behind. Anything not shown here — such as model year or specific
                            features — is confirmed for your date when we reply.
                        </p>
                    </div>
                    <dl className="border-t-2 border-brand-navy">
                        {SPECS.map(s => (
                            <div key={s.k} className="grid grid-cols-[8.5rem_1fr] sm:grid-cols-[11rem_1fr] gap-4 border-b border-gray-200 py-4">
                                <dt className="text-sm font-semibold text-gray-500">{s.k}</dt>
                                <dd>
                                    <span className="font-semibold">{s.v}</span>
                                    {s.note && <span className="block mt-0.5 text-sm text-gray-500">{s.note}</span>}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ------------------------------------------------ perfect for */}
            <section aria-labelledby="uses-h" className="py-16 lg:py-20 bg-brand-navy text-white">
                <div className={wrap}>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Perfect for</p>
                    <h2 id="uses-h" className="mt-3 font-serif text-3xl md:text-4xl font-bold leading-tight">When a Hiace is the right call</h2>
                    <ul className="mt-10 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
                        {USES.map(u => (
                            <li key={u.key} className="bg-brand-navy p-6 flex flex-col">
                                <span className="font-serif text-sm font-bold text-brand-gold">{u.n}</span>
                                <h3 className="mt-2 font-serif text-xl font-bold">{u.t}</h3>
                                <p className="mt-2 text-sm text-white/75 leading-relaxed flex-1">{u.d}</p>
                                <a href={`#book-${u.key}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-gold hover:underline underline-offset-4 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    Plan a {u.t.toLowerCase().replace(/s$/, '')} <span aria-hidden>→</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ fit */}
            <section id="fit" aria-labelledby="fit-h" className="py-16 lg:py-20 scroll-mt-24">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={eyebrow}>Group size &amp; luggage</p>
                        <h2 id="fit-h" className={`mt-3 ${h2}`}>Will the Toyota Hiace fit your group?</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Seats are simple: up to 11 passengers, children included. Luggage is the part to check — a full van
                            carries less than a half-full one. Enter your group to see a quick guide.
                        </p>
                    </div>
                    <div className="mt-10">
                        <FitCheck />
                    </div>
                    <div className="mt-10 grid gap-4 sm:grid-cols-3 text-sm">
                        <div className="border-l-2 border-brand-gold pl-4">
                            <p className="font-semibold">Up to 11 people, light bags</p>
                            <p className="mt-1 text-gray-600">Usually a good fit for one Hiace.</p>
                        </div>
                        <div className="border-l-2 border-brand-gold pl-4">
                            <p className="font-semibold">9–11 people, large suitcases</p>
                            <p className="mt-1 text-gray-600">Check with us first — space may be tight.</p>
                        </div>
                        <div className="border-l-2 border-brand-gold pl-4">
                            <p className="font-semibold">12 or more people</p>
                            <p className="mt-1 text-gray-600">Choose a <Link href="/fleet/toyota-coaster" className="underline underline-offset-2">Toyota Coaster</Link> or two vehicles.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ booking */}
            <section id="book" aria-labelledby="book-h" className="py-16 lg:py-20 bg-gray-50 border-y border-gray-200 scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.3fr] items-start`}>
                    <div className="lg:sticky lg:top-28">
                        <p className={eyebrow}>Book</p>
                        <h2 id="book-h" className={`mt-3 ${h2}`}>Request a Toyota Hiace</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            The Hiace is already selected. Add your route, date and group, then send it on WhatsApp — or use the
                            full booking form if you prefer email.
                        </p>
                        <ol className="mt-8 space-y-5">
                            {[
                                ['Send your details', 'Route, date, passengers and bags.'],
                                ['We check and quote', 'We confirm the vehicle, space and fare.'],
                                ['You decide', 'Nothing is booked until you accept the quote.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="flex gap-4">
                                    <span className="grid place-items-center w-9 h-9 shrink-0 rounded-full bg-brand-gold font-serif font-bold">{i + 1}</span>
                                    <div>
                                        <p className="font-semibold">{t}</p>
                                        <p className="text-sm text-gray-600">{d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="rounded-lg bg-white border border-gray-200 shadow-sm p-5 sm:p-7">
                        <HiaceBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ routes */}
            <section aria-labelledby="routes-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={eyebrow}>Popular routes</p>
                            <h2 id="routes-h" className={`mt-3 ${h2}`}>Routes groups book the Hiace for</h2>
                        </div>
                        <Link href="/routes" className="text-sm font-semibold underline underline-offset-4">All routes</Link>
                    </div>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {ROUTES.map(r => (
                            <li key={r.href}>
                                <Link href={r.href} className="group flex items-center justify-between gap-4 rounded-md border border-gray-200 px-5 py-4 min-h-[64px] hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="font-semibold">{r.from} <span aria-hidden className="text-gray-400">→</span><span className="sr-only">to</span> {r.to}</span>
                                    <span className="text-xs font-semibold text-gray-500 group-hover:text-brand-navy">Hiace on request</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ services */}
            <section aria-labelledby="svc-h" className="py-16 lg:py-20 bg-brand-gold-pale">
                <div className={wrap}>
                    <p className={eyebrow}>Services</p>
                    <h2 id="svc-h" className={`mt-3 ${h2}`}>Book the Hiace with these services</h2>
                    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {SERVICES.map(s => (
                            <li key={s.href}>
                                <Link href={s.href} className="block h-full rounded-md bg-white px-5 py-4 border border-transparent hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="block font-semibold">{s.t}</span>
                                    <span className="block mt-1 text-sm text-gray-600">{s.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ similar */}
            <section aria-labelledby="sim-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <p className={eyebrow}>Compare</p>
                    <h2 id="sim-h" className={`mt-3 ${h2}`}>Bigger or smaller group?</h2>
                    <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {SIMILAR.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-md">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-gray-100">
                                        <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-[1.03]" />
                                    </div>
                                    <h3 className="mt-3 font-serif text-xl font-bold group-hover:underline underline-offset-4">{v.t}</h3>
                                    <p className="text-sm font-semibold text-gray-700">{v.pax}</p>
                                    <p className="mt-1 text-sm text-gray-600">{v.d}</p>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-20 bg-gray-50 border-t border-gray-200">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_2fr]`}>
                    <div>
                        <p className={eyebrow}>FAQ</p>
                        <h2 id="faq-h" className={`mt-3 ${h2}`}>Toyota Hiace questions</h2>
                    </div>
                    <div className="divide-y divide-gray-300 border-y border-gray-300">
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
            <section className="py-16 lg:py-20 bg-brand-navy text-white">
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Travelling as a group? Keep everyone in one van.</h2>
                        <p className="mt-3 text-white/75">Send your route, date and group size. We reply with availability and a quote.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                        <Link href="/booking?vehicle=Toyota%20Hiace" className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-md border border-white/60 font-semibold hover:bg-white hover:text-brand-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            Booking form
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
