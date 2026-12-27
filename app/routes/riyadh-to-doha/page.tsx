import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import SalwaQuote from './SalwaQuote';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-doha';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Doha, Qatar.');

const TITLE = 'Riyadh to Doha Taxi | Private SUV to Qatar via Salwa Border';
const DESCRIPTION =
    'Private SUV taxi from Riyadh or RUH Airport to Doha, Qatar via Al Ahsa and the Salwa–Abu Samra border. About 580 km. Mid-size SUV from SAR 1,500.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈580 km, ≈6 h driving (Wego / Rome2rio estimates, Dec 2026). Border
   time varies widely. Prices are the existing "From" prices in
   lib/routesData.ts. Vehicle index order matches ./SalwaQuote (#quote-n). */

const SPINE = [
    { km: '0 km', place: 'Riyadh', d: 'Pickup at your home, hotel, office or King Khalid International Airport (RUH).' },
    { km: '≈ 330 km', place: 'Al Ahsa (Hofuf)', d: 'About halfway. A good place for a meal, fuel and prayer before the border.' },
    { km: '≈ 480 km', place: 'Salwa — Saudi exit', d: 'Saudi passport control and vehicle checks on the way out of the Kingdom.' },
    { km: '', place: 'Abu Samra — Qatar entry', d: 'Qatar passport control, entry approval and vehicle checks.' },
    { km: '≈ 580 km', place: 'Doha', d: 'About an hour north to your hotel or address — West Bay, The Pearl, Lusail, DOH Airport or elsewhere.' },
];

const PRICES = [
    { name: 'Mid-size SUV', seats: 'Up to 4 passengers · about 3 bags', price: 'From SAR 1,500', q: '#quote-1', fit: 'Couples, solo business travellers and small families.' },
    { name: 'GMC Yukon / Chevrolet Tahoe', seats: 'Up to 7 passengers · about 6 bags', price: 'From SAR 2,500', q: '#quote-2', fit: 'Families, executives and anyone who wants more space for a long day on the road.' },
];

const CHECKLIST = [
    'Passport (or GCC ID) for every passenger, valid for your whole trip',
    'Qatar entry sorted — Hayya pre-registration if you are not a Qatar resident or GCC citizen',
    'Saudi residents: iqama and a valid exit/re-entry visa',
    'Return plans: documents to re-enter Saudi Arabia if you are coming back',
    'Snacks, water and phone charger for a long day',
    'Some time in hand — don’t plan a tight meeting or flight on arrival',
];

const FAQS = [
    { q: 'How far is Riyadh from Doha by road?', a: 'About 580 km. The route runs east from Riyadh to Al Ahsa (Hofuf), then to the Salwa border on the Saudi side and Abu Samra on the Qatari side, and north to Doha.' },
    { q: 'How long is the drive from Riyadh to Doha?', a: 'Driving takes roughly 6 hours without stops. Border time comes on top and changes a lot — it can be under an hour on a quiet day or several hours at weekends and holidays. Most people should plan for a full travel day of 7 to 10 hours.' },
    { q: 'How much is a taxi from Riyadh to Doha?', a: 'A mid-size SUV starts from SAR 1,500 and a GMC Yukon or Chevrolet Tahoe from SAR 2,500, for the whole vehicle one way. Your exact price depends on pickup, drop-off, timing and waiting, and is confirmed on WhatsApp before you book.' },
    { q: 'Which border crossing do you use?', a: 'The Salwa crossing on the Saudi side and Abu Samra on the Qatari side. It is the only land border between Saudi Arabia and Qatar.' },
    { q: 'What do I need to enter Qatar by road?', a: 'Every passenger needs a valid passport or GCC ID. Visitors who are not Qatar residents or GCC citizens generally need to pre-register on the Hayya platform before arriving at Abu Samra. Rules depend on nationality and change from time to time, so check the official Hayya and Qatar Ministry of Interior information before you travel.' },
    { q: 'Can any car cross into Qatar?', a: 'No. Vehicles must meet Qatar’s entry rules, including an age limit for vehicles. We confirm that the vehicle and driver for your trip are eligible for the crossing when we send your quote.' },
    { q: 'Can you pick me up at Riyadh airport and drive to Doha?', a: 'Yes. We can collect you at King Khalid International Airport and drive straight to Doha. Share your flight number and landing time when you ask for a quote.' },
    { q: 'Can we stop on the way?', a: 'Yes. Al Ahsa, about halfway, is the usual place for a meal and prayer. Choose your stops in the form and we plan the timing around them.' },
    { q: 'Do you also drive from Doha to Riyadh?', a: 'Yes. Switch the form to Doha → Riyadh, or see our Doha to Riyadh route. You need valid documents to enter Saudi Arabia.' },
    { q: 'How do I pay, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Payment details are confirmed with your booking.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Doha private taxi',
        description: 'Private cross-border transfers from Riyadh and King Khalid International Airport to Doha, Qatar via the Salwa–Abu Samra border, and return.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Doha' }, { '@type': 'Country', name: 'Qatar' }],
        offers: [
            { '@type': 'Offer', name: 'Mid-size SUV, Riyadh to Doha', priceSpecification: { '@type': 'PriceSpecification', minPrice: 1500, priceCurrency: 'SAR' } },
            { '@type': 'Offer', name: 'GMC Yukon or Chevrolet Tahoe, Riyadh to Doha', priceSpecification: { '@type': 'PriceSpecification', minPrice: 2500, priceCurrency: 'SAR' } },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const maroon = 'text-[#7A1530]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#7A1530] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhToDohaPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — headline band */}
            <section className="relative overflow-hidden bg-[#F6EFE6]">
                <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 hidden lg:block h-full w-[38%] bg-[#7A1530] [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]" />
                <div className={`${wrap} relative pt-6 pb-12 md:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-gray-900 underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Riyadh to Doha</li>
                        </ol>
                    </nav>
                    <div className="mt-8 max-w-3xl">
                        <p className={`${kicker} ${maroon}`}>Saudi Arabia → Qatar · Salwa – Abu Samra border</p>
                        <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                            Riyadh to Doha Taxi — Private SUV Across the Qatar Border
                        </h1>
                        <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-2xl">
                            One car and one driver from your door in Riyadh, through Al Ahsa and both border posts, to your hotel or
                            address in Doha. Built for a long travel day, with stops when you need them.
                        </p>
                        <dl className="mt-8 flex flex-wrap gap-3">
                            {[
                                ['Distance', '≈ 580 km'],
                                ['Driving', '≈ 6 hrs + border'],
                                ['Mid-size SUV', 'from SAR 1,500'],
                                ['GMC Yukon / Tahoe', 'from SAR 2,500'],
                            ].map(([k, v]) => (
                                <div key={k} className="rounded-full bg-white px-4 py-2 ring-1 ring-[#E5D6C3]">
                                    <dt className="sr-only">{k}</dt>
                                    <dd className="text-sm"><span className="text-gray-500">{k}:</span> <strong className="font-bold">{v}</strong></dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ============================== JOURNEY SPINE + FORM */}
            <section className="py-14 md:py-20" aria-labelledby="journey">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_460px] items-start`}>
                    <div>
                        <p className={`${kicker} ${maroon}`}>The route</p>
                        <h2 id="journey" className={`${h2} mt-3`}>Riyadh to Doha, stage by stage</h2>
                        <ol className="mt-10 relative">
                            <span aria-hidden="true" className="absolute left-[19px] top-2 bottom-2 w-[3px] bg-gradient-to-b from-brand-gold via-brand-gold to-[#7A1530]" />
                            {SPINE.map((s, i) => (
                                <li key={s.place} className="relative grid grid-cols-[40px_1fr] gap-5 pb-9 last:pb-0">
                                    <span aria-hidden="true" className={`relative z-10 mt-1 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${i === 2 || i === 3 ? 'bg-[#7A1530] text-white' : 'bg-brand-gold text-gray-900'}`}>{i + 1}</span>
                                    <div>
                                        {s.km && <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-gray-500">{s.km}</p>}
                                        <h3 className="mt-0.5 font-serif text-xl md:text-2xl font-bold">{s.place}</h3>
                                        <p className="mt-1.5 text-gray-700 leading-relaxed max-w-lg">{s.d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-10 rounded-lg border-l-4 border-[#7A1530] bg-[#F6EFE6] p-5">
                            <h3 className="font-semibold">About the border wait</h3>
                            <p className="mt-1 text-gray-700 leading-relaxed">
                                Crossing time is the big unknown on this route. Quiet days can be quick; weekends, the start and end of holidays
                                and big events in Doha can mean several hours. Leaving Riyadh early in the morning usually helps.
                            </p>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex min-h-[50px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                            <a href="tel:+966575806733"
                                className="inline-flex min-h-[50px] items-center justify-center rounded-md border border-gray-900 px-6 font-semibold hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                Call us
                            </a>
                        </div>
                    </div>

                    <div id="book" className="scroll-mt-24 lg:sticky lg:top-24 rounded-xl bg-white p-5 sm:p-7 shadow-xl ring-1 ring-black/5 border-t-4 border-[#7A1530]">
                        <p className={`${kicker} ${maroon}`}>Request a quote</p>
                        <h2 className="mt-2 font-serif text-2xl font-bold">Plan your trip to Qatar</h2>
                        <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with a price and a suggested departure time.</p>
                        <SalwaQuote />
                    </div>
                </div>
            </section>

            {/* ============================== PRICES */}
            <section className="bg-[#111111] text-white py-16 md:py-24" aria-labelledby="prices">
                <div className={wrap}>
                    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-center">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                            <Image src="/gmc-yukon-xl-taxi.webp" alt="GMC Yukon SUV for a Riyadh to Doha taxi" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                        </div>
                        <div>
                            <p className={`${kicker} text-brand-gold`}>Prices</p>
                            <h2 id="prices" className="font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] mt-3">Riyadh to Doha taxi fares</h2>
                            <p className="mt-4 text-white/75 leading-relaxed">One-way starting prices for the whole vehicle, not per person. SUVs are used on this route for comfort over a long day. Vehicles are subject to availability.</p>
                            <ul className="mt-8 space-y-4">
                                {PRICES.map(p => (
                                    <li key={p.name} className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center rounded-lg border border-white/15 p-5">
                                        <div>
                                            <h3 className="font-serif text-xl font-bold">{p.name}</h3>
                                            <p className="text-sm text-white/60">{p.seats}</p>
                                            <p className="mt-1 text-sm text-white/75">{p.fit}</p>
                                        </div>
                                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                                            <p className="font-serif text-2xl font-bold text-brand-gold whitespace-nowrap">{p.price}</p>
                                            <a href={p.q} className="inline-flex min-h-[44px] items-center rounded-md bg-white px-4 text-sm font-bold text-gray-900 hover:bg-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                                Quote this vehicle
                                            </a>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-5 text-sm text-white/60">Travelling as a bigger group? Ask us about larger vehicles. The final price depends on pickup, drop-off, timing and waiting.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== CHECKLIST */}
            <section className="py-16 md:py-24" aria-labelledby="checklist">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr]`}>
                    <div>
                        <p className={`${kicker} ${maroon}`}>Before you leave</p>
                        <h2 id="checklist" className={`${h2} mt-3`}>Your Saudi–Qatar border checklist</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Tick through this the night before. Entry rules depend on nationality and can change, so confirm the latest
                            requirements on the official{' '}
                            <a href="https://hayya.qa/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">Hayya</a>{' '}
                            platform. Travel documents are each passenger’s responsibility.
                        </p>
                    </div>
                    <fieldset className="rounded-xl bg-[#F6EFE6] p-6 md:p-8">
                        <legend className="sr-only">Border checklist</legend>
                        <ul className="space-y-1">
                            {CHECKLIST.map((c, i) => (
                                <li key={c}>
                                    <label htmlFor={`chk-${i}`} className="flex cursor-pointer items-start gap-4 rounded-md p-3 hover:bg-white/60">
                                        <input id={`chk-${i}`} type="checkbox" className="peer mt-0.5 h-5 w-5 flex-none accent-[#7A1530]" />
                                        <span className="text-gray-800 leading-relaxed peer-checked:text-gray-500 peer-checked:line-through">{c}</span>
                                    </label>
                                </li>
                            ))}
                        </ul>
                    </fieldset>
                </div>
            </section>

            {/* ============================== WHY PRIVATE */}
            <section className="border-y border-gray-200 py-14" aria-labelledby="why">
                <div className={wrap}>
                    <h2 id="why" className="sr-only">Why book a private car to Doha</h2>
                    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['One car, door to door', 'No changing vehicles at the border or carrying bags between taxis.'],
                            ['Your stops, your pace', 'Meal and prayer breaks planned around your day.'],
                            ['Card payments accepted', 'Payment details are confirmed with your booking.'],
                            ['English-speaking drivers', 'Available on request — mention it when you book.'],
                        ].map(([t, d]) => (
                            <li key={t}>
                                <h3 className="font-serif text-lg font-bold">{t}</h3>
                                <p className="mt-1 text-sm text-gray-600 leading-relaxed">{d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.75fr_1.25fr]`}>
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={`${kicker} ${maroon}`}>FAQ</p>
                        <h2 id="faq" className={`${h2} mt-3`}>Riyadh to Doha by taxi — questions</h2>
                        <p className="mt-4 text-gray-700">
                            Can’t find your answer? Message us on{' '}
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                        </p>
                    </div>
                    <div className="divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg group-open:text-[#7A1530]">{f.q}</h3>
                                    <span aria-hidden="true" className={`flex-none mt-1 text-xl leading-none ${maroon} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-[#F6EFE6] py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">More Qatar trips</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Doha to Riyadh', '/routes/doha-to-riyadh'],
                            ['Riyadh Airport to Doha', '/routes/riyadh-airport-to-doha'],
                            ['Riyadh to Doha Airport', '/routes/riyadh-to-doha-airport'],
                            ['Al Ahsa to Qatar', '/routes/al-ahsa-to-qatar'],
                            ['Dammam to Doha', '/routes/dammam-to-doha'],
                            ['Khobar to Doha', '/routes/khobar-to-doha'],
                            ['Qatar border taxi', '/services/qatar-border-taxi'],
                            ['GCC cross-border taxi', '/gcc-cross-border-taxi'],
                            ['Riyadh to Bahrain', '/routes/riyadh-to-bahrain'],
                            ['Riyadh to Dubai', '/routes/riyadh-to-dubai'],
                            ['Riyadh taxi', '/locations/riyadh'],
                            ['Al Ahsa taxi', '/locations/al-ahsa'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-[#7A1530] text-white">
                <div className={`${wrap} py-14 md:py-16 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Heading from Riyadh to Doha?</h2>
                        <p className="mt-2 text-white/85 max-w-xl">Send your pickup, Doha address, date and passengers — we reply with a price and a suggested departure time.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-brand-gold px-6 font-bold text-gray-900 hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Plan my trip
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
