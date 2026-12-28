import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import IhramQuote from './IhramQuote';
import { FARES, sar } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/madinah-to-makkah';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to Makkah.');

const TITLE = 'Madinah to Makkah Taxi | Hotel to Hotel from SAR 400, Miqat Stop';
const DESCRIPTION =
    'Private taxi from your Madinah hotel or airport to your Makkah hotel. Stop at Miqat Dhul Hulayfah for Ihram, optional Badr visit. Camry SAR 400, GMC SAR 1,000.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈450 km, ≈4.5 h (route data). Camry 400 / GMC 1,000 direct and 500 / 1,200
   via Badr are owner-confirmed; Staria 550 is the existing site price. */

const FACTS = [['Distance', '≈ 450 km'], ['Driving', '≈ 4.5 hrs'], ['From', 'SAR 400']];

const ROAD = [
    { tag: 'Start', h: 'Your Madinah hotel', d: 'Pickup from your hotel near Masjid an-Nabawi, a home in Madinah, Madinah Airport (MED) or the Haramain train station. Bags go in the car — no transfers in between.' },
    { tag: 'Miqat', h: 'Masjid Dhul Hulayfah (Abyar Ali)', d: 'The Miqat for pilgrims coming from Madinah, roughly 10 km from Masjid an-Nabawi. The driver waits while you pray and enter Ihram. Many pilgrims leave the hotel already in Ihram clothing and make the intention here.' },
    { tag: 'Road', h: 'The highway south', d: 'Most of the trip is on the main Madinah–Makkah highway. Short stops for prayer, the toilet or a meal are fine — just ask the driver.' },
    { tag: 'Optional', h: 'A stop at Badr', d: 'Choose “Via Badr” to visit Badr, site of the Battle of Badr and the martyrs’ graveyard, on the way. It adds time and has its own price.', id: 'badr' },
    { tag: 'Arrive', h: 'Your Makkah hotel', d: 'Drop-off at your hotel, or at the closest point cars are allowed to reach when roads around the Haram are closed to traffic.' },
];

const PREP = [
    { h: 'Umrah permit', d: 'Umrah needs a permit booked in the Nusuk app. Check your slot before you set your departure time so you arrive with time to spare.' },
    { h: 'Ihram before the Miqat', d: 'Put on Ihram clothing at the hotel or at Dhul Hulayfah. The Miqat stop is included when you tick it in the form. For the rulings themselves, follow your scholar or group leader.' },
    { h: 'Makkah is for Muslims only', d: 'Non-Muslims cannot enter the city of Makkah. If someone in your party is not Muslim, tell us and we will plan the trip differently.' },
    { h: 'Luggage and Zamzam', d: 'Tell us how many suitcases you have, including shopping from Madinah. A sedan fits about two large cases; the Staria and GMC take far more.' },
];

const COMPARE = [
    { k: 'Door to door', car: 'Hotel to hotel, with your bags', train: 'Station to station; taxis needed at both ends' },
    { k: 'Miqat stop', car: 'Stops at Dhul Hulayfah for Ihram', train: 'No stop — enter Ihram before boarding' },
    { k: 'Timing', car: 'Leave when you are ready', train: 'Fixed departures; seats can sell out in season' },
    { k: 'Travel time', car: 'About 4.5 hours on the road', train: 'Faster on the train itself' },
    { k: 'Price', car: 'One price for the whole car', train: 'Paid per person' },
    { k: 'Best for', car: 'Families, elderly travellers, lots of luggage', train: 'Solo travellers with light bags' },
];

const FAQS = [
    { q: 'How much is a taxi from Madinah to Makkah?', a: 'Hotel to hotel, a Toyota Camry starts from SAR 400 and a GMC Yukon from SAR 1,000. The Hyundai Staria family van is SAR 550. Prices are per vehicle, not per person. Hiace and Coaster groups are quoted on request.' },
    { q: 'How long does the drive take?', a: 'About 4.5 hours for roughly 450 km, plus the Miqat stop and any breaks. A detour to Badr adds extra time.' },
    { q: 'Will the driver stop at the Miqat for Ihram?', a: 'Yes. Pilgrims travelling from Madinah to Makkah for Umrah stop at Masjid Dhul Hulayfah (Abyar Ali), about 10 km from Masjid an-Nabawi. The driver waits while you pray and make your intention. Tick the Miqat box in the form so it is in your booking.' },
    { q: 'Can I visit Badr on the way?', a: 'Yes. Choose “Via Badr” in the form. Via Badr starts from SAR 500 in a Camry and SAR 1,200 in a GMC Yukon. Tell us how long you would like to stay there.' },
    { q: 'Can you pick me up from Madinah Airport?', a: 'Yes. Choose Madinah Airport (MED) as the pickup and add your flight number or landing time in the notes. The Miqat is on the way.' },
    { q: 'Where exactly will I be dropped in Makkah?', a: 'At your hotel entrance where traffic allows. Some roads near the Haram close to cars at busy times; then the driver takes you to the nearest permitted point.' },
    { q: 'Taxi or Haramain train — which is better?', a: 'The train is faster and suits solo travellers with little luggage. A private car is door to door, stops at the Miqat, carries all your bags and costs one price for the whole family.' },
    { q: 'Can non-Muslims travel to Makkah?', a: 'No. Entry to the city of Makkah is for Muslims only. If anyone in your group is not Muslim, contact us before booking.' },
    { q: 'Do you go the other way, Makkah to Madinah?', a: 'Yes — see the Makkah to Madinah route. Prices are the same in both directions.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

const RELATED = [
    { href: '/routes/makkah-to-madinah', t: 'Makkah to Madinah', s: 'The return journey' },
    { href: '/routes/madinah-to-badr', t: 'Madinah to Badr', s: 'A day trip to Badr' },
    { href: '/routes/madinah-airport-to-makkah', t: 'Madinah Airport to Makkah', s: 'Straight from your flight' },
    { href: '/routes/madinah-airport-to-madinah-hotel', t: 'Madinah Airport to hotel', s: 'Arriving in Madinah first' },
    { href: '/routes/makkah-to-jeddah-airport', t: 'Makkah to Jeddah Airport', s: 'Your flight home' },
    { href: '/services/madinah-ziyarat', t: 'Madinah Ziyarat', s: 'Visit the holy sites' },
    { href: '/services/badr-ziyarat-tour', t: 'Badr Ziyarat tour', s: 'Badr as its own trip' },
    { href: '/locations/makkah', t: 'Taxi in Makkah', s: 'Rides around Makkah' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Madinah to Makkah private taxi',
        description: 'Private hotel-to-hotel transfers from Madinah to Makkah with a stop at Miqat Dhul Hulayfah, and an optional visit to Badr.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Madinah' }, { '@type': 'City', name: 'Makkah' }],
        offers: FARES.filter(f => f.direct).map(f => ({
            '@type': 'Offer',
            name: `${f.name} — Madinah to Makkah`,
            priceSpecification: { '@type': 'PriceSpecification', minPrice: f.direct, priceCurrency: 'SAR' },
        })),
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#8A6A00]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const line = 'border-[#DCD3C2]';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-gray-900 underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnDark = 'inline-flex items-center justify-center min-h-[48px] rounded-full bg-gray-900 px-6 font-semibold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-full bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function MadinahToMakkahPage() {
    return (
        <div className="bg-[#FAF7F0] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — ivory, framed photo + fare slip */}
            <section className={`border-b ${line}`}>
                <div className={`${wrap} pt-6 pb-12 lg:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-gray-900 underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Madinah to Makkah</li>
                        </ol>
                    </nav>

                    <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                        <div className="lg:col-span-7">
                            <p className={kicker}>Madinah → Miqat → Makkah</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                                Madinah to Makkah Taxi — Your Umrah Journey, Hotel to Hotel
                            </h1>
                            <p className="mt-6 max-w-2xl text-lg text-gray-700 leading-relaxed">
                                A private car with your own driver from your Madinah hotel to your Makkah hotel. We stop at Miqat Dhul Hulayfah
                                so you can enter Ihram, and can visit Badr on the way. One price for the whole vehicle.
                            </p>
                            <dl className={`mt-8 grid grid-cols-3 border-y ${line} max-w-xl`}>
                                {FACTS.map(([k, v], i) => (
                                    <div key={k} className={`flex flex-col-reverse py-4 ${i ? `pl-4 border-l ${line}` : ''}`}>
                                        <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">{k}</dt>
                                        <dd className="font-serif text-xl sm:text-2xl font-bold leading-tight">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <a href="#quote" className={btnDark}>Get my quote</a>
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="relative mb-10">
                                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] border-[10px] border-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] bg-gray-200">
                                    <Image src="/masjid-nabawi-madinah.webp" alt="Masjid an-Nabawi in Madinah at sunset" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                                </div>
                                <div className={`absolute -bottom-8 left-4 right-4 sm:right-auto sm:-left-6 sm:w-72 rounded-2xl bg-white border ${line} p-5 shadow-lg`}>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">Hotel to hotel, per car</p>
                                    <ul className="mt-3 space-y-2">
                                        {FARES.filter(f => f.direct).map(f => (
                                            <li key={f.value} className="flex items-baseline justify-between gap-3">
                                                <span className="text-sm text-gray-700">{f.name}</span>
                                                <span className="font-serif text-lg font-bold">{sar(f.direct!)}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== THE PILGRIM'S ROAD */}
            <section className="py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4 lg:sticky lg:top-24 self-start">
                        <p className={kicker}>The road</p>
                        <h2 className={`mt-3 ${h2}`}>What happens between the two Harams</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            From pickup to drop-off, in order. The Miqat stop is part of every Umrah booking; Badr only if you choose it.
                        </p>
                    </div>
                    <ol className="lg:col-span-8 relative">
                        <div aria-hidden="true" className="absolute left-[19px] top-3 bottom-3 w-px bg-[#DCD3C2]" />
                        {ROAD.map((r, i) => (
                            <li key={r.h} id={r.id} className="relative pl-14 pb-10 last:pb-0 scroll-mt-24">
                                <span aria-hidden="true" className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border-2 font-serif font-bold ${r.tag === 'Optional' ? 'border-dashed border-gray-400 bg-[#FAF7F0] text-gray-500' : 'border-gray-900 bg-white text-gray-900'}`}>
                                    {i + 1}
                                </span>
                                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8A6A00]">{r.tag}</p>
                                <h3 className="mt-1 font-serif text-2xl font-bold">{r.h}</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed max-w-2xl">{r.d}</p>
                                {r.tag === 'Optional' && (
                                    <a href="#via-badr" className={textLink}>Quote me via Badr →</a>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== FARES + QUOTE */}
            <section className={`bg-white border-y ${line} py-16 lg:py-24`}>
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-14`}>
                    <div className="lg:col-span-6">
                        <p className={kicker}>Fares</p>
                        <h2 className={`mt-3 ${h2}`}>Direct or via Badr — one price per car</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Starting prices from a central Madinah hotel to a central Makkah hotel, Miqat stop included. Not per person.
                        </p>
                        <div className={`mt-8 overflow-x-auto rounded-2xl border ${line}`}>
                            <table className="w-full min-w-[460px] text-left">
                                <caption className="sr-only">Madinah to Makkah taxi prices by vehicle</caption>
                                <thead className="bg-[#EFE8DA] text-[12px] uppercase tracking-[0.14em] text-gray-600">
                                    <tr>
                                        <th scope="col" className="px-4 py-3 font-bold">Vehicle</th>
                                        <th scope="col" className="px-4 py-3 font-bold">Seats</th>
                                        <th scope="col" className="px-4 py-3 font-bold">Direct</th>
                                        <th scope="col" className="px-4 py-3 font-bold">Via Badr</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {FARES.map((f, i) => (
                                        <tr key={f.value} className={`border-t ${line}`}>
                                            <th scope="row" className="px-4 py-3">
                                                <a href={`#veh-${i}`} className="font-semibold underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-gray-900">{f.name}</a>
                                                <span className="block text-xs font-normal text-gray-500">{f.kind}</span>
                                            </th>
                                            <td className="px-4 py-3 text-gray-700">{f.pax}</td>
                                            <td className="px-4 py-3 font-serif text-lg font-bold">{f.direct ? sar(f.direct) : <span className="font-sans text-sm font-semibold text-gray-500">On quote</span>}</td>
                                            <td className="px-4 py-3 font-serif text-lg font-bold">{f.badr ? sar(f.badr) : <span className="font-sans text-sm font-semibold text-gray-500">On quote</span>}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-4 text-sm text-gray-600">
                            Pickups outside central Madinah, extra stops or long waits are added to the quote. You get the full price on WhatsApp before you book.
                        </p>

                        <div className="mt-12">
                            <h3 className="font-serif text-2xl font-bold">Before you leave Madinah</h3>
                            <ul className="mt-5 grid sm:grid-cols-2 gap-5">
                                {PREP.map(p => (
                                    <li key={p.h} className={`rounded-2xl border ${line} bg-[#FAF7F0] p-5`}>
                                        <p className="font-semibold">{p.h}</p>
                                        <p className="mt-2 text-sm text-gray-700 leading-relaxed">{p.d}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <div id="quote" className={`lg:sticky lg:top-24 scroll-mt-24 rounded-3xl border ${line} bg-[#FAF7F0] p-5 sm:p-8`}>
                            <p className={kicker}>Your quote</p>
                            <h2 className="mt-2 font-serif text-3xl font-bold">Plan the trip to Makkah</h2>
                            <p className="mt-2 text-sm text-gray-600">Takes a minute. We reply on WhatsApp with the confirmed price.</p>
                            <div className="mt-6">
                                <IhramQuote />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Vehicles</p>
                    <h2 className={`mt-3 ${h2} max-w-2xl`}>Pick the car for your family and your luggage</h2>
                    <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
                        {FARES.map((f, i) => (
                            <li key={f.value} className={`flex flex-col rounded-2xl bg-white border ${line} overflow-hidden`}>
                                <div className="relative aspect-[4/3] bg-[#EFE8DA]">
                                    <Image src={f.img} alt={`${f.name} ${f.kind.toLowerCase()}`} fill sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="flex flex-1 flex-col p-5">
                                    <h3 className="font-serif text-xl font-bold">{f.name}</h3>
                                    <p className="text-sm text-gray-600">{f.kind} · up to {f.pax} people · {f.bags}</p>
                                    <p className="mt-3 font-semibold">{f.direct ? `From ${sar(f.direct)}` : 'Price on quote'}</p>
                                    <a href={`#veh-${i}`} className={`mt-auto pt-2 ${textLink}`}>Quote this car →</a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== CAR VS TRAIN */}
            <section className={`bg-white border-y ${line} py-16 lg:py-24`}>
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Car or train</p>
                        <h2 className={`mt-3 ${h2}`}>Private car vs the Haramain train</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            The train is quick. The car is easier when you have family, elderly parents, a lot of luggage or want to stop at the Miqat.
                        </p>
                    </div>
                    <div className="lg:col-span-8 overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left">
                            <caption className="sr-only">Private car compared with the Haramain train from Madinah to Makkah</caption>
                            <thead className="text-[12px] uppercase tracking-[0.14em] text-gray-600">
                                <tr className={`border-b-2 border-gray-900`}>
                                    <th scope="col" className="py-3 pr-4 font-bold">&nbsp;</th>
                                    <th scope="col" className="py-3 pr-4 font-bold text-gray-900">Private car</th>
                                    <th scope="col" className="py-3 font-bold">Haramain train</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARE.map(c => (
                                    <tr key={c.k} className={`border-b ${line}`}>
                                        <th scope="row" className="py-4 pr-4 font-semibold">{c.k}</th>
                                        <td className="py-4 pr-4 text-gray-900">{c.car}</td>
                                        <td className="py-4 text-gray-600">{c.train}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Madinah to Makkah taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className={`lg:col-span-8 divide-y divide-[#DCD3C2] border-y ${line}`}>
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="text-2xl leading-none text-gray-500 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 text-gray-700 leading-relaxed max-w-3xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className={`bg-white border-t ${line} py-16`}>
                <div className={wrap}>
                    <h2 className="font-serif text-2xl font-bold">More trips around your Umrah</h2>
                    <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {RELATED.map(r => (
                            <li key={r.href}>
                                <Link href={r.href} className={`block h-full rounded-2xl border ${line} p-5 hover:border-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold`}>
                                    <span className="block font-semibold">{r.t} →</span>
                                    <span className="mt-1 block text-sm text-gray-600">{r.s}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-gray-900 text-white py-16">
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-8`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold">Ready for Makkah?</h2>
                        <p className="mt-3 text-white/75">Send your hotel names and date. We confirm the car and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#quote" className="inline-flex items-center justify-center min-h-[48px] rounded-full bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Get my quote</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
