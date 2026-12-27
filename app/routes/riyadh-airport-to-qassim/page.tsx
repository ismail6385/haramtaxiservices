import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import ArrivalQuote from './ArrivalQuote';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-airport-to-qassim';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a transfer from Riyadh Airport (RUH) to Qassim.');

const TITLE = 'Riyadh Airport to Qassim Taxi | RUH to Buraidah, Unaizah & Al Rass';
const DESCRIPTION =
    'Private taxi from King Khalid International Airport (RUH) to Buraidah, Unaizah, Al Rass and all of Qassim. About 350 km, around 3.5 hours. WhatsApp quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   RUH → Buraidah ≈ 350 km / ≈ 3.5 h (Daytrip, Dec 2026). Other towns are
   approximate. Keep in step with lib/routesData.ts. Index order matches
   DESTINATIONS in ./ArrivalQuote (used by #to-<n> links). */

const BOARD = [
    { to: 'Buraidah', code: 'BUR', km: '≈ 350 km', time: '≈ 3.5 h', note: 'Qassim’s main city', hash: '#to-0' },
    { to: 'Unaizah', code: 'UNZ', km: '≈ 350–370 km', time: '≈ 3.5–4 h', note: 'South of Buraidah', hash: '#to-1' },
    { to: 'Al Rass', code: 'RAS', km: '≈ 420 km', time: '≈ 4–4.5 h', note: 'Western Qassim', hash: '#to-2' },
    { to: 'ELQ Airport', code: 'ELQ', km: '≈ 380 km', time: '≈ 3.5–4 h', note: 'Prince Naif bin Abdulaziz', hash: '#to-3' },
];

const STEPS = [
    { n: '01', h: 'Send your flight', d: 'Share your flight number, landing time and where you’re going in Qassim. We reply on WhatsApp with a price.' },
    { n: '02', h: 'Agree the pickup point', d: 'When you accept, we confirm how and where your driver meets you at King Khalid International Airport.' },
    { n: '03', h: 'Message after landing', d: 'Send a WhatsApp when you’ve collected your bags so the driver is ready. Flights can be early or late — keep us updated.' },
    { n: '04', h: 'Straight up Highway 65', d: 'No stop in Riyadh city. North on the Qassim road to your hotel, home or ELQ Airport, with a break if you need one.' },
];

const LUGGAGE = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 'Up to 4', bags: 'About 2–3 large cases', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', pax: 'Up to 7', bags: 'About 5–6 large cases', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'SUV', pax: 'Up to 7', bags: 'About 5 large cases', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 'Up to 11', bags: 'Plenty for groups', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How far is Riyadh Airport from Qassim?', a: 'King Khalid International Airport (RUH) to Buraidah is about 350 km by road, mostly on Highway 65 (the Qassim road). Unaizah is a similar distance, and Al Rass is further west at roughly 420 km. Exact distance depends on your drop-off.' },
    { q: 'How long does the drive take?', a: 'Around 3.5 hours to Buraidah without stops, a little longer to Unaizah and about 4 to 4.5 hours to Al Rass. Add time if you want a meal or prayer stop on the way.' },
    { q: 'How much is a taxi from Riyadh Airport to Buraidah?', a: 'Airport pickups are quoted per trip. For reference, our Riyadh city to Buraidah route starts from SAR 550 for a Toyota Camry and SAR 1,200 for a GMC Yukon. Send your flight details and we confirm the exact price on WhatsApp before you book.' },
    { q: 'Do I have to go into Riyadh city first?', a: 'No. Your driver collects you at the airport and drives directly north to Qassim, so you skip Riyadh city traffic.' },
    { q: 'What if my flight is delayed?', a: 'Share your flight number when you book and keep us updated on WhatsApp if your arrival time changes. Long delays or extra waiting time may affect the price, which we explain in advance.' },
    { q: 'Should I take a connecting flight to Qassim (ELQ) instead?', a: 'A connecting flight to Prince Naif bin Abdulaziz Airport can make sense for solo travellers with light luggage. For families, groups or lots of bags, a private car from RUH avoids a second check-in and transfer and takes you door to door.' },
    { q: 'Can I travel with children and a child seat?', a: 'Yes. Child seats can be requested and are subject to availability — tick the option in the form and we confirm it with your quote.' },
    { q: 'Can you take me from Qassim back to Riyadh Airport?', a: 'Yes. Ask for the return when you request a quote, and give your departure flight time so we can plan a pickup with enough time for check-in.' },
    { q: 'How do I pay, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Payment details are confirmed with your booking.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh Airport to Qassim private taxi',
        description: 'Private transfers from King Khalid International Airport (RUH) in Riyadh to Buraidah, Unaizah, Al Rass and other towns in the Qassim region.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [
            { '@type': 'Airport', name: 'King Khalid International Airport', iataCode: 'RUH' },
            { '@type': 'AdministrativeArea', name: 'Al Qassim Province' },
            { '@type': 'City', name: 'Buraidah' },
            { '@type': 'City', name: 'Unaizah' },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const amber = 'text-[#8A5A12]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-gray-900 underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhAirportToQassimPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — arrivals board */}
            <section className="bg-[#111111] text-white">
                <div className={`${wrap} pt-6 pb-14 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh Airport to Qassim</li>
                        </ol>
                    </nav>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>RUH arrivals → Al Qassim</p>
                            <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.06] sm:text-5xl lg:text-[3.3rem] font-bold">
                                Riyadh Airport to Qassim Taxi — Straight from RUH to Buraidah &amp; Unaizah
                            </h1>
                            <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-xl">
                                Land at King Khalid International Airport and go directly north to Qassim in a private car. No connecting
                                flight, no stop in Riyadh city — just you, your bags and the Qassim road.
                            </p>

                            {/* Departure-board style destination list */}
                            <div className="mt-8 overflow-hidden rounded-lg border border-white/10 bg-black font-mono">
                                <div className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[64px_1fr_auto_auto] gap-x-4 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-white/45 border-b border-white/10">
                                    <span className="hidden sm:block">Code</span><span>Destination</span><span className="text-right">Distance</span><span className="text-right">Drive</span>
                                </div>
                                <ul>
                                    {BOARD.map(b => (
                                        <li key={b.code} className="border-b border-white/5 last:border-0">
                                            <a href={b.hash} className="grid grid-cols-[1fr_auto_auto] sm:grid-cols-[64px_1fr_auto_auto] items-center gap-x-4 px-4 py-3 hover:bg-white/5 focus-visible:outline-none focus-visible:bg-white/10">
                                                <span className="hidden sm:block font-bold text-brand-gold">{b.code}</span>
                                                <span>
                                                    <span className="block font-bold text-brand-gold sm:text-white">{b.to}</span>
                                                    <span className="block text-[11px] text-white/50 font-sans">{b.note}</span>
                                                </span>
                                                <span className="text-right text-sm text-white/85">{b.km}</span>
                                                <span className="text-right text-sm text-white/85">{b.time}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <p className="mt-2 text-xs text-white/45">Approximate driving distance and time from RUH, without stops. Tap a destination to start a quote.</p>

                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black">
                                    WhatsApp {PHONE_DISPLAY}
                                </a>
                                <a href="tel:+966575806733"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-md border border-white/30 px-6 font-semibold text-white hover:bg-white hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    Call us
                                </a>
                            </div>
                        </div>

                        <div id="book" className="scroll-mt-24 rounded-xl bg-white p-5 sm:p-7 text-gray-900 shadow-2xl border-t-4 border-brand-gold">
                            <p className={`${kicker} ${amber}`}>Airport pickup quote</p>
                            <h2 className="mt-2 font-serif text-2xl font-bold">Tell us about your flight</h2>
                            <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with a price and pickup arrangements.</p>
                            <ArrivalQuote />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== STEPS */}
            <section className="py-16 md:py-24" aria-labelledby="how">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${amber}`}>From the plane to Qassim</p>
                        <h2 id="how" className={`${h2} mt-3`}>How your airport transfer works</h2>
                    </div>
                    <ol className="mt-12 grid gap-px overflow-hidden rounded-xl bg-gray-200 sm:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map(s => (
                            <li key={s.n} className="bg-white p-6 md:p-7">
                                <p className="font-mono text-3xl font-bold text-brand-gold [text-shadow:0_1px_0_#1a1a1a]">{s.n}</p>
                                <h3 className="mt-4 font-serif text-xl font-bold">{s.h}</h3>
                                <p className="mt-2 text-gray-600 leading-relaxed">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== THE DRIVE + CAR vs ELQ */}
            <section className="bg-[#F7F2E8] py-16 md:py-24" aria-labelledby="drive">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[1.15fr_0.85fr]`}>
                    <div>
                        <p className={`${kicker} ${amber}`}>The drive</p>
                        <h2 id="drive" className={`${h2} mt-3`}>RUH to Qassim on Highway 65</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed max-w-2xl">
                            <p>
                                King Khalid International Airport sits on Riyadh’s northern edge, so the trip to Qassim starts on the right side
                                of the city. From the airport your driver joins the Qassim road (Highway 65) and heads north-west across open desert
                                for most of the way.
                            </p>
                            <p>
                                Buraidah, the regional capital, is about 350 km and roughly 3.5 hours away. Unaizah lies just south of Buraidah,
                                and Al Rass is further west. The highway has service stations along the route, so a meal, coffee or prayer stop is
                                easy to add — tell us in advance if you want one.
                            </p>
                            <p>
                                Arriving late at night after a long flight? A private car means you can rest on the way instead of waiting for a
                                connection.
                            </p>
                        </div>
                    </div>
                    <aside className="self-start rounded-xl bg-white p-6 md:p-8 ring-1 ring-[#E6DCC6]" aria-labelledby="elq">
                        <h2 id="elq" className="font-serif text-2xl font-bold">Car from RUH or a flight to ELQ?</h2>
                        <dl className="mt-5 divide-y divide-gray-200">
                            {[
                                ['Door to door', 'Car: yes · Flight: airport to airport'],
                                ['Luggage', 'Car: whatever fits the vehicle · Flight: airline allowance'],
                                ['Extra steps', 'Car: none · Flight: second check-in and a taxi at ELQ'],
                                ['Best for', 'Car: families, groups, lots of bags · Flight: solo travellers with light luggage'],
                            ].map(([k, v]) => (
                                <div key={k} className="py-3">
                                    <dt className="text-sm font-bold">{k}</dt>
                                    <dd className="mt-0.5 text-sm text-gray-600">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-4 text-xs text-gray-500">Flight schedules and fares are set by the airlines.</p>
                    </aside>
                </div>
            </section>

            {/* ============================== VEHICLES & LUGGAGE */}
            <section className="py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <p className={`${kicker} ${amber}`}>Vehicles & luggage</p>
                            <h2 id="vehicles" className={`${h2} mt-3`}>Pick a car that fits your bags</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">Airport trips usually mean big suitcases. Luggage space below is a guide — tell us your bags and we’ll match the vehicle. All vehicles are subject to availability.</p>
                        </div>
                        <a href="#book" className={textLink}>Get a quote →</a>
                    </div>
                    <div className="mt-10 overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left">
                            <caption className="sr-only">Vehicles for Riyadh Airport to Qassim transfers with passenger and luggage guide</caption>
                            <thead>
                                <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.16em] text-gray-500">
                                    <th scope="col" className="py-3 pr-4 font-semibold">Vehicle</th>
                                    <th scope="col" className="py-3 pr-4 font-semibold">Passengers</th>
                                    <th scope="col" className="py-3 pr-4 font-semibold">Luggage guide</th>
                                    <th scope="col" className="py-3 font-semibold"><span className="sr-only">Actions</span></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {LUGGAGE.map(v => (
                                    <tr key={v.name}>
                                        <th scope="row" className="py-4 pr-4">
                                            <div className="flex items-center gap-4">
                                                <div className="relative h-16 w-24 flex-none overflow-hidden rounded-md bg-gray-100">
                                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()}`} fill sizes="96px" className="object-cover" />
                                                </div>
                                                <span>
                                                    <span className="block font-serif text-lg font-bold">{v.name}</span>
                                                    <span className="block text-sm font-normal text-gray-500">{v.kind}</span>
                                                </span>
                                            </div>
                                        </th>
                                        <td className="py-4 pr-4 text-gray-700">{v.pax}</td>
                                        <td className="py-4 pr-4 text-gray-700">{v.bags}</td>
                                        <td className="py-4 text-right whitespace-nowrap">
                                            <Link href={v.href} className="mr-4 text-sm font-semibold underline underline-offset-4">Details</Link>
                                            <a href={wa(`Hello, I would like a quote for a ${v.name} from Riyadh Airport (RUH) to Qassim.`)} target="_blank" rel="noopener noreferrer"
                                                className="inline-flex min-h-[44px] items-center rounded-md bg-brand-gold px-4 text-sm font-bold text-gray-900 hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900">
                                                Quote
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== PRICE */}
            <section className="bg-[#111111] text-white py-16 md:py-20" aria-labelledby="price">
                <div className={`${wrap} grid gap-10 md:grid-cols-2 md:items-center`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Pricing</p>
                        <h2 id="price" className="font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] mt-3">What a RUH to Qassim taxi costs</h2>
                        <p className="mt-4 text-white/75 leading-relaxed">
                            Airport transfers are quoted for each trip, because the price depends on your destination town, vehicle,
                            luggage and landing time. You get the full price on WhatsApp before you book.
                        </p>
                        <p className="mt-4 text-white/75 leading-relaxed">
                            For reference, our{' '}
                            <Link href="/routes/riyadh-to-buraidah" className="font-semibold text-white underline underline-offset-4">Riyadh to Buraidah</Link>{' '}
                            route starts from <strong className="text-brand-gold">SAR 550</strong> for a Toyota Camry and{' '}
                            <strong className="text-brand-gold">SAR 1,200</strong> for a GMC Yukon.
                        </p>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {[
                            ['Destination', 'Buraidah, Unaizah, Al Rass or a smaller town'],
                            ['Vehicle', 'Sedan, family van, SUV or group van'],
                            ['Timing', 'Late-night arrivals and long flight delays'],
                            ['Extras', 'Stops on the way, child seat, return trip'],
                        ].map(([t, d]) => (
                            <li key={t} className="rounded-lg border border-white/15 p-5">
                                <h3 className="font-semibold text-brand-gold">{t}</h3>
                                <p className="mt-1 text-sm text-white/70">{d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} max-w-4xl`}>
                    <p className={`${kicker} ${amber}`}>FAQ</p>
                    <h2 id="faq" className={`${h2} mt-3`}>Riyadh Airport to Qassim — your questions</h2>
                    <div className="mt-10 space-y-3">
                        {FAQS.map(f => (
                            <details key={f.q} className="group rounded-lg border border-gray-200 open:border-gray-900 open:shadow-sm">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none px-5 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="flex-none mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold text-sm font-bold text-gray-900 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="px-5 pb-5 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                    <p className="mt-8 text-gray-700">
                        Something else? Ask on{' '}
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                    </p>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-[#F7F2E8] py-14" aria-labelledby="related">
                <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
                    <div>
                        <h2 id="related" className="font-serif text-xl font-bold">Qassim towns</h2>
                        <ul className="mt-3">
                            {[['Buraidah taxi', '/locations/buraidah'], ['Unaizah taxi', '/locations/unaizah'], ['Al Rass taxi', '/locations/al-rass'], ['Buraidah to Unaizah', '/routes/buraidah-to-unayzah']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">More Qassim routes</h2>
                        <ul className="mt-3">
                            {[['Riyadh to Buraidah', '/routes/riyadh-to-buraidah'], ['Buraidah to Riyadh', '/routes/buraidah-to-riyadh'], ['Qassim to Makkah', '/routes/qassim-to-makkah'], ['Buraidah to Madinah', '/routes/buraidah-to-madinah']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">From Riyadh Airport</h2>
                        <ul className="mt-3">
                            {[['Riyadh Airport transfers', '/services/riyadh-airport-transfer'], ['RUH to Riyadh city', '/routes/riyadh-airport-to-riyadh-city'], ['RUH to Madinah', '/routes/riyadh-airport-to-madinah'], ['RUH to Dammam', '/routes/riyadh-airport-to-dammam']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 leading-tight">Landing at RUH and heading to Qassim?</h2>
                        <p className="mt-2 text-gray-800 max-w-xl">Send your flight number, destination and number of bags — we reply with a price.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-gray-900 px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md border-2 border-gray-900 px-6 font-bold text-gray-900 hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Fill in the form
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
