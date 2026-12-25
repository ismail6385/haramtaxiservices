import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import LongDriveBooking from './LongDriveBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/khamis-mushait-to-jeddah';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA_GENERAL = `https://wa.me/966575806733?text=${encodeURIComponent('Hello, I would like a private taxi from Khamis Mushait to Jeddah. Travel date: ___. Passengers: ___. Large bags: ___. Preferred vehicle: ___. Please share the fare and availability.')}`;

const DIST = 'approximately 629–640 km';
const TIME = 'around 7–8.5 hours';

const TITLE = 'Khamis Mushait to Jeddah Taxi | Private Transfer';
const DESCRIPTION =
    'Book a private taxi from Khamis Mushait to Jeddah with a driver. Compare sedan, SUV and van options for your long-distance transfer.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const OVERVIEW: [string, string][] = [
    ['Origin', 'Khamis Mushait, Asir region'],
    ['Destination', 'Jeddah, Makkah region'],
    ['Approximate distance', '629–640 km (391–398 miles)'],
    ['Estimated journey time', 'Around 7–8.5 hours'],
    ['Transport type', 'Private intercity transfer'],
    ['Pickup', 'Agreed address in Khamis Mushait'],
    ['Drop-off', 'Agreed address in Jeddah'],
    ['Booking', 'Advance enquiry and confirmation'],
];

const AFFECTS = ['Traffic, especially entering Jeddah', 'Road and weather conditions', 'Exact pickup and drop-off addresses', 'The number and length of stops'];

const PLANNING = [
    { t: 'Door-to-door pickup', d: 'Give us your home, hotel or another agreed address in Khamis Mushait. The driver collects you there — no meeting at a taxi rank or bus station.' },
    { t: 'Destination drop-off', d: 'Tell us where you are going in Jeddah: a hotel, a home address or King Abdulaziz International Airport. Access to restricted or gated sites needs to be confirmed in advance.' },
    { t: 'Rest, meal and prayer stops', d: 'On a drive of this length, most travellers stop at least once or twice. Discuss the stops you want when you book so they are part of the plan; long or extra stops may affect the quote.' },
    { t: 'Journey timing', d: 'The 7–8.5 hour estimate covers driving plus short breaks. Longer meals, extra stops or heavy traffic add time — leave a margin if you are catching a flight.' },
    { t: 'Overnight stop', d: 'If you would rather split the journey over two days, ask in advance. It has to be agreed before booking and changes the quotation. Accommodation is not included unless your quote says so.' },
];

const VEHICLES = [
    { slug: 'camry', href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', cat: 'Sedan', group: 'Up to 4 passengers', bags: 'Best with light to moderate luggage — a long drive with four adults is snug.' },
    { slug: 'staria', href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp', t: 'Hyundai Staria', cat: 'Family van', group: 'Up to 7 passengers', bags: 'Roomy for families; with every seat filled, space for large suitcases is limited.' },
    { slug: 'yukon', href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon', cat: 'Full-size SUV', group: 'Up to 7 passengers', bags: 'More comfortable for long hours; luggage space depends on seats in use.' },
    { slug: 'hiace', href: '/fleet/toyota-hiace', img: '/toyota-hiace-commuter-van.webp', t: 'Toyota Hiace', cat: 'Group van', group: 'Up to 11 passengers', bags: 'For larger families or groups. Share your bag count so we can check space.' },
];

const WHY = [
    { t: 'Private journey', d: 'The vehicle is booked for your party only — no shared seats with other passengers.' },
    { t: 'Vehicle choice', d: 'Sedan, SUV or van, chosen around your passengers and luggage.' },
    { t: 'Advance quotation', d: 'You see the fare for the whole vehicle before you confirm.' },
    { t: 'Planned pickup', d: 'Pickup address, time and drop-off are agreed before the day.' },
    { t: 'Stops by request', d: 'Rest and meal stops discussed and planned in advance.' },
];

const FAQS = [
    { q: 'How far is Khamis Mushait from Jeddah by road?', a: 'The main road route is approximately 629–640 km (391–398 miles). The exact figure depends on your pickup and drop-off addresses and the route taken; some alternative routings are noticeably longer.' },
    { q: 'How long does a private taxi take from Khamis Mushait to Jeddah?', a: 'Generally around 7–8.5 hours, depending on traffic, road conditions and how long you stop. Navigation estimates change, so we cannot promise an exact arrival time.' },
    { q: 'Can I book a private car with a driver?', a: 'Yes. Send your pickup address, Jeddah destination, date, passengers and bags through the form or on WhatsApp. We reply with vehicle availability and a quote; the transfer is confirmed once you accept.' },
    { q: 'Can we stop for meals or prayer during the journey?', a: 'Yes. Tell us the stops you would like when you book, so they are planned into the journey. Reasonable rest, meal and prayer stops are normal on a drive of this length; unusually long stops may affect the quote.' },
    { q: 'Can I book a return taxi from Jeddah to Khamis Mushait?', a: 'Yes. Choose “Return” in the form and add the return date. We quote both legs; the return can also be booked separately later on our Jeddah to Khamis Mushait page.' },
    { q: 'Which vehicle should I choose for my family?', a: 'A Toyota Camry suits up to 4 passengers with light luggage. For a family of 5–7, a Hyundai Staria or GMC Yukon gives more room; for larger groups, a Toyota Hiace. On a 7–8 hour drive, extra space is worth considering — and luggage matters as much as passenger count.' },
    { q: 'Is the fare per person or per vehicle?', a: 'Per vehicle. The quote covers the whole vehicle for your party, not a price per seat.' },
    { q: 'Do I need to pay in advance?', a: 'Payment arrangements are confirmed when you book. Card payment is accepted.' },
    { q: 'Can I request an overnight stop?', a: 'You can ask. An overnight stop must be agreed in advance and changes the quotation. Accommodation is not included unless your quote states it.' },
    { q: 'Can I book an airport pickup in Jeddah?', a: 'If you are being dropped at King Abdulaziz International Airport, add your flight details so we can plan the departure time with a margin. If you need a pickup at Jeddah Airport for the return trip, add your arrival flight number and time.' },
];

const SERVICES = [
    { href: '/services/intercity-taxi', t: 'Intercity Taxi', d: 'Other long-distance private transfers across Saudi Arabia.' },
    { href: '/services/jeddah-airport-transfer', t: 'Jeddah Airport Transfer', d: 'If the trip ends at King Abdulaziz Airport.' },
    { href: '/services/group-transport', t: 'Group Transportation', d: 'For parties too large for one car.' },
    { href: '/services/chauffeur-service', t: 'Private Chauffeur Service', d: 'A vehicle and driver for a planned schedule.' },
];

const ROUTES = [
    { href: '/routes/khamis-mushait-to-abha', t: 'Khamis Mushait to Abha' },
    { href: '/routes/khamis-mushait-to-riyadh', t: 'Khamis Mushait to Riyadh' },
    { href: '/routes/abha-to-jeddah', t: 'Abha to Jeddah' },
    { href: '/routes/jazan-to-jeddah', t: 'Jazan to Jeddah' },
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
        name: 'Khamis Mushait to Jeddah private transfer',
        description: `Private door-to-door transfer from Khamis Mushait to Jeddah, ${DIST}, ${TIME}.`,
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Khamis Mushait' }, { '@type': 'City', name: 'Jeddah' }],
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
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-[#e6b800] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnLine = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md border-2 border-brand-navy text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function KhamisMushaitToJeddahPage() {
    return (
        <div className="bg-white text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ------------------------------------------------ hero */}
            <section className="bg-[#F7F5F0]">
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap gap-2">
                            <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                            <li aria-hidden>/</li>
                            <li><Link href="/routes" className="hover:text-brand-navy">Routes</Link></li>
                            <li aria-hidden>/</li>
                            <li aria-current="page" className="text-brand-navy">Khamis Mushait to Jeddah</li>
                        </ol>
                    </nav>

                    <div className="pt-10 lg:pt-12 max-w-4xl">
                        <p className={`${kicker} text-gray-500`}>Private intercity transfer</p>
                        <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.05] md:text-6xl font-bold">
                            Khamis Mushait to Jeddah Taxi Service
                        </h1>
                        <p className="mt-6 max-w-3xl text-lg text-gray-700 leading-relaxed">
                            Travel from Khamis Mushait to Jeddah in a private vehicle with a driver. Arrange a door-to-door transfer
                            with a suitable sedan, SUV or van for your passengers, luggage and travel plans.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
                            <a href="#quote" className={btnGold}>Get Your Transfer Quote</a>
                            <a href="#vehicles" className={btnLine}>Explore Vehicle Options</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center min-h-[52px] px-5 font-semibold text-[#14833E] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </div>

                {/* Asir → Red Sea strip */}
                <div className={`${wrap} mt-12 pb-12`}>
                    <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
                        <figure className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden rounded-lg">
                            <Image src="/taif-mountains-view.webp" alt="Terraced mountain villages and a winding highway in Saudi Arabia’s southern highlands" fill priority sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                            <figcaption className="absolute left-3 bottom-3 rounded bg-white/95 px-3 py-1.5 text-sm">
                                <strong>From:</strong> Khamis Mushait · Asir highlands
                            </figcaption>
                        </figure>

                        <div className="rounded-lg bg-brand-navy text-white px-6 py-6 md:w-60 flex flex-col justify-center">
                            <dl className="space-y-5">
                                <div>
                                    <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Distance</dt>
                                    <dd className="mt-1 font-serif text-3xl font-bold leading-none">629–640<span className="text-lg"> km</span></dd>
                                    <dd className="mt-1 text-xs text-white/60">391–398 miles, approx.</dd>
                                </div>
                                <div>
                                    <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Journey time</dt>
                                    <dd className="mt-1 font-serif text-3xl font-bold leading-none">7–8.5<span className="text-lg"> hrs</span></dd>
                                    <dd className="mt-1 text-xs text-white/60">Depends on route and stops</dd>
                                </div>
                            </dl>
                            <div aria-hidden className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-wider text-white/60">
                                <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />
                                <span className="flex-1 border-t border-dashed border-white/40" />
                                <span className="h-2.5 w-2.5 rounded-full border-2 border-brand-gold" />
                            </div>
                        </div>

                        <figure className="relative aspect-[16/10] md:aspect-auto md:min-h-[320px] overflow-hidden rounded-lg">
                            <Image src="/jeddah-city-night.webp" alt="Jeddah’s Red Sea waterfront and skyline lit up at night" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
                            <figcaption className="absolute right-3 bottom-3 rounded bg-white/95 px-3 py-1.5 text-sm">
                                <strong>To:</strong> Jeddah · Red Sea coast
                            </figcaption>
                        </figure>
                    </div>
                    <p className="mt-2 text-xs text-gray-500">Illustrative images.</p>
                </div>
            </section>

            {/* ------------------------------------------------ overview */}
            <section aria-labelledby="ov-h" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
                    <div className="lg:col-span-5">
                        <p className={`${kicker} text-gray-500`}>Route overview</p>
                        <h2 id="ov-h" className={`mt-3 ${h2}`}>Khamis Mushait to Jeddah — journey overview</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            This is a long road journey from Khamis Mushait in the Asir highlands, where the city sits at roughly 2,000 m,
                            down to Jeddah on the Red Sea coast. The main route is {DIST} and takes {TIME} in practice.
                        </p>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Some alternative routings are noticeably longer. The route taken can depend on road conditions and your exact
                            addresses — navigation estimates change, so treat any arrival time as an estimate.
                        </p>
                        <h3 className="mt-8 font-semibold">What affects the journey time</h3>
                        <ul className="mt-3 space-y-2 text-gray-700">
                            {AFFECTS.map(a => <li key={a} className="flex gap-3"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />{a}</li>)}
                        </ul>
                    </div>
                    <div className="lg:col-span-7">
                        <table className="w-full text-left border-t-2 border-brand-navy">
                            <caption className="sr-only">Khamis Mushait to Jeddah route details</caption>
                            <tbody className="divide-y divide-gray-200">
                                {OVERVIEW.map(([k, v]) => (
                                    <tr key={k}>
                                        <th scope="row" className="py-4 pr-4 w-[45%] text-sm font-semibold text-gray-500">{k}</th>
                                        <td className="py-4 font-semibold">{v}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ vehicles */}
            <section id="vehicles" aria-labelledby="veh-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200 scroll-mt-24">
                <div className={wrap}>
                    <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
                        <div>
                            <p className={`${kicker} text-gray-500`}>Vehicles</p>
                            <h2 id="veh-h" className={`mt-3 ${h2}`}>Vehicle options and transfer quotes</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            You receive one quote for the whole vehicle, based on the vehicle you choose and the arrangements we confirm.
                            The quote states what it includes. Passenger and luggage suitability depends on the vehicle available — share
                            your group size and bags for confirmation.
                        </p>
                    </div>
                    <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200 bg-white">
                        {VEHICLES.map(v => (
                            <li key={v.slug} className="grid gap-4 sm:grid-cols-[9rem_1fr] lg:grid-cols-[11rem_1.1fr_1.6fr_auto] items-center p-4 sm:p-5">
                                <Link href={v.href} className="relative block aspect-[4/3] overflow-hidden rounded-md bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <Image src={v.img} alt={`${v.t} — illustrative image`} fill sizes="176px" className="object-cover" />
                                </Link>
                                <div>
                                    <h3 className="font-serif text-xl font-bold"><Link href={v.href} className="hover:underline underline-offset-4">{v.t}</Link></h3>
                                    <p className="text-sm text-gray-500">{v.cat} · {v.group}</p>
                                </div>
                                <p className="text-sm text-gray-700 sm:col-start-2 lg:col-start-auto">{v.bags}</p>
                                <a href={`#quote-${v.slug}`} className="sm:col-start-2 lg:col-start-auto inline-flex items-center justify-center min-h-[44px] px-5 rounded-md border border-brand-navy text-sm font-semibold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    Quote this vehicle
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ------------------------------------------------ planning */}
            <section aria-labelledby="plan-h" className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={`${kicker} text-gray-500`}>Planning</p>
                    <h2 id="plan-h" className={`mt-3 ${h2} max-w-3xl`}>Planning your Khamis Mushait to Jeddah journey</h2>
                    <ol className="mt-12 relative border-l-2 border-brand-gold ml-3 space-y-10">
                        {PLANNING.map((p, i) => (
                            <li key={p.t} className="pl-8 relative max-w-3xl">
                                <span aria-hidden className="absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full bg-brand-navy text-[11px] font-bold text-brand-gold">{i + 1}</span>
                                <h3 className="font-serif text-xl font-bold">{p.t}</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed">{p.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ------------------------------------------------ quote form */}
            <section id="quote" aria-labelledby="q-h" className="py-16 lg:py-24 bg-[#F7F5F0] scroll-mt-24">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12 items-start`}>
                    <div className="lg:col-span-4 lg:sticky lg:top-28">
                        <p className={`${kicker} text-gray-500`}>Enquiry</p>
                        <h2 id="q-h" className={`mt-3 ${h2}`}>Request your Khamis Mushait to Jeddah quote</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            The route is already filled in. Add your date, group and bags — we reply with availability and a fare for the whole vehicle.
                        </p>
                        <p className="mt-6 text-sm text-gray-600">
                            Prefer to message? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">WhatsApp {PHONE_DISPLAY}</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 rounded-lg bg-white border border-gray-200 shadow-sm p-5 sm:p-8">
                        <LongDriveBooking />
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ why */}
            <section aria-labelledby="why-h" className="py-16 lg:py-20">
                <div className={wrap}>
                    <h2 id="why-h" className={h2}>Why book a private transfer for this route</h2>
                    <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-5">
                        {WHY.map(w => (
                            <div key={w.t} className="bg-white p-6">
                                <dt className="font-serif text-lg font-bold">{w.t}</dt>
                                <dd className="mt-2 text-sm text-gray-600 leading-relaxed">{w.d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ------------------------------------------------ faq */}
            <section aria-labelledby="faq-h" className="py-16 lg:py-24 bg-gray-50 border-y border-gray-200">
                <div className={`${wrap} grid gap-10 lg:grid-cols-12`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq-h" className={`mt-3 ${h2}`}>Khamis Mushait to Jeddah questions</h2>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-300 border-y border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden className="text-xl text-gray-400 motion-safe:transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ services + routes */}
            <section aria-label="Related services and routes" className="py-16 lg:py-24">
                <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
                    <div>
                        <h2 className="font-serif text-2xl md:text-3xl font-bold">Related services</h2>
                        <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
                            {SERVICES.map(s => (
                                <li key={s.href}>
                                    <Link href={s.href} className="group block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        <span className="font-semibold group-hover:underline underline-offset-4">{s.t}</span>
                                        <span className="block mt-0.5 text-sm text-gray-600">{s.d}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-2xl md:text-3xl font-bold">Related routes</h2>
                        <Link href="/routes/jeddah-to-khamis-mushait"
                            className="group mt-6 flex items-center justify-between gap-4 rounded-lg bg-brand-navy text-white p-6 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                            <span>
                                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Return journey</span>
                                <span className="mt-1 block font-serif text-xl font-bold">Jeddah to Khamis Mushait Taxi Service</span>
                            </span>
                            <span aria-hidden className="text-2xl motion-safe:transition-transform group-hover:translate-x-1">→</span>
                        </Link>
                        <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                            {ROUTES.map(r => (
                                <li key={r.href} className="border-b border-gray-200">
                                    <Link href={r.href} className="flex items-center justify-between py-3.5 font-semibold hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        {r.t} <span aria-hidden className="text-gray-400">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Link href="/routes" className="mt-5 inline-block text-sm font-semibold underline underline-offset-4">Browse all routes</Link>
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ final cta */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">From the Asir highlands to the Red Sea, in one private vehicle.</h2>
                        <p className="mt-3 text-white/75">Send your date, passengers and bags. We reply with a quote for the whole vehicle.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                        <a href="#quote" className={btnGold}>Get Your Transfer Quote</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
