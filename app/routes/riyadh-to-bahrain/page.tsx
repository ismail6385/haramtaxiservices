import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CausewayBooking from '@/components/CausewayBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-bahrain';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Bahrain.');

const TITLE = 'Riyadh to Bahrain Taxi | Private Car to Manama via the Causeway';
const DESCRIPTION =
    'Private taxi from Riyadh or RUH Airport to Manama and all of Bahrain via the King Fahd Causeway. About 460 km, from SAR 1,250. Get a WhatsApp quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   Road distance ~460 km / ~4–4.5 h driving (Rome2rio, Dec 2026), border
   time extra. Prices are the existing "From" prices in lib/routesData.ts. */

const RIYADH_PLACES = [
    'Riyadh city',
    'King Khalid International Airport (RUH)',
    'KAFD, Riyadh',
    'Olaya, Riyadh',
    'Diplomatic Quarter, Riyadh',
    'Riyadh railway station',
];

const RIBBON = [
    { at: 0, km: '0 km', name: 'Riyadh', note: 'Pickup' },
    { at: 46, km: '≈ 200 km', name: 'Highway 40', note: 'Rest & prayer stop' },
    { at: 80, km: '≈ 390 km', name: 'Eastern Province', note: 'Dammam / Khobar' },
    { at: 100, km: '≈ 460 km', name: 'Manama', note: 'Drop-off' },
];

const DAY = [
    { t: '07:00', h: 'Pickup in Riyadh', d: 'From your home, hotel, office or King Khalid International Airport. Bags go in, and you head east on the Riyadh–Dammam highway.' },
    { t: '≈ 09:00', h: 'Break on the highway', d: 'A stop for coffee, food, fuel or prayer at one of the highway service stations. Tell us how many stops you want.' },
    { t: '≈ 11:00', h: 'Eastern Province', d: 'Past Dammam and Al Khobar, then to the King Fahd Causeway toll plaza at Al Aziziyah.' },
    { t: 'Varies', h: 'Border checks', d: 'Saudi exit and Bahrain entry checks on the causeway. Your driver stays with you and your bags.' },
    { t: '≈ 12:30+', h: 'Arrive in Bahrain', d: 'Door-to-door to Manama, Seef, Juffair, Muharraq, BAH Airport or any address in Bahrain.' },
];

const PRICES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4 passengers', price: 'From SAR 1,250', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry', fit: 'Business travellers and couples with average luggage.' },
    { name: 'GMC Yukon', kind: 'SUV · up to 7 passengers', price: 'From SAR 1,500', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon', fit: 'Executives and families who want more space for five hours on the road.' },
    { name: 'Hyundai Staria', kind: 'Family van · up to 7 passengers', price: 'Quote on request', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria', fit: 'Families with children and weekend bags.' },
    { name: 'Toyota Hiace', kind: 'Group van · up to 11 passengers', price: 'Quote on request', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace', fit: 'Teams, delegations and larger groups travelling together.' },
];

const OPTIONS = [
    { k: 'Private car', door: 'Yes — home or hotel to your Bahrain address', bags: 'Whatever fits the vehicle you choose', time: 'About 5–6.5 hrs door to door', best: 'Families, groups, lots of luggage, no transfers' },
    { k: 'Flight RUH → BAH', door: 'No — airport to airport', bags: 'Airline allowance', time: 'Short flight, plus airport time at both ends', best: 'Solo travellers on a tight schedule' },
    { k: 'Train + car', door: 'No — change at Dammam station', bags: 'Carry bags between train and car', time: 'Train to Dammam, then about 1–2 hrs by car', best: 'Travellers who want to rest on the train' },
];

const FAQS = [
    { q: 'How far is Riyadh from Bahrain by road?', a: 'Riyadh to Manama is about 460 km by road. The route follows the Riyadh–Dammam highway east to the Eastern Province, then crosses into Bahrain over the 25 km King Fahd Causeway. Your exact distance depends on where you are picked up and dropped off.' },
    { q: 'How long does the drive from Riyadh to Bahrain take?', a: 'Driving takes about 4 to 4.5 hours without stops. Add time for a rest or prayer stop and for the border checks on the causeway. Many trips take around 5 to 6.5 hours door to door, and longer on Thursday evenings, Fridays and public holidays.' },
    { q: 'How much is a taxi from Riyadh to Bahrain?', a: 'Prices start from SAR 1,250 for a Toyota Camry sedan and from SAR 1,500 for a GMC Yukon SUV. Family vans and group vans are quoted on request. The final price depends on your pickup point, vehicle, timing, return trip and waiting — we confirm it before you book.' },
    { q: 'Is the causeway toll included?', a: 'The King Fahd Causeway charges a toll per car for each crossing (SAR 35 for a car since February 2026). Your quote states whether it is included.' },
    { q: 'Can you pick me up at Riyadh airport and drive straight to Bahrain?', a: 'Yes. We can collect you at King Khalid International Airport (RUH) and drive directly to Bahrain. Share your flight number and arrival time when you ask for a quote.' },
    { q: 'What documents do I need to enter Bahrain from Saudi Arabia?', a: 'Every passenger needs a passport or GCC ID. Saudi residents need a valid exit/re-entry visa. Non-GCC visitors usually need a Bahrain visa or eVisa unless their nationality is exempt — check evisa.gov.bh before travelling. Documents are each traveller’s responsibility.' },
    { q: 'Can we stop on the way?', a: 'Yes. Prayer, meal and rest stops can be made at service stations along the Riyadh–Dammam highway. Tell us what you need in the form so we can plan the pickup time.' },
    { q: 'Is a private car better than flying from Riyadh to Bahrain?', a: 'A flight is quicker in the air, but you also need time at both airports and transfers at each end. A private car is door to door with no baggage limits beyond the vehicle, which suits families, groups and travellers with a lot of luggage.' },
    { q: 'Can I book a return from Bahrain to Riyadh?', a: 'Yes. Tick the return option in the form or ask on WhatsApp. You need valid Saudi entry documents for the return.' },
    { q: 'How do I pay, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Payment details are confirmed with your booking.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Bahrain private taxi',
        description: 'Private long-distance transfers from Riyadh and King Khalid International Airport to Bahrain via the King Fahd Causeway, and return.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'Country', name: 'Bahrain' }],
        offers: [
            { '@type': 'Offer', name: 'Toyota Camry, Riyadh to Bahrain', priceSpecification: { '@type': 'PriceSpecification', minPrice: 1250, priceCurrency: 'SAR' } },
            { '@type': 'Offer', name: 'GMC Yukon, Riyadh to Bahrain', priceSpecification: { '@type': 'PriceSpecification', minPrice: 1500, priceCurrency: 'SAR' } },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.08]';
const sandLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-brand-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhToBahrainPage() {
    return (
        <div className="bg-[#FBF7F0] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} pt-6 pb-12 md:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh to Bahrain</li>
                        </ol>
                    </nav>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_440px] items-start">
                        <div className="lg:pt-6">
                            <p className={`${kicker} text-brand-gold`}>Capital to island · 460 km · one car</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                                Riyadh to Bahrain Taxi — Private Car to Manama
                            </h1>
                            <p className="mt-5 text-lg text-white/80 leading-relaxed max-w-xl">
                                One driver from your door in Riyadh, along the highway to the Eastern Province and over the King Fahd Causeway
                                to your hotel or address in Bahrain. Stops when you want them, and no changing cars at the border.
                            </p>

                            <div className="mt-8 flex flex-wrap items-end gap-x-10 gap-y-5">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-white/60">Sedan from</p>
                                    <p className="font-serif text-4xl font-bold text-brand-gold">SAR 1,250</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-white/60">SUV from</p>
                                    <p className="font-serif text-4xl font-bold">SAR 1,500</p>
                                </div>
                                <div>
                                    <p className="text-xs uppercase tracking-[0.18em] text-white/60">Door to door</p>
                                    <p className="font-serif text-4xl font-bold">5–6.5 hrs</p>
                                </div>
                            </div>
                            <p className="mt-3 text-sm text-white/60">Starting prices, one way. Time includes a stop and typical border checks.</p>

                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy">
                                    WhatsApp {PHONE_DISPLAY}
                                </a>
                                <a href="tel:+966575806733"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-lg border border-white/40 px-6 font-semibold text-white hover:bg-white hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    Call us
                                </a>
                            </div>
                        </div>

                        <div id="book" className="scroll-mt-24 rounded-2xl bg-white p-5 sm:p-7 text-gray-900 shadow-2xl">
                            <p className={`${kicker} text-[#8A6A00]`}>Request a quote</p>
                            <h2 className="mt-2 font-serif text-2xl font-bold">Plan your Riyadh–Bahrain trip</h2>
                            <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with a price and a suggested pickup time.</p>
                            <CausewayBooking origin="Riyadh" defaultPickup="Riyadh city" places={RIYADH_PLACES} askStops />
                        </div>
                    </div>
                </div>

                {/* Route ribbon — decorative distance guide, not a map */}
                <div className="border-t border-white/10 bg-brand-navy-dark">
                    <div className={`${wrap} py-8`}>
                        <p className="sr-only">Route: Riyadh, about 200 km to a highway stop, about 390 km to the Eastern Province, about 460 km to Manama.</p>
                        <div aria-hidden="true" className="relative mx-8 sm:mx-12 h-[92px]">
                            <div className="absolute left-0 right-0 top-[30px] h-[4px] rounded bg-white/15" />
                            <div className="absolute left-0 top-[30px] h-[4px] w-[80%] rounded bg-brand-gold" />
                            <div className="absolute left-[80%] right-0 top-[30px] h-[4px] rounded bg-[#5FB3C1]" />
                            {RIBBON.map((p, i) => (
                                <div key={p.name} className="absolute top-0 -translate-x-1/2 text-center" style={{ left: `${p.at}%` }}>
                                    <p className="text-[11px] font-bold text-white/60 whitespace-nowrap">{p.km}</p>
                                    <span className={`mx-auto mt-1.5 block h-4 w-4 rounded-full border-[3px] ${i === RIBBON.length - 1 ? 'border-[#5FB3C1]' : 'border-brand-gold'} bg-brand-navy-dark`} />
                                    <p className={`mt-2 text-sm font-bold whitespace-nowrap ${i === 1 ? 'hidden sm:block' : ''}`}>{p.name}</p>
                                    <p className={`text-[11px] text-white/60 whitespace-nowrap ${i === 1 ? 'hidden sm:block' : ''}`}>{p.note}</p>
                                </div>
                            ))}
                        </div>
                        <p className="mt-3 text-center text-xs text-white/50">Gold: Saudi highway · Blue: King Fahd Causeway into Bahrain</p>
                    </div>
                </div>
            </section>

            {/* ============================== YOUR DAY */}
            <section className="py-16 md:py-24" aria-labelledby="day">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={`${kicker} text-[#8A6A00]`}>The trip, hour by hour</p>
                        <h2 id="day" className={`${h2} mt-3`}>What a Riyadh to Bahrain day looks like</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            An example with a 7am pickup and one break. Your times will depend on where you start, how many stops you take
                            and how busy the causeway is.
                        </p>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Border queues are usually longest on <strong>Thursday evenings, Fridays and public holidays</strong>. Leaving early
                            in the morning normally makes for an easier crossing.
                        </p>
                    </div>
                    <ol className="border-l-2 border-[#E7DCC8]">
                        {DAY.map(s => (
                            <li key={s.h} className="relative pl-8 pb-10 last:pb-0">
                                <span aria-hidden="true" className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full bg-brand-gold ring-4 ring-[#FBF7F0]" />
                                <p className="font-mono text-sm font-bold text-[#8A6A00]">{s.t}</p>
                                <h3 className="mt-1 font-serif text-xl font-bold">{s.h}</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed max-w-xl">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== PRICES & VEHICLES */}
            <section className="bg-white py-16 md:py-24" aria-labelledby="prices">
                <div className={wrap}>
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <p className={`${kicker} text-[#8A6A00]`}>Prices & vehicles</p>
                            <h2 id="prices" className={`${h2} mt-3`}>Riyadh to Bahrain taxi prices</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">One-way starting prices per vehicle, not per person. All vehicles are private and subject to availability.</p>
                        </div>
                        <a href="#book-to" className={sandLink}>Get my exact price →</a>
                    </div>

                    <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
                        {PRICES.map(v => (
                            <li key={v.name} className="grid grid-cols-[96px_1fr] sm:grid-cols-[150px_1fr_auto] items-center gap-x-5 gap-y-3 py-5">
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} for a Riyadh to Bahrain taxi`} fill sizes="150px" className="object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-xl font-bold">{v.name}</h3>
                                    <p className="text-sm font-semibold text-gray-500">{v.kind}</p>
                                    <p className="mt-1 text-sm text-gray-700">{v.fit} <Link href={v.href} className="font-semibold text-brand-navy underline underline-offset-4">Details</Link></p>
                                </div>
                                <div className="col-span-2 sm:col-span-1 flex sm:flex-col items-center sm:items-end justify-between gap-2">
                                    <p className={`font-serif text-2xl font-bold ${v.price.startsWith('From') ? 'text-brand-navy' : 'text-gray-500 text-lg'}`}>{v.price}</p>
                                    <a href={wa(`Hello, I would like a quote for a ${v.name} from Riyadh to Bahrain.`)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex min-h-[44px] items-center rounded-lg bg-brand-gold px-4 text-sm font-bold text-brand-navy hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy">
                                        Quote this car
                                    </a>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        <div className="rounded-2xl bg-[#FBF7F0] p-6">
                            <h3 className="font-semibold">What changes the price</h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc pl-5">
                                <li>Vehicle size, and pickup at RUH Airport or outside central Riyadh</li>
                                <li>Your drop-off point in Bahrain</li>
                                <li>Extra stops, waiting time or a same-day return</li>
                                <li>The causeway toll — your quote says whether it is included</li>
                            </ul>
                        </div>
                        <div className="rounded-2xl bg-[#FBF7F0] p-6">
                            <h3 className="font-semibold">Before you book</h3>
                            <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc pl-5">
                                <li>The price is confirmed in writing on WhatsApp before you accept</li>
                                <li>Card payments are accepted</li>
                                <li>English-speaking drivers are available on request</li>
                                <li>Cross-border eligibility of vehicle and driver is confirmed with your quote</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== CAR vs FLIGHT vs TRAIN */}
            <section className="py-16 md:py-24" aria-labelledby="compare">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#8A6A00]`}>Choosing how to travel</p>
                        <h2 id="compare" className={`${h2} mt-3`}>Car, flight or train to Bahrain?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">An honest comparison. A private car isn’t always the fastest option, but it is the only one that goes door to door.</p>
                    </div>
                    <div className="mt-10 overflow-x-auto rounded-2xl ring-1 ring-[#E7DCC8] bg-white">
                        <table className="w-full min-w-[720px] text-left text-sm">
                            <caption className="sr-only">Comparison of private car, flight and train plus car from Riyadh to Bahrain</caption>
                            <thead className="bg-brand-navy text-white">
                                <tr>
                                    <th scope="col" className="px-5 py-4 font-semibold">Option</th>
                                    <th scope="col" className="px-5 py-4 font-semibold">Door to door?</th>
                                    <th scope="col" className="px-5 py-4 font-semibold">Luggage</th>
                                    <th scope="col" className="px-5 py-4 font-semibold">Time</th>
                                    <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EFE6D6]">
                                {OPTIONS.map((o, i) => (
                                    <tr key={o.k} className={i === 0 ? 'bg-brand-gold-pale/60' : ''}>
                                        <th scope="row" className="px-5 py-4 font-serif text-base font-bold">{o.k}</th>
                                        <td className="px-5 py-4 text-gray-700">{o.door}</td>
                                        <td className="px-5 py-4 text-gray-700">{o.bags}</td>
                                        <td className="px-5 py-4 text-gray-700">{o.time}</td>
                                        <td className="px-5 py-4 text-gray-700">{o.best}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-3 text-xs text-gray-500">Times are approximate. Flight and train schedules are set by their operators.</p>
                </div>
            </section>

            {/* ============================== WHO + DOCUMENTS */}
            <section className="bg-brand-navy text-white py-16 md:py-24" aria-labelledby="who">
                <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Who books this route</p>
                        <h2 id="who" className={`${h2} mt-3`}>Built for long trips between two capitals</h2>
                        <dl className="mt-8 space-y-6">
                            {[
                                ['Business travel', 'Meetings in Manama from KAFD, Olaya or the Diplomatic Quarter, with time to work or rest in the car.'],
                                ['Weekend family trips', 'Room for children, bags and shopping, with stops when the family needs them.'],
                                ['Airport connections', 'Straight from King Khalid International Airport (RUH) to a Bahrain hotel without a night in Riyadh.'],
                                ['Groups and delegations', 'One Toyota Hiace or several cars travelling together on the same schedule.'],
                            ].map(([t, d]) => (
                                <div key={t} className="border-l-2 border-brand-gold pl-5">
                                    <dt className="font-serif text-lg font-bold">{t}</dt>
                                    <dd className="mt-1 text-white/75 leading-relaxed">{d}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div className="rounded-2xl bg-white/5 ring-1 ring-white/10 p-6 md:p-8 self-start">
                        <p className={`${kicker} text-[#5FB3C1]`}>At the causeway</p>
                        <h2 className="mt-3 font-serif text-2xl md:text-3xl font-bold">Documents to have ready</h2>
                        <ol className="mt-6 space-y-4">
                            {[
                                'Passport or GCC national ID for every passenger, including children.',
                                'Saudi residents: iqama and a valid exit/re-entry visa.',
                                'Non-GCC visitors: a Bahrain visa or eVisa unless your nationality is exempt.',
                                'For the return: valid documents to re-enter Saudi Arabia.',
                            ].map((d, i) => (
                                <li key={d} className="flex gap-4">
                                    <span aria-hidden="true" className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-gold text-sm font-bold text-brand-navy">{i + 1}</span>
                                    <span className="text-white/85 leading-relaxed">{d}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-6 text-sm text-white/70">
                            Rules change and depend on nationality. Check{' '}
                            <a href="https://www.evisa.gov.bh/" target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">evisa.gov.bh</a>{' '}
                            before travelling. More detail on our{' '}
                            <Link href="/routes/dammam-to-bahrain" className="font-semibold text-white underline underline-offset-4">Dammam to Bahrain causeway guide</Link>.
                        </p>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#8A6A00]`}>FAQ</p>
                        <h2 id="faq" className={`${h2} mt-3`}>Riyadh to Bahrain taxi questions</h2>
                    </div>
                    <div className="mt-10 grid gap-x-10 md:grid-cols-2">
                        {[FAQS.slice(0, 5), FAQS.slice(5)].map((col, ci) => (
                            <div key={ci} className="divide-y divide-[#E7DCC8] border-t border-[#E7DCC8] md:border-b">
                                {col.map(f => (
                                    <details key={f.q} className="group">
                                        <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                            <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                            <span aria-hidden="true" className="flex-none mt-1 text-xl leading-none text-[#8A6A00] transition-transform group-open:rotate-45">+</span>
                                        </summary>
                                        <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                                    </details>
                                ))}
                            </div>
                        ))}
                    </div>
                    <p className="mt-8 text-gray-700">
                        Another question? Ask on{' '}
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                    </p>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-white py-14 border-t border-[#EFE6D6]" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">Related trips and services</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Bahrain to Riyadh', '/routes/bahrain-to-riyadh'],
                            ['Riyadh Airport to Bahrain', '/routes/riyadh-airport-to-bahrain'],
                            ['Dammam to Bahrain', '/routes/dammam-to-bahrain'],
                            ['Al Ahsa to Bahrain', '/routes/al-ahsa-to-bahrain'],
                            ['Riyadh to Dammam', '/routes/riyadh-to-dammam'],
                            ['Riyadh to Al Khobar', '/routes/riyadh-to-khobar'],
                            ['Riyadh to Doha', '/routes/riyadh-to-doha'],
                            ['Riyadh to Dubai', '/routes/riyadh-to-dubai'],
                            ['Riyadh taxi', '/locations/riyadh'],
                            ['Riyadh Airport transfer', '/services/riyadh-airport-transfer'],
                            ['Taxi to Bahrain', '/services/bahrain-taxi'],
                            ['GCC cross-border taxi', '/gcc-cross-border-taxi'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={sandLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 md:py-16 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-navy leading-tight">Riyadh to Bahrain, door to door</h2>
                        <p className="mt-2 text-brand-navy/80 max-w-xl">Send your pickup, Bahrain address, date and passengers — we reply with a price.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-brand-navy px-6 font-bold text-white hover:bg-brand-navy-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book-to"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-brand-navy px-6 font-bold text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Plan my trip
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
