import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import NorthboundQuote from './NorthboundQuote';
import { HAIL_DROPS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-hail';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Hail.');

const TITLE = 'Riyadh to Hail Taxi | Private Car, Door to Door (≈630 km)';
const DESCRIPTION =
    'Private taxi from Riyadh or RUH Airport to Hail city, Hail Airport or Jubbah. About 620–640 km, around 6 hours driving. Price per car on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈620–640 km, ≈6 h driving, north via the Qassim highway and Buraidah.
   No confirmed price for this route — reference only to Riyadh–Buraidah
   (from SAR 550 / 1,200), which is on the way. */

const ROAD = [
    { km: '0', place: 'Riyadh', note: 'Pickup from your home, hotel, office or King Khalid International Airport (RUH).' },
    { km: '≈ 330', place: 'Buraidah, Qassim', note: 'Roughly halfway. A natural place for a meal, fuel and prayer — or a planned stop if you have business here.' },
    { km: '≈ 630', place: 'Hail', note: 'Drop at your address in Hail city, a hotel, Hail Airport (HAS) — or onward to Jubbah.' },
];

const DROPS = [
    { h: 'Hail city', d: 'Homes, offices, government buildings and the old town around the city centre.' },
    { h: 'Hail Airport (HAS)', d: 'Share your flight time and we plan the departure from Riyadh with a safe margin.' },
    { h: 'Jubbah', d: 'Home of the UNESCO-listed rock art, about 100 km beyond Hail city. Quoted as part of your trip.' },
    { h: 'Hotel in Hail', d: 'Send the hotel name or a location pin and the driver drops you at the entrance.' },
    { h: 'Hospital or clinic in Hail', d: 'For appointments — tell us the time so you arrive with room to spare.' },
];

const COMPARE = [
    {
        h: 'Private car',
        best: 'Families, luggage, door to door, your own timing',
        points: ['Leaves when you choose, from your address', 'Stops for prayer, meals and rest on request', 'One price for the whole car — not per seat', 'Goes beyond the city, e.g. to Jubbah'],
    },
    {
        h: 'Train',
        best: 'Solo travellers on a budget',
        points: ['Saudi Arabia Railways (SAR) runs passenger services from Riyadh that stop in Hail', 'Fixed timetable — check sar.com.sa for times and fares', 'You still need a ride to and from both stations'],
    },
    {
        h: 'Flight',
        best: 'When time matters most',
        points: ['Domestic flights connect RUH and Hail Airport (HAS)', 'Add check-in, security and airport transfers at both ends', 'Baggage allowance depends on your ticket'],
    },
];

const PLAN = [
    ['Leave early', 'Allow about 6 hours of driving plus one or two stops — most people plan for 7 hours door to door. Morning departures arrive in Hail in daylight.'],
    ['Pack for the weather', 'Hail sits higher than Riyadh, and winter evenings there can feel noticeably colder. In summer, expect strong heat at midday stops.'],
    ['Tell us about stops', 'A short break is normal on a trip this long. If you need a planned stop — for example in Buraidah — choose it in the form so it is in the quote.'],
    ['Share a location pin', 'For homes, farms or compounds outside the centre of Hail, a pin saves time on arrival.'],
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: '2–3 cases', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry', fit: 'Couples and small families with light luggage.' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', pax: 7, bags: '≈ 5–6 cases', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon', fit: 'More room on a 6-hour drive; good for families.' },
    { name: 'Hyundai Staria', kind: 'Family van', pax: 7, bags: '≈ 5–6 cases', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria', fit: 'Easy access and space for children and bags.' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 11, bags: 'Plenty', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace', fit: 'Larger groups travelling together.' },
];

const FAQS = [
    { q: 'How far is Hail from Riyadh by road?', a: 'About 620–640 km, depending on where you start in Riyadh and where you are going in Hail. The usual route heads north on the Qassim highway through Buraidah and on to Hail.' },
    { q: 'How long does a taxi from Riyadh to Hail take?', a: 'Around 6 hours of driving. With one or two short stops, plan for about 7 hours door to door.' },
    { q: 'How much is a taxi from Riyadh to Hail?', a: 'Riyadh to Hail is quoted per vehicle, not per person, based on your pickup, drop-off, vehicle and any stops. For reference, Riyadh to Buraidah — the halfway point — starts from SAR 550 in a Toyota Camry and SAR 1,200 in a GMC Yukon. Send your details and we confirm the full price on WhatsApp before you book.' },
    { q: 'Can you pick me up at Riyadh airport (RUH)?', a: 'Yes. Choose King Khalid International Airport as the pickup and add your flight number or landing time in the notes so we can plan the pickup.' },
    { q: 'Can I stop in Buraidah or Qassim on the way?', a: 'Yes. Short breaks for prayer, food and rest are normal. For a longer planned stop, choose “One way with a stop in Buraidah” and tell us how long you need.' },
    { q: 'Do you go to Jubbah?', a: 'Yes. Jubbah is about 100 km beyond Hail city. Choose it as the drop-off and it is included in your quote.' },
    { q: 'Is the train or a flight better than a taxi?', a: 'For one person travelling light, the train is usually the cheapest option and a flight is the fastest. A private car makes more sense for families, groups, heavy luggage, or when you want to go door to door on your own schedule.' },
    { q: 'Can I book a return trip from Hail to Riyadh?', a: 'Yes. Choose “Return on another day” and add the return date. You can also see our Hail to Riyadh route.' },
    { q: 'Do drivers speak English, and can I pay by card?', a: 'English-speaking drivers are available — mention it when you book. Card payments are accepted; payment details are confirmed with your booking.' },
    { q: 'Do you have child seats?', a: 'Child seats are subject to availability. Add it in the notes and we confirm with your quote.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Hail private taxi',
        description: 'Private intercity transfers from Riyadh and King Khalid International Airport to Hail city, Hail Airport and Jubbah.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Hail' }],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const rust = 'text-[#6B2D17]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#6B2D17] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#6B2D17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhToHailPage() {
    return (
        <div className="bg-[#F6EEE2] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — the road north + quote card */}
            <section className="relative overflow-hidden">
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-full lg:w-[62%] bg-[#6B2D17]" />
                <div className={`${wrap} relative pt-6 pb-14 lg:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/65">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh to Hail</li>
                        </ol>
                    </nav>

                    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14 items-start">
                        <div className="text-white">
                            <p className={`${kicker} text-brand-gold`}>Riyadh · Qassim · Hail</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                                Riyadh to Hail Taxi — Private Car, Door to Door
                            </h1>
                            <p className="mt-5 text-lg text-white/80 leading-relaxed max-w-xl">
                                Your own car and driver from anywhere in Riyadh, including King Khalid International Airport, to Hail city,
                                Hail Airport or Jubbah. One price for the whole car, agreed on WhatsApp before you travel.
                            </p>

                            {/* Odometer */}
                            <dl className="mt-10 grid grid-cols-3 max-w-xl border-y border-white/20">
                                {[['Distance', '≈ 630', 'km'], ['Driving', '≈ 6', 'hours'], ['Door to door', '≈ 7', 'hrs with stops']].map(([k, v, u], i) => (
                                    <div key={k} className={`flex flex-col-reverse py-5 ${i ? 'pl-4 sm:pl-6 border-l border-white/20' : ''}`}>
                                        <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">{k}</dt>
                                        <dd className="font-serif text-3xl sm:text-4xl font-bold tabular-nums">
                                            {v}<span className="ml-1 text-sm font-sans font-semibold text-brand-gold">{u}</span>
                                        </dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center font-bold text-brand-gold underline decoration-2 underline-offset-4 hover:text-white">
                                    WhatsApp {PHONE_DISPLAY}
                                </a>
                                <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold text-white/85 underline underline-offset-4 hover:text-white">
                                    Call us
                                </a>
                                <span className="text-white/65">Card payments accepted · English-speaking drivers available</span>
                            </div>
                        </div>

                        {/* Quote card — ticket style */}
                        <div id="book" className="scroll-mt-24 relative bg-[#FFFBF4] text-gray-900 shadow-[0_24px_60px_-20px_rgba(42,20,10,0.45)] border-t-[6px] border-brand-gold">
                            <div className="px-5 sm:px-7 pt-6 pb-4 border-b border-dashed border-[#D9C6A8]">
                                <p className={`${kicker} ${rust}`}>Trip quote</p>
                                <h2 className="mt-1 font-serif text-2xl font-bold">Riyadh → Hail</h2>
                                <p className="mt-1 text-sm text-gray-600">Takes about a minute. We reply on WhatsApp with a price.</p>
                            </div>
                            <div className="px-5 sm:px-7 py-6">
                                <NorthboundQuote />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== THE ROAD NORTH */}
            <section className="py-16 md:py-24" aria-labelledby="road">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${rust}`}>The route</p>
                        <h2 id="road" className={`mt-3 ${h2}`}>How the drive from Riyadh to Hail works</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            The usual way is north on the Qassim highway to Buraidah, then north-west to Hail. It is a long, straight
                            highway drive — comfortable in a private car, with a break about halfway.
                        </p>
                    </div>

                    <div className="mt-12 relative">
                    <div aria-hidden="true" className="hidden md:block absolute left-0 right-0 top-[22px] h-[3px] bg-[repeating-linear-gradient(90deg,#6B2D17_0_18px,transparent_18px_30px)]" />
                    <ol className="relative grid gap-10 md:grid-cols-3 md:gap-0">
                        {ROAD.map((r, i) => (
                            <li key={r.place} className="relative md:pr-10">
                                <div className="flex items-center gap-4 md:block">
                                    <span className={`relative z-10 inline-flex h-12 min-w-[48px] items-center justify-center px-3 font-bold tabular-nums ${i === ROAD.length - 1 ? 'bg-brand-gold text-gray-900' : 'bg-[#6B2D17] text-white'}`}>
                                        {r.km}<span className="ml-1 text-[11px] font-semibold opacity-80">km</span>
                                    </span>
                                    <h3 className="md:mt-5 font-serif text-2xl font-bold">{r.place}</h3>
                                </div>
                                <p className="mt-3 text-gray-700 leading-relaxed max-w-sm">{r.note}</p>
                            </li>
                        ))}
                    </ol>
                    </div>
                    <p className="mt-10 text-sm text-gray-600">Distances are approximate and depend on your exact pickup and drop-off.</p>
                </div>
            </section>

            {/* ============================== WHERE IN HAIL */}
            <section className="bg-white py-16 md:py-24 border-y border-[#E8DCC8]" aria-labelledby="drops">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={`${kicker} ${rust}`}>Drop-off</p>
                        <h2 id="drops" className={`mt-3 ${h2}`}>Where in Hail are you going?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Pick your destination and the quote form fills it in for you. Anywhere else in the Hail region —
                            a farm, a village or a family home — just type it in.
                        </p>
                    </div>
                    <ul className="divide-y divide-[#E8DCC8] border-y border-[#E8DCC8]">
                        {DROPS.map((d, i) => (
                            <li key={d.h}>
                                <a href={`#drop-${HAIL_DROPS.indexOf(d.h)}`}
                                    className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="font-serif text-xl font-bold text-[#C9A989] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                    <span>
                                        <span className="block font-serif text-xl font-bold group-hover:text-[#6B2D17]">{d.h}</span>
                                        <span className="mt-1 block text-gray-700">{d.d}</span>
                                    </span>
                                    <span className="mt-1 text-sm font-bold text-[#6B2D17] whitespace-nowrap">Quote <span aria-hidden="true">↗</span></span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== CAR / TRAIN / FLIGHT */}
            <section className="py-16 md:py-24" aria-labelledby="compare">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${rust}`}>Honest comparison</p>
                        <h2 id="compare" className={`mt-3 ${h2}`}>Taxi, train or flight to Hail?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            A private car is not always the cheapest way to Hail. Here is when each option makes sense.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-px bg-[#D9C6A8] md:grid-cols-3 border border-[#D9C6A8]">
                        {COMPARE.map((c, i) => (
                            <div key={c.h} className={i === 0 ? 'bg-[#2A1A12] text-white p-7' : 'bg-[#F6EEE2] p-7'}>
                                <h3 className="font-serif text-2xl font-bold">{c.h}</h3>
                                <p className={`mt-2 text-sm font-semibold ${i === 0 ? 'text-brand-gold' : rust}`}>Best for: {c.best}</p>
                                <ul className={`mt-5 space-y-3 text-[15px] leading-relaxed ${i === 0 ? 'text-white/85' : 'text-gray-700'}`}>
                                    {c.points.map(p => (
                                        <li key={p} className="flex gap-3"><span aria-hidden="true" className={i === 0 ? 'text-brand-gold' : rust}>—</span>{p}</li>
                                    ))}
                                </ul>
                                {i === 0 && (
                                    <a href="#book" className="mt-6 inline-flex min-h-[48px] items-center rounded-sm bg-brand-gold px-5 font-bold text-gray-900 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                        Get a car quote
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== PLANNING NOTES */}
            <section className="bg-[#2A1A12] text-white py-16 md:py-24" aria-labelledby="plan">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.75fr_1.25fr]`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Before you go</p>
                        <h2 id="plan" className="mt-3 font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1]">Planning a 6-hour drive north</h2>
                        <p className="mt-4 text-white/75 leading-relaxed">A few things that make the trip easier.</p>
                    </div>
                    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {PLAN.map(([k, v]) => (
                            <div key={k} className="border-t border-brand-gold/60 pt-4">
                                <dt className="font-serif text-xl font-bold">{k}</dt>
                                <dd className="mt-2 text-white/75 leading-relaxed">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== VEHICLES */}
            <section className="py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={`${kicker} ${rust}`}>Vehicles</p>
                            <h2 id="vehicles" className={`mt-3 ${h2}`}>Choose a car for a long drive</h2>
                        </div>
                        <p className="text-gray-700 max-w-sm">On a trip this long, extra space matters. If you are unsure, leave “Suggest one” in the form.</p>
                    </div>
                    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="bg-white border border-[#E8DCC8] flex flex-col">
                                <div className="relative aspect-[4/3] bg-[#EFE4D3]">
                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for the Riyadh to Hail trip`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <p className={`text-xs font-bold uppercase tracking-[0.16em] ${rust}`}>{v.kind}</p>
                                    <h3 className="mt-1 font-serif text-xl font-bold">{v.name}</h3>
                                    <p className="mt-2 text-sm text-gray-700">Up to {v.pax} passengers · {v.bags}</p>
                                    <p className="mt-2 text-sm text-gray-600 flex-1">{v.fit}</p>
                                    <Link href={v.href} className={`${textLink} mt-2 text-sm`}>About the {v.name}</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== PRICE */}
            <section className="bg-white border-y border-[#E8DCC8] py-16 md:py-20" aria-labelledby="price">
                <div className={`${wrap} grid gap-10 lg:grid-cols-2 items-start`}>
                    <div>
                        <p className={`${kicker} ${rust}`}>Price</p>
                        <h2 id="price" className={`mt-3 ${h2}`}>How much is a taxi from Riyadh to Hail?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Riyadh to Hail is quoted per vehicle, based on your exact pickup and drop-off, the vehicle and any stops.
                            You get the full price on WhatsApp before you book — nothing is charged until you accept it.
                        </p>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Going further to Jubbah, a planned stop, or a return trip on another day? Add it to the form and it is
                            included in the quote.
                        </p>
                    </div>
                    <div className="border border-[#D9C6A8] bg-[#FFFBF4] p-6 sm:p-8">
                        <p className="text-sm font-semibold text-gray-600">For reference — the halfway point</p>
                        <h3 className="mt-1 font-serif text-2xl font-bold">Riyadh to Buraidah</h3>
                        <table className="mt-5 w-full text-left">
                            <caption className="sr-only">Riyadh to Buraidah reference prices per vehicle</caption>
                            <thead>
                                <tr className="border-b border-[#D9C6A8] text-xs uppercase tracking-[0.14em] text-gray-600">
                                    <th scope="col" className="py-2 font-bold">Vehicle</th>
                                    <th scope="col" className="py-2 font-bold text-right">From</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-[#E8DCC8]"><th scope="row" className="py-3 font-semibold">Toyota Camry</th><td className="py-3 text-right font-serif text-xl font-bold">SAR 550</td></tr>
                                <tr><th scope="row" className="py-3 font-semibold">GMC Yukon</th><td className="py-3 text-right font-serif text-xl font-bold">SAR 1,200</td></tr>
                            </tbody>
                        </table>
                        <p className="mt-4 text-xs text-gray-600">Per vehicle, not per person. Hail is further, so the Riyadh to Hail price is quoted separately.</p>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#6B2D17] px-6 font-bold text-white hover:bg-[#2A1A12]">Get my Hail price</a>
                            <Link href="/pricing" className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#6B2D17] px-6 font-semibold text-[#6B2D17] hover:bg-[#6B2D17] hover:text-white">See the price list</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} ${rust}`}>FAQ</p>
                        <h2 id="faq" className={`mt-3 ${h2}`}>Riyadh to Hail taxi questions</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask us on WhatsApp</a></p>
                    </div>
                    <div className="border-t border-[#D9C6A8]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-[#D9C6A8]">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-serif text-lg font-bold">{f.q}</h3>
                                    <span aria-hidden="true" className={`mt-1 text-xl font-bold ${rust} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-white border-t border-[#E8DCC8] py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">More routes to and from Hail and Qassim</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Hail to Riyadh', '/routes/hail-to-riyadh'],
                            ['Riyadh to Buraidah', '/routes/riyadh-to-buraidah'],
                            ['Buraidah to Hail', '/routes/buraidah-to-hail'],
                            ['Hail to Jubbah', '/routes/hail-to-jubbah'],
                            ['Riyadh Airport to Qassim', '/routes/riyadh-airport-to-qassim'],
                            ['Hail to Madinah', '/routes/hail-to-madinah'],
                            ['Hail taxi', '/locations/hail'],
                            ['Riyadh taxi', '/locations/riyadh'],
                            ['Hourly chauffeur', '/services/hourly-chauffeur'],
                            ['Price list', '/pricing'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Travelling from Riyadh to Hail?</h2>
                        <p className="mt-2 text-gray-800 max-w-xl">Send your pickup, Hail address, date and passengers — we reply with one price for the whole car.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-sm bg-[#6B2D17] px-6 font-bold text-white hover:bg-[#2A1A12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-sm border-2 border-[#6B2D17] px-6 font-bold text-[#6B2D17] hover:bg-[#6B2D17] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Fill in the form
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
