import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TabukPlanner from './TabukPlanner';
import { ROADS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/makkah-to-tabuk';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Makkah to Tabuk.');

const TITLE = 'Makkah to Tabuk Taxi | Private Car via Madinah or the Red Sea Coast';
const DESCRIPTION =
    'Private taxi from your Makkah hotel to Tabuk, about 1,050–1,100 km via Madinah. Break or stay overnight in Madinah, or take the coast road. Quoted per car.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const OLIVE = '#2E3B24';
const FACTS = [['Distance', '≈ 1,075 km'], ['Driving', '11–12 hrs'], ['Price', 'Per car, on quote']];
const RULER = [
    { km: '0', at: 'Makkah', pos: '92%' },
    { km: '≈ 450', at: 'Madinah', pos: '55%' },
    { km: '≈ 1,075', at: 'Tabuk', pos: '6%' },
];

const PLAN_TIPS = [
    { h: 'Leave early', d: 'An early-morning start puts most of the drive in daylight and gets you to Tabuk in the evening. Set the time in the planner to see an arrival estimate.' },
    { h: 'Break the drive', d: 'Expect stops every two to three hours for prayer, food and a stretch. They are part of the plan, not an extra.' },
    { h: 'Or split it in Madinah', d: 'Madinah is about 4.5 hours from Makkah — a natural place to pray at Masjid an-Nabawi and stay the night before the last 6–7 hours north.' },
    { h: 'Ask about a second driver', d: 'For a one-day trip this long you can ask for a second driver. Whether one is available is confirmed with your quote.' },
    { h: 'Pack for the north', d: 'Tabuk sits high and inland; winter evenings are much colder than in Makkah. Keep a jacket in the car, not at the bottom of a suitcase.' },
    { h: 'Say what you carry', d: 'Tell us the number of suitcases and anything bulky. For a family with Umrah luggage, a Staria or GMC is usually more comfortable than a sedan.' },
];

const COMPARE = [
    { k: 'Door to door', car: 'Makkah hotel to your Tabuk address', fly: 'Makkah has no airport: drive to Jeddah (KAIA) first, then a taxi from Tabuk Airport' },
    { k: 'Total time', car: 'About 12–14 hours with breaks', fly: 'Shorter flight, but add the Jeddah transfer, check-in and waiting' },
    { k: 'Luggage', car: 'All your bags in the car, no baggage limits to pay for', fly: 'Airline allowance and excess-baggage fees' },
    { k: 'Stops', car: 'Madinah, Yanbu or anywhere on the way', fly: 'None' },
    { k: 'Price', car: 'One price for the whole vehicle', fly: 'Per ticket, per person' },
    { k: 'Best for', car: 'Families, groups, lots of luggage, a Madinah visit', fly: 'Solo travellers short on time' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: '2 large cases', fit: 'One to three adults', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', pax: 7, bags: '≈ 5 cases', fit: 'Families who want room to rest', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', pax: 7, bags: '≈ 5–6 cases', fit: 'The most comfortable long haul', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 11, bags: 'Depends on group', fit: 'Larger families and work crews', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const AROUND = [
    { href: '/locations/tabuk', t: 'Taxi in Tabuk', s: 'Rides around the city' },
    { href: '/services/tabuk-airport-transfer', t: 'Tabuk Airport transfer', s: 'To and from TUU' },
    { href: '/routes/tabuk-to-neom', t: 'Tabuk to NEOM', s: 'North-west to the coast' },
    { href: '/routes/tabuk-to-alula', t: 'Tabuk to AlUla', s: 'Heritage sites to the south' },
    { href: '/routes/tabuk-to-haql', t: 'Tabuk to Haql', s: 'The Gulf of Aqaba' },
    { href: '/services/tabuk-wadi-disah-tour', t: 'Wadi Disah tour', s: 'Canyons and palms' },
];

const FAQS = [
    { q: 'How far is Tabuk from Makkah by road?', a: 'About 1,050–1,100 km on the inland road via Madinah: roughly 450 km from Makkah to Madinah, then 620–630 km on to Tabuk. The coastal road through Jeddah, Yanbu, Al Wajh and Duba is longer, at about 1,300 km.' },
    { q: 'How long does a taxi from Makkah to Tabuk take?', a: 'About 11–12 hours of driving via Madinah, so 12–14 hours door to door with prayer and rest stops. The coastal road takes about 13–14 hours of driving.' },
    { q: 'How much is a taxi from Makkah to Tabuk?', a: 'It is quoted per vehicle, not per person, based on the vehicle, the road, any overnight stop and the exact pickup and drop-off. Send your details and we confirm the full price on WhatsApp before you book.' },
    { q: 'Can we stop in Madinah or stay the night there?', a: 'Yes. Madinah is on the inland road, about 4.5 hours from Makkah. You can stop to pray at Masjid an-Nabawi or stay overnight and continue the next day — choose it in the planner so it is in the quote.' },
    { q: 'Is there a second driver on such a long trip?', a: 'You can ask for one. Availability is confirmed with the quote. Splitting the trip with a night in Madinah is the other way to keep the drive comfortable.' },
    { q: 'Is it better to fly from Makkah to Tabuk?', a: 'Makkah has no airport, so flying means getting to Jeddah airport first and taking a taxi in Tabuk at the other end. Flying is faster for one person with light bags; a private car is door to door and usually easier for families and lots of luggage.' },
    { q: 'Can you drop us at Tabuk Airport, a base gate or NEOM?', a: 'Yes. Choose Tabuk Airport (TUU), a base or compound gate, or Duba, Haql and the NEOM area. Entry beyond a controlled gate depends on your own pass.' },
    { q: 'Do you drive from Tabuk back to Makkah?', a: 'Yes — see the Tabuk to Makkah route, or tell us your return date when you book this trip.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Makkah to Tabuk private taxi',
        description: 'Long-distance private car with driver from Makkah to Tabuk, via Madinah or the Red Sea coast road, with optional overnight stop.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Makkah' }, { '@type': 'City', name: 'Madinah' }, { '@type': 'City', name: 'Tabuk' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://haramtaxiservice.com/routes' },
            { '@type': 'ListItem', position: 3, name: 'Makkah to Tabuk', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#5B6B45]';
const h2 = 'font-display text-3xl md:text-[2.5rem] font-bold leading-[1.08] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#2E3B24] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#2E3B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-lg bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function MakkahToTabukPage() {
    return (
        <div className="bg-[#F7F8F3] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — text + vertical distance ruler over the Makkah photo */}
            <section className="text-white" style={{ backgroundColor: OLIVE }}>
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-12`}>
                    <div className="lg:col-span-7 pt-6 pb-12 lg:pb-20">
                        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                            <ol className="flex flex-wrap items-center gap-2">
                                <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                                <li aria-hidden="true">/</li>
                                <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-white font-medium">Makkah to Tabuk</li>
                            </ol>
                        </nav>
                        <p className="mt-12 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Long-distance · Hejaz to the north-west</p>
                        <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                            Makkah to Tabuk Taxi — One Car, All the Way North
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
                            A private car with your own driver from your Makkah hotel to your door in Tabuk. Go inland via Madinah — with a
                            break or a night there — or up the Red Sea coast. One price for the whole vehicle, agreed before you leave.
                        </p>
                        <dl className="mt-8 grid grid-cols-3 border-y border-white/20 max-w-xl">
                            {FACTS.map(([k, v], i) => (
                                <div key={k} className={`flex flex-col-reverse py-4 ${i ? 'pl-4 border-l border-white/20' : ''}`}>
                                    <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">{k}</dt>
                                    <dd className="font-display text-lg sm:text-2xl font-bold leading-tight">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan my trip</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                            <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Call</a>
                        </div>
                    </div>
                    <div className="lg:col-span-5 relative min-h-[360px] lg:min-h-0 -mx-4 sm:mx-0">
                        <Image src="/makkah-haram-night-view.webp" alt="Masjid al-Haram in Makkah at night, where the journey starts" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
                        <div className="absolute inset-y-6 left-8 sm:left-10">
                            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-brand-gold" />
                            <ol aria-label="Distance from Makkah" className="h-full">
                                {RULER.map(r => (
                                    <li key={r.at} className="absolute left-0 -translate-y-1/2 flex items-center gap-3" style={{ top: r.pos }}>
                                        <span aria-hidden="true" className="-ml-[6px] h-4 w-4 rounded-full border-[3px] border-brand-gold bg-[#2E3B24]" />
                                        <span>
                                            <span className="block font-display text-xl font-bold">{r.at}</span>
                                            <span className="block text-sm text-white/80">{r.km} km</span>
                                        </span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== TWO ROADS */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Choose your road</p>
                    <h2 className={`mt-3 ${h2} max-w-3xl`}>Two ways from Makkah to Tabuk</h2>
                    <div className="mt-10 grid md:grid-cols-2 border-t-2 border-[#2E3B24]">
                        {ROADS.map((r, i) => (
                            <article key={r.key} id={`road-${r.key}-info`} className={`pt-8 pb-4 ${i ? 'md:pl-10 md:border-l border-[#CFD5C3] mt-8 md:mt-0' : 'md:pr-10'}`}>
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5B6B45]">{i ? 'Option B' : 'Option A · most chosen'}</p>
                                <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold">{r.name}</h3>
                                <p className="mt-1 text-gray-600">{r.via}</p>
                                <p className="mt-4 font-display text-xl font-bold text-[#2E3B24]">{r.km} · {r.drive[0]}–{r.drive[1]} h driving</p>
                                <ol className="mt-6 space-y-0">
                                    {r.stops.map((s, j) => (
                                        <li key={s} className="relative pl-8 pb-5 last:pb-0">
                                            {j < r.stops.length - 1 && <span aria-hidden="true" className="absolute left-[7px] top-4 bottom-0 w-px bg-[#9AA68A]" />}
                                            <span aria-hidden="true" className={`absolute left-0 top-1 h-[15px] w-[15px] rounded-full border-2 ${j === 0 || j === r.stops.length - 1 ? 'border-[#2E3B24] bg-[#2E3B24]' : 'border-[#9AA68A] bg-[#F7F8F3]'}`} />
                                            <span className="text-gray-800">{s}</span>
                                        </li>
                                    ))}
                                </ol>
                                <p className="mt-6 text-gray-700 leading-relaxed">{r.good}</p>
                                <a href={`#road-${r.key}`} className={`mt-2 ${textLink}`}>Plan this road →</a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== PLANNER */}
            <section id="plan" className="scroll-mt-20 bg-white border-y border-[#E3E7DA] py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-14`}>
                    <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
                        <p className={kicker}>Trip planner</p>
                        <h2 className={`mt-3 ${h2}`}>Plan the drive to Tabuk</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Choose the road, your departure time and whether you want a night on the way. You get an arrival estimate
                            straight away, and the full price for the vehicle on WhatsApp.
                        </p>
                        <ul className="mt-6 space-y-2 text-sm text-gray-700">
                            <li>• Price is for the whole car, not per person</li>
                            <li>• Card payments accepted</li>
                            <li>• English-speaking drivers available</li>
                        </ul>
                        <a href="#stay-madinah" className={`mt-4 ${textLink}`}>Add a night in Madinah</a>
                    </div>
                    <div className="lg:col-span-8 rounded-xl border border-[#E3E7DA] bg-[#F7F8F3] p-5 sm:p-8">
                        <TabukPlanner />
                    </div>
                </div>
            </section>

            {/* ============================== PLANNING A LONG DRIVE */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Before you go</p>
                    <h2 className={`mt-3 ${h2} max-w-3xl`}>Making a 12-hour drive easy</h2>
                    <ol className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
                        {PLAN_TIPS.map((t, i) => (
                            <li key={t.h}>
                                <span aria-hidden="true" className="block font-display text-5xl font-bold text-[#CFD5C3]">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="mt-2 text-lg font-bold">{t.h}</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed">{t.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== CAR VS FLIGHT */}
            <section className="text-white py-16 lg:py-24" style={{ backgroundColor: OLIVE }}>
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Car or plane</p>
                        <h2 className="mt-3 font-display text-3xl md:text-[2.5rem] font-bold leading-[1.08]">Private car vs flying to Tabuk</h2>
                        <p className="mt-4 text-white/75 leading-relaxed">
                            There is no airport in Makkah. Flights to Tabuk leave from Jeddah, so a flight is really three trips in one.
                        </p>
                        <Link href="/routes/makkah-to-jeddah-airport" className="mt-4 inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Flying? Book Makkah → Jeddah Airport</Link>
                    </div>
                    <div className="lg:col-span-8 overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left">
                            <caption className="sr-only">Private car compared with flying from Makkah to Tabuk</caption>
                            <thead className="text-[12px] uppercase tracking-[0.14em] text-white/60">
                                <tr className="border-b-2 border-brand-gold">
                                    <th scope="col" className="py-3 pr-4 font-bold"><span className="sr-only">Compare</span></th>
                                    <th scope="col" className="py-3 pr-4 font-bold text-white">Private car</th>
                                    <th scope="col" className="py-3 font-bold">Flight via Jeddah</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARE.map(c => (
                                    <tr key={c.k} className="border-b border-white/15">
                                        <th scope="row" className="py-4 pr-4 font-semibold">{c.k}</th>
                                        <td className="py-4 pr-4">{c.car}</td>
                                        <td className="py-4 text-white/70">{c.fly}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES — table with thumbnails */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={kicker}>Vehicles</p>
                            <h2 className={`mt-3 ${h2}`}>Which car for a day on the road?</h2>
                        </div>
                        <Link href="/fleet" className={textLink}>See the full fleet</Link>
                    </div>
                    <ul className="mt-8 divide-y divide-[#E3E7DA] border-y border-[#E3E7DA]">
                        {VEHICLES.map(v => (
                            <li key={v.name}>
                                <Link href={v.href} className="group grid grid-cols-[96px_1fr] sm:grid-cols-[140px_1.2fr_1fr_1fr] items-center gap-4 sm:gap-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="relative block aspect-[4/3] overflow-hidden rounded-md bg-[#E3E7DA]">
                                        <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()}`} fill sizes="140px" className="object-cover" />
                                    </span>
                                    <span>
                                        <span className="block text-lg font-bold group-hover:text-[#2E3B24] group-hover:underline underline-offset-4">{v.name}</span>
                                        <span className="block text-sm text-gray-600">{v.kind}</span>
                                        <span className="sm:hidden mt-1 block text-sm text-gray-700">Up to {v.pax} · {v.bags}</span>
                                    </span>
                                    <span className="hidden sm:block text-gray-700">Up to {v.pax} people<br /><span className="text-sm text-gray-500">{v.bags}</span></span>
                                    <span className="hidden sm:block text-gray-700">{v.fit}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-600">All quoted per vehicle for this route. Bigger groups: ask about the 17-seat Toyota Coaster.</p>
                </div>
            </section>

            {/* ============================== AROUND TABUK */}
            <section className="bg-white border-y border-[#E3E7DA] py-16">
                <div className={wrap}>
                    <p className={kicker}>Once you are in Tabuk</p>
                    <h2 className={`mt-3 ${h2}`}>Onward trips in Tabuk Region</h2>
                    <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E3E7DA]">
                        {AROUND.map(a => (
                            <li key={a.href} className="border-b border-r border-[#E3E7DA]">
                                <Link href={a.href} className="group block p-6 h-full hover:bg-[#F7F8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className="block font-bold group-hover:text-[#2E3B24]">{a.t} →</span>
                                    <span className="mt-1 block text-sm text-gray-600">{a.s}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Makkah to Tabuk taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-[#E3E7DA] border-y border-[#E3E7DA]">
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

            {/* ============================== RELATED + CTA */}
            <section className="bg-white border-t border-[#E3E7DA] py-14">
                <div className={wrap}>
                    <h2 className="font-display text-2xl font-bold">Related routes</h2>
                    <ul className="mt-6 flex flex-wrap gap-3">
                        {[
                            ['/routes/tabuk-to-makkah', 'Tabuk to Makkah'],
                            ['/routes/madinah-to-tabuk', 'Madinah to Tabuk'],
                            ['/routes/jeddah-to-tabuk', 'Jeddah to Tabuk'],
                            ['/routes/makkah-to-madinah', 'Makkah to Madinah'],
                            ['/routes/makkah-to-yanbu', 'Makkah to Yanbu'],
                            ['/routes/riyadh-to-tabuk', 'Riyadh to Tabuk'],
                        ].map(([href, t]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#CFD5C3] px-4 text-sm font-semibold hover:border-[#2E3B24] hover:text-[#2E3B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
            <section className="text-white py-14" style={{ backgroundColor: OLIVE }}>
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="font-display text-3xl font-bold">Heading north to Tabuk?</h2>
                        <p className="mt-2 text-white/75">Send the date, your Makkah hotel and how many are travelling. We confirm the car and the full price on WhatsApp.</p>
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
