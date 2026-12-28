import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import NightPlanner from './NightPlanner';
import { ZIYARAT, sar } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-madinah';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Madinah.');

const TITLE = 'Riyadh to Madinah Taxi | Private Car, ≈850 km, Overnight or Day Trip';
const DESCRIPTION =
    'Private taxi from your Riyadh home or RUH airport to your Madinah hotel, about 850 km via Qassim. Leave after Isha, arrive by morning. Quoted per vehicle.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const NIGHT = '#0E1A2B';
const FACTS = [['Distance', '≈ 850 km'], ['Driving', '8–9 hrs'], ['Price', 'Per car, on quote']];

// Illustrative schedule for a 21:30 departure (8–9 h driving + 1–1.5 h breaks)
const TIMELINE = [
    { at: '21:30', h: 'Leave Riyadh', d: 'Pickup at your door or King Khalid Airport. Bags in, and north-west onto the Qassim highway.' },
    { at: '≈ 01:00', h: 'Break in Qassim', d: 'About 330 km in, near Buraidah. Fuel, tea, the toilet and a stretch. You can also choose to stay the night here.' },
    { at: 'Before dawn', h: 'Fajr on the road', d: 'The driver stops at a roadside mosque for Fajr. Exact timing changes with the season.' },
    { at: '≈ 07:00–08:00', h: 'Arrive in Madinah', d: 'Drop at your hotel, or the closest point cars can reach in the central area around Masjid an-Nabawi.' },
];

const COMPARE = [
    { k: 'Door to door', car: 'Riyadh home to Madinah hotel', fly: 'Airport transfers at both ends', bus: 'Bus station to bus station' },
    { k: 'Total time', car: '≈ 9–10.5 hours with stops', fly: 'Short flight, plus check-in and transfers', bus: 'Longest — fixed schedule and stops' },
    { k: 'Luggage', car: 'All your bags, no fees', fly: 'Airline allowance and excess fees', bus: 'Limited' },
    { k: 'Leave when', car: 'Whenever you choose', fly: 'Flight times', bus: 'Bus timetable' },
    { k: 'Price', car: 'One price for the whole car', fly: 'Per ticket', bus: 'Cheapest per person' },
    { k: 'Best for', car: 'Families, elderly parents, lots of luggage', fly: 'Solo travellers in a hurry', bus: 'Budget solo travel' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: '1–4', fit: 'Couples and small families with light bags', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', pax: 'up to 7', fit: 'Room to sleep on a night drive', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', pax: 'up to 7', fit: 'The smoothest ride for 850 km', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 'up to 11', fit: 'Extended families and groups', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How far is Madinah from Riyadh by road?', a: 'About 850 km. The usual road goes north-west to Buraidah in Qassim (about 330 km) and then west to Madinah (about 520 km).' },
    { q: 'How long does a taxi from Riyadh to Madinah take?', a: 'About 8–9 hours of driving, so roughly 9–10.5 hours door to door with prayer and rest stops. Leaving after Isha usually gets you to Madinah between 7 and 8 in the morning.' },
    { q: 'How much is a taxi from Riyadh to Madinah?', a: 'It is quoted per vehicle, not per person — the price depends on the car, your exact pickup and drop-off, and any overnight stop. Send your details and we confirm the full price on WhatsApp before you book.' },
    { q: 'Is it better to travel at night?', a: 'Many families prefer it: the roads are quieter, it is cooler, and children sleep through most of the drive. A daytime trip after Fajr is just as possible if you would rather see the road.' },
    { q: 'Can we stop overnight on the way?', a: 'Yes. Buraidah in Qassim is about a third of the way and has plenty of hotels. Tick “Stay a night in Qassim” in the planner and it is added to the quote.' },
    { q: 'Is there a train from Riyadh to Madinah?', a: 'Not directly. The Haramain train runs between Madinah, Makkah and Jeddah, and the northern line from Riyadh goes to Qassim and Hail, not Madinah. The fastest options are flying or driving.' },
    { q: 'Can you pick me up from King Khalid International Airport (RUH)?', a: 'Yes. Choose the airport as your pickup and add the flight number. We send the driver’s details and meeting point before you land.' },
    { q: 'Will you drop us at Masjid an-Nabawi?', a: 'We drop you at your hotel. When roads in the central area are closed to traffic, the driver takes you to the nearest point cars are allowed to reach.' },
    { q: 'Can we add a Ziyarat tour in Madinah?', a: `Yes. A Madinah Ziyarat tour — including Quba Mosque and Mount Uhud — is ${sar(ZIYARAT.sedan)} in a Toyota Camry or ${sar(ZIYARAT.gmc)} in a GMC Yukon. Tick it in the planner.` },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Madinah private taxi',
        description: 'Long-distance private car with driver from Riyadh homes, hotels and King Khalid International Airport to Madinah hotels and Madinah Airport, by night or day, with optional overnight stop in Qassim.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Buraidah' }, { '@type': 'City', name: 'Madinah' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://haramtaxiservice.com/routes' },
            { '@type': 'ListItem', position: 3, name: 'Riyadh to Madinah', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.08]';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-gray-900 underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-lg bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function RiyadhToMadinahPage() {
    return (
        <div className="bg-[#F6F4EF] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — full-bleed night photo */}
            <section className="relative isolate text-white" style={{ backgroundColor: NIGHT }}>
                <Image src="/madinah-night-view.webp" alt="Masjid an-Nabawi in Madinah lit up at night" fill priority sizes="100vw" className="object-cover -z-10 opacity-60" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0E1A2B] via-[#0E1A2B]/70 to-[#0E1A2B]/30" />
                <div className={`${wrap} pt-6 pb-14 min-h-[620px] lg:min-h-[680px] flex flex-col`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh to Madinah</li>
                        </ol>
                    </nav>
                    <div className="mt-auto pt-24 max-w-3xl">
                        <p className={`${kicker} text-brand-gold`}>Riyadh → Qassim → Madinah</p>
                        <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.8rem] font-bold">
                            Riyadh to Madinah Taxi — Leave After Isha, Wake Up in the Prophet’s City
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg text-white/85 leading-relaxed">
                            A private car with your own driver from your Riyadh home or King Khalid Airport to your hotel in Madinah.
                            Drive through the night or by day, stop in Qassim if you like. One price for the whole vehicle.
                        </p>
                        <dl className="mt-8 grid grid-cols-3 max-w-xl border-y border-white/25">
                            {FACTS.map(([k, v], i) => (
                                <div key={k} className={`flex flex-col-reverse py-4 ${i ? 'pl-4 border-l border-white/25' : ''}`}>
                                    <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">{k}</dt>
                                    <dd className="font-serif text-lg sm:text-2xl font-bold leading-tight">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan my trip</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                            <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Call</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== PLANNER — dark panel continues the night */}
            <section id="plan" className="scroll-mt-20 text-white" style={{ backgroundColor: NIGHT }}>
                <div className={`${wrap} pb-16 lg:pb-24 grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4 border-t border-white/15 pt-10">
                        <p className={`${kicker} text-brand-gold`}>Night planner</p>
                        <h2 className={`mt-3 ${h2}`}>When will we reach Madinah?</h2>
                        <p className="mt-4 text-white/75 leading-relaxed">
                            Pick a departure time and see your arrival straight away. Add your details and we reply on WhatsApp with the price for the vehicle.
                        </p>
                        <ul className="mt-6 space-y-2 text-sm text-white/75">
                            <li>— Price for the whole car, not per person</li>
                            <li>— Card payments accepted</li>
                            <li>— English-speaking drivers available</li>
                        </ul>
                    </div>
                    <div className="lg:col-span-8 rounded-2xl border border-white/15 bg-white/[0.04] p-5 sm:p-8 lg:mt-10">
                        <NightPlanner />
                    </div>
                </div>
            </section>

            {/* ============================== EXAMPLE NIGHT — timetable */}
            <section className="py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-[#8A6A00]`}>A typical night</p>
                        <h2 className={`mt-3 ${h2} text-gray-900`}>Leaving Riyadh at 21:30</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">An example of how the overnight drive usually goes. Your times shift with traffic, stops and the season.</p>
                        <a href="#leave-isha" className={`mt-4 ${textLink}`}>Plan an after-Isha departure →</a>
                    </div>
                    <ol className="lg:col-span-8">
                        {TIMELINE.map((t, i) => (
                            <li key={t.h} className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[9rem_1fr] gap-4 sm:gap-8 border-t border-gray-300 py-6 last:border-b">
                                <span className={`font-mono text-sm sm:text-base font-bold ${i === TIMELINE.length - 1 ? 'text-[#8A6A00]' : 'text-gray-500'}`}>{t.at}</span>
                                <div>
                                    <h3 className="font-serif text-2xl font-bold">{t.h}</h3>
                                    <p className="mt-2 text-gray-700 leading-relaxed">{t.d}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== ARRIVAL + ZIYARAT */}
            <section className="bg-white border-y border-gray-200">
                <div className="grid lg:grid-cols-2">
                    <div className="relative min-h-[320px] lg:min-h-[520px] bg-gray-200">
                        <Image src="/quba-mosque-madinah.webp" alt="Quba Mosque in Madinah, the first stop on most Ziyarat tours" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="px-5 sm:px-10 lg:px-16 py-12 lg:py-20 flex flex-col justify-center max-w-2xl">
                        <p className={`${kicker} text-[#8A6A00]`}>Once you arrive</p>
                        <h2 className={`mt-3 ${h2} text-gray-900`}>Add a Madinah Ziyarat tour</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Rest after the drive, then visit the historic sites of Madinah with a driver — Quba Mosque, Mount Uhud and the
                            Martyrs of Uhud and other historic sites, at your own pace.
                        </p>
                        <dl className="mt-6 grid grid-cols-2 max-w-sm border-y border-gray-200">
                            <div className="py-4"><dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">Toyota Camry</dt><dd className="font-serif text-2xl font-bold">{sar(ZIYARAT.sedan)}</dd></div>
                            <div className="py-4 pl-4 border-l border-gray-200"><dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">GMC Yukon</dt><dd className="font-serif text-2xl font-bold">{sar(ZIYARAT.gmc)}</dd></div>
                        </dl>
                        <div className="mt-6 flex flex-wrap gap-x-6">
                            <a href="#add-ziyarat" className={textLink}>Add it to my trip →</a>
                            <Link href="/services/madinah-ziyarat" className={textLink}>Ziyarat tour details</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== CAR / FLIGHT / BUS */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={`${kicker} text-[#8A6A00]`}>Compare</p>
                    <h2 className={`mt-3 ${h2} text-gray-900 max-w-3xl`}>Private car, flight or bus?</h2>
                    <p className="mt-4 max-w-2xl text-gray-700">There is no direct train between Riyadh and Madinah, so these are the three real choices.</p>
                    <div className="mt-8 overflow-x-auto">
                        <table className="w-full min-w-[720px] text-left">
                            <caption className="sr-only">Private car, flight and bus from Riyadh to Madinah compared</caption>
                            <thead className="text-[12px] uppercase tracking-[0.14em] text-gray-600">
                                <tr className="border-b-2 border-gray-900">
                                    <th scope="col" className="py-3 pr-4 font-bold"><span className="sr-only">Compare</span></th>
                                    <th scope="col" className="py-3 pr-4 font-bold text-gray-900 bg-brand-gold-pale px-3">Private car</th>
                                    <th scope="col" className="py-3 pr-4 font-bold px-3">Flight</th>
                                    <th scope="col" className="py-3 font-bold px-3">Bus</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARE.map(c => (
                                    <tr key={c.k} className="border-b border-gray-200">
                                        <th scope="row" className="py-4 pr-4 font-semibold">{c.k}</th>
                                        <td className="py-4 pr-4 px-3 bg-brand-gold-pale/60 text-gray-900">{c.car}</td>
                                        <td className="py-4 pr-4 px-3 text-gray-600">{c.fly}</td>
                                        <td className="py-4 px-3 text-gray-600">{c.bus}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES — 2×2 */}
            <section className="bg-white border-y border-gray-200 py-16 lg:py-24">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-[#8A6A00]`}>Vehicles</p>
                            <h2 className={`mt-3 ${h2} text-gray-900`}>A car you can sleep in for 850 km</h2>
                        </div>
                        <Link href="/fleet" className={textLink}>See the full fleet</Link>
                    </div>
                    <ul className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8">
                        {VEHICLES.map(v => (
                            <li key={v.name}>
                                <Link href={v.href} className="group grid grid-cols-[42%_1fr] gap-5 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg">
                                    <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                                        <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()}`} fill sizes="(min-width:768px) 20vw, 42vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                                    </span>
                                    <span>
                                        <span className="block font-serif text-2xl font-bold group-hover:underline underline-offset-4 decoration-brand-gold">{v.name}</span>
                                        <span className="block text-sm font-semibold uppercase tracking-[0.12em] text-gray-500">{v.kind} · {v.pax}</span>
                                        <span className="mt-2 block text-gray-700">{v.fit}</span>
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-sm text-gray-600">All quoted per vehicle for this route. Bigger groups: ask about the 17-seat Toyota Coaster.</p>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={`${kicker} text-[#8A6A00]`}>Questions</p>
                        <h2 className={`mt-3 ${h2} text-gray-900`}>Riyadh to Madinah taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-300 border-y border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 text-gray-700 leading-relaxed max-w-3xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-white border-t border-gray-200 py-14">
                <div className={wrap}>
                    <h2 className="font-serif text-2xl font-bold">Related routes</h2>
                    <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-gray-200">
                        {[
                            ['/routes/madinah-to-riyadh', 'Madinah to Riyadh', 'The return trip'],
                            ['/routes/riyadh-to-makkah', 'Riyadh to Makkah', 'Straight to Umrah'],
                            ['/routes/madinah-to-makkah', 'Madinah to Makkah', 'On to Makkah, with Miqat stop'],
                            ['/routes/riyadh-to-buraidah', 'Riyadh to Buraidah', 'Qassim only'],
                            ['/routes/riyadh-airport-to-madinah', 'Riyadh Airport to Madinah', 'Straight from your flight'],
                            ['/routes/riyadh-to-alula', 'Riyadh to AlUla', 'Heritage trip north-west'],
                            ['/services/madinah-ziyarat', 'Madinah Ziyarat', 'Holy sites tour'],
                            ['/locations/madinah', 'Taxi in Madinah', 'Rides around the city'],
                        ].map(([href, t, s]) => (
                            <li key={href} className="border-b border-gray-200">
                                <Link href={href} className="group block py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="block font-semibold group-hover:underline underline-offset-4 decoration-brand-gold">{t} →</span>
                                    <span className="block text-sm text-gray-600">{s}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="text-white py-14" style={{ backgroundColor: NIGHT }}>
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl font-bold">Ready for Madinah?</h2>
                        <p className="mt-2 text-white/75">Send your date, pickup and hotel. We confirm the car and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan my trip</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
