import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import DepartureQuote from './DepartureQuote';
import { EAST_DROPS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-dammam';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Dammam.');

const TITLE = 'Riyadh to Dammam Taxi | Private Car from SAR 500, About 4 Hours';
const DESCRIPTION =
    'Private taxi from Riyadh or RUH Airport to Dammam, Al Khobar, Dhahran or DMM Airport. About 400 km and 4 hours. Camry from SAR 500, GMC Yukon from SAR 1,000.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈400 km / ≈4 h on Highway 40. Price from route data: Camry 500, Yukon 1,000. */

const DROP_NOTES: Record<string, string> = {
    'Dammam city': 'Homes, hotels, offices and the Corniche.',
    'Al Khobar': 'A short drive past Dammam — hotels, malls, the Corniche and the road to the Bahrain Causeway.',
    Dhahran: 'Aramco, KFUPM and Ithra. Share your gate or building so the driver goes to the right entrance.',
    'King Fahd International Airport (DMM)': 'North of the city. Tell us your flight time so we plan a safe margin.',
    Jubail: 'About an hour beyond Dammam on the coast road — included in your quote.',
    Qatif: 'Just north of Dammam.',
};

const PRICES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4', price: 'SAR 500', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', kind: 'SUV · up to 7', price: 'SAR 1,000', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', kind: 'Van · up to 7', price: 'On quote', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', kind: 'Group van · up to 11', price: 'On quote', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const OPTIONS = [
    { h: 'Private car', when: 'You want door to door, have luggage or a family, or need to reach Khobar, Dhahran or Jubail directly.', note: 'One price for the whole car. Leave when you choose.' },
    { h: 'Train', when: 'You are travelling alone or as a couple with light bags, between the two city centres.', note: 'Saudi Arabia Railways runs Riyadh–Dammam services. Add a ride to and from each station.' },
    { h: 'Flight', when: 'Time is the priority and you are already near the airport.', note: 'The flight is short, but airport check-in and transfers at both ends add time.' },
];

const TIMING = [
    ['Avoid Riyadh rush hour', 'Weekday mornings and late afternoons can add time just getting out of the city. A mid-morning or early-afternoon start is usually smoother.'],
    ['Thursday evenings are busier', 'Weekend traffic towards the Eastern Province often builds on Thursday afternoon and evening.'],
    ['One stop is normal', 'Most people take one break for fuel, coffee or prayer on the highway — tell us if you need more.'],
    ['Flying from DMM?', 'Allow extra time on top of the 4-hour drive, and send us your flight time so we suggest a pickup time.'],
];

const FAQS = [
    { q: 'How far is Dammam from Riyadh by car?', a: 'About 400 km. The usual route is east on Highway 40, the main Riyadh–Dammam highway. Khobar, Dhahran and Jubail are a little further, depending on your address.' },
    { q: 'How long does a taxi from Riyadh to Dammam take?', a: 'Around 4 hours of driving. With one short stop and city traffic at either end, many trips take 4 to 4.5 hours door to door.' },
    { q: 'How much is a taxi from Riyadh to Dammam?', a: 'From SAR 500 in a Toyota Camry (up to 4 passengers) and from SAR 1,000 in a GMC Yukon (up to 7). The price is per vehicle, not per person. Vans and drop-offs further than Dammam, such as Jubail, are quoted on request.' },
    { q: 'Can you pick me up at Riyadh airport (RUH)?', a: 'Yes. Choose King Khalid International Airport as the pickup and add your flight number or landing time in the notes.' },
    { q: 'Do you drop off in Al Khobar, Dhahran and Jubail?', a: 'Yes — anywhere in the Eastern Province, including Al Khobar, Dhahran, Qatif, Jubail and King Fahd International Airport (DMM). Choose the drop-off in the form and it is included in the quote.' },
    { q: 'Is a taxi better than the train to Dammam?', a: 'For one person with light bags travelling between city centres, the train is often cheaper. A private car is easier for families, groups, heavy luggage, or when you are going straight to Khobar, Dhahran or Jubail.' },
    { q: 'Can I book a return trip?', a: 'Yes. Choose “Return on another day” and add the date, or “Same-day return” if you want the driver to wait. Waiting time is agreed with your quote.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book.' },
    { q: 'Do you have child seats?', a: 'Child seats are subject to availability. Add it in the notes and we confirm with your quote.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Dammam private taxi',
        description: 'Private intercity transfers from Riyadh and King Khalid International Airport to Dammam, Al Khobar, Dhahran, Jubail and King Fahd International Airport.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Dammam' }, { '@type': 'City', name: 'Al Khobar' }],
        offers: [
            { '@type': 'Offer', name: 'Toyota Camry, Riyadh to Dammam', priceSpecification: { '@type': 'PriceSpecification', minPrice: 500, priceCurrency: 'SAR' } },
            { '@type': 'Offer', name: 'GMC Yukon, Riyadh to Dammam', priceSpecification: { '@type': 'PriceSpecification', minPrice: 1000, priceCurrency: 'SAR' } },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const green = 'text-[#0E4A3A]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#0E4A3A] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#0E4A3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhToDammamPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — highway strip + planner */}
            <section className="bg-[#0E4A3A] text-white">
                <div className={`${wrap} pt-6 pb-12`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh to Dammam</li>
                        </ol>
                    </nav>
                    <div className="mt-10 max-w-3xl">
                        <p className={`${kicker} text-brand-gold`}>Riyadh → Eastern Province · Highway 40</p>
                        <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] font-bold">
                            Riyadh to Dammam Taxi — Private Car from SAR 500
                        </h1>
                        <p className="mt-5 text-lg text-white/80 leading-relaxed">
                            Door to door from your home, office, hotel or King Khalid International Airport to Dammam, Al Khobar, Dhahran,
                            Jubail or Dammam airport. About four hours on the highway, one price for the whole car.
                        </p>
                    </div>

                    {/* Highway strip */}
                    <div className="mt-10" aria-hidden="true">
                        <div className="relative h-14 rounded-full bg-[#0A3A2D] overflow-hidden">
                            <div className="absolute inset-x-6 top-1/2 h-[3px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#FFCC00_0_26px,transparent_26px_44px)] opacity-80" />
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#0E4A3A]">Riyadh</span>
                            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0E4A3A] px-3 py-1 text-xs font-semibold text-white/80 border border-white/20">≈ 400 km · ≈ 4 hrs</span>
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-brand-gold px-4 py-1.5 text-sm font-bold text-gray-900">Dammam</span>
                        </div>
                    </div>
                    <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-y-4 text-sm">
                        {[['Distance', '≈ 400 km'], ['Driving', '≈ 4 hours'], ['Camry', 'from SAR 500'], ['GMC Yukon', 'from SAR 1,000']].map(([k, v]) => (
                            <div key={k} className="flex flex-col-reverse">
                                <dt className="text-white/60">{k}</dt>
                                <dd className="font-serif text-2xl font-bold">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== PLANNER */}
            <section id="plan" className="scroll-mt-24 bg-[#F3F7F5] border-b border-[#D5E4DC]" aria-labelledby="plan-h">
                <div className={`${wrap} py-12 md:py-16 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14 items-start`}>
                    <div>
                        <p className={`${kicker} ${green}`}>Plan your trip</p>
                        <h2 id="plan-h" className={`mt-3 ${h2}`}>Get a price and an arrival time</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Choose your pickup and drop-off, and the time you want to leave Riyadh. We show an estimated arrival, then
                            reply on WhatsApp with the price for the whole car.
                        </p>
                        <ul className="mt-6 space-y-2 text-gray-800">
                            {['Price per vehicle, agreed before booking', 'Card payments accepted', 'English-speaking drivers available', 'Pickup at RUH Airport on request'].map(t => (
                                <li key={t} className="flex gap-3"><span aria-hidden="true" className="text-[#0E4A3A] font-bold">✓</span>{t}</li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-gray-600">
                            Prefer to talk? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>WhatsApp {PHONE_DISPLAY}</a> or{' '}
                            <a href="tel:+966575806733" className={textLink}>call</a>.
                        </p>
                    </div>
                    <div className="rounded-2xl bg-white p-5 sm:p-7 shadow-[0_20px_50px_-25px_rgba(14,74,58,0.45)] border border-[#D5E4DC]">
                        <DepartureQuote />
                    </div>
                </div>
            </section>

            {/* ============================== DROP-OFFS */}
            <section className="py-16 md:py-20" aria-labelledby="drops">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${green}`}>Drop-off</p>
                        <h2 id="drops" className={`mt-3 ${h2}`}>Where in the Eastern Province?</h2>
                        <p className="mt-4 text-gray-700">Pick a destination and the planner fills it in.</p>
                    </div>
                    <ul className="mt-10 grid gap-px bg-gray-200 border border-gray-200 sm:grid-cols-2 lg:grid-cols-3">
                        {EAST_DROPS.map((d, i) => (
                            <li key={d} className="bg-white">
                                <a href={`#drop-${i}`} className="group flex h-full flex-col p-6 hover:bg-[#F3F7F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className="font-serif text-xl font-bold group-hover:text-[#0E4A3A]">{d}</span>
                                    <span className="mt-2 flex-1 text-gray-600 leading-relaxed">{DROP_NOTES[d]}</span>
                                    <span className="mt-4 text-sm font-bold text-[#0E4A3A]">Plan this drop-off <span aria-hidden="true">↑</span></span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== PRICES */}
            <section className="bg-[#F3F7F5] border-y border-[#D5E4DC] py-16 md:py-20" aria-labelledby="prices">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={`${kicker} ${green}`}>Prices</p>
                            <h2 id="prices" className={`mt-3 ${h2}`}>Riyadh to Dammam taxi price</h2>
                        </div>
                        <p className="text-gray-700 max-w-md">Starting prices per vehicle, Riyadh to Dammam. Khobar, Dhahran, Jubail, waiting time and returns are added to your quote.</p>
                    </div>
                    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {PRICES.map(p => (
                            <li key={p.name} className="bg-white border border-[#D5E4DC] flex flex-col">
                                <div className="relative aspect-[4/3] bg-gray-100">
                                    <Image src={p.img} alt={`${p.name} for the Riyadh to Dammam trip`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <h3 className="font-serif text-xl font-bold">{p.name}</h3>
                                    <p className="text-sm text-gray-600">{p.kind}</p>
                                    <p className="mt-3 flex-1">
                                        {p.price.startsWith('SAR') ? (<><span className="text-xs uppercase tracking-wider text-gray-500">from </span><span className="font-serif text-2xl font-bold">{p.price}</span></>) : <span className="font-semibold text-gray-700">{p.price}</span>}
                                    </p>
                                    <Link href={p.href} className={`${textLink} text-sm`}>About the {p.name}</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm text-gray-600"><Link href="/pricing" className={textLink}>See the full price list</Link></p>
                </div>
            </section>

            {/* ============================== CAR / TRAIN / FLIGHT */}
            <section className="py-16 md:py-20" aria-labelledby="options">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${green}`}>Your options</p>
                        <h2 id="options" className={`mt-3 ${h2}`}>Taxi, train or flight to Dammam?</h2>
                    </div>
                    <div className="mt-10 overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left">
                            <caption className="sr-only">When to choose a private car, the train or a flight from Riyadh to Dammam</caption>
                            <thead>
                                <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.14em] text-gray-600">
                                    <th scope="col" className="py-3 pr-6 font-bold w-40">Option</th>
                                    <th scope="col" className="py-3 pr-6 font-bold">Choose it when…</th>
                                    <th scope="col" className="py-3 font-bold">Good to know</th>
                                </tr>
                            </thead>
                            <tbody>
                                {OPTIONS.map((o, i) => (
                                    <tr key={o.h} className={`border-b border-gray-200 align-top ${i === 0 ? 'bg-[#F3F7F5]' : ''}`}>
                                        <th scope="row" className="py-5 pr-6 pl-3 font-serif text-xl font-bold">{o.h}</th>
                                        <td className="py-5 pr-6 text-gray-800">{o.when}</td>
                                        <td className="py-5 pr-3 text-gray-600">{o.note}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== TIMING */}
            <section className="bg-[#0E4A3A] text-white py-16 md:py-20" aria-labelledby="timing">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.75fr_1.25fr]`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Timing</p>
                        <h2 id="timing" className="mt-3 font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1]">When to leave Riyadh</h2>
                        <p className="mt-4 text-white/75">Small choices that make the four hours easier.</p>
                    </div>
                    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {TIMING.map(([k, v]) => (
                            <div key={k} className="border-t border-brand-gold/60 pt-4">
                                <dt className="font-serif text-xl font-bold">{k}</dt>
                                <dd className="mt-2 text-white/75 leading-relaxed">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} ${green}`}>FAQ</p>
                        <h2 id="faq" className={`mt-3 ${h2}`}>Riyadh to Dammam taxi questions</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a></p>
                    </div>
                    <div className="border-t border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-gray-300">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-serif text-lg font-bold">{f.q}</h3>
                                    <span aria-hidden="true" className={`mt-1 text-xl font-bold ${green} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-[#F3F7F5] border-t border-[#D5E4DC] py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">More Riyadh and Eastern Province routes</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Dammam to Riyadh', '/routes/dammam-to-riyadh'],
                            ['Riyadh to Al Khobar', '/routes/riyadh-to-khobar'],
                            ['Riyadh to Jubail', '/routes/riyadh-to-jubail'],
                            ['Riyadh to Dammam Airport', '/routes/riyadh-to-dammam-airport'],
                            ['Riyadh to Al Ahsa', '/routes/riyadh-to-al-ahsa'],
                            ['Riyadh to Bahrain', '/routes/riyadh-to-bahrain'],
                            ['Dammam taxi', '/locations/dammam'],
                            ['Hourly chauffeur', '/services/hourly-chauffeur'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Heading from Riyadh to Dammam?</h2>
                        <p className="mt-2 text-gray-800 max-w-xl">Camry from SAR 500, GMC Yukon from SAR 1,000. Send your trip and we confirm the price.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#0E4A3A] px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#plan"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#0E4A3A] px-6 font-bold text-[#0E4A3A] hover:bg-[#0E4A3A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Plan my trip
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
