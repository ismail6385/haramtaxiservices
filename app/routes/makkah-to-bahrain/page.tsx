import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import PacePlanner from './PacePlanner';
import { LEGS, TOTAL_KM } from './legs';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/makkah-to-bahrain';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I need a quote for a taxi from Makkah to Bahrain.')}`;

const TITLE = 'Makkah to Bahrain Taxi | Private Car via Riyadh & King Fahd Causeway';
const DESCRIPTION =
    'Private taxi from your Makkah hotel to Manama or anywhere in Bahrain: about 1,350 km via Riyadh and the King Fahd Causeway, in one day or with a night on the way. Toyota Camry or GMC Yukon, quoted on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Makkah to Bahrain taxi',
        'Makkah to Manama by car',
        'taxi from Makkah to Bahrain after Umrah',
        'Makkah to Bahrain distance',
        'King Fahd Causeway taxi',
        'Saudi to Bahrain private car',
        'GMC Yukon Makkah to Bahrain',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const DOCS = [
    { who: 'GCC citizens', need: 'National ID or passport.' },
    { who: 'Saudi residents', need: 'Iqama and a valid exit/re-entry visa.' },
    { who: 'Umrah and tourist visa holders', need: 'Your passport with a valid Saudi visa, and a Bahrain visa or eVisa unless your nationality is exempt.' },
    { who: 'Children', need: 'Their own passport or ID, the same as adults.' },
];

const QUOTE_FACTORS = [
    { t: 'Vehicle', d: 'Toyota Camry for up to 4 passengers, GMC Yukon for up to 7.' },
    { t: 'Pace', d: 'Straight through, or a night in Riyadh or Al Khobar.' },
    { t: 'Drop-off', d: 'Manama, Seef, Juffair, Muharraq, Bahrain Airport or another address.' },
    { t: 'Causeway toll', d: 'SAR 35 per car each way since February 2026; your quote says if it is included.' },
    { t: 'Payment method', d: 'Card, online and POS add 15% VAT. Cash and bank transfer do not.' },
];

const RELATED = [
    { t: 'Bahrain to Makkah', href: '/routes/bahrain-to-makkah' },
    { t: 'Madinah to Bahrain', href: '/routes/madinah-to-bahrain' },
    { t: 'Jeddah to Bahrain', href: '/routes/jeddah-to-bahrain' },
    { t: 'Riyadh to Bahrain', href: '/routes/riyadh-to-bahrain' },
    { t: 'Dammam to Bahrain', href: '/routes/dammam-to-bahrain' },
    { t: 'Makkah to Riyadh', href: '/routes/makkah-to-riyadh' },
    { t: 'Makkah to Khobar', href: '/routes/makkah-to-khobar' },
    { t: 'Makkah to Dammam', href: '/routes/makkah-to-dammam' },
];

const FAQS = [
    {
        q: 'How far is Makkah from Bahrain by road?',
        a: 'About 1,350 km. The road runs east from Makkah to Riyadh (about 870 km), on to Al Khobar on the Gulf coast (about 420 km), and over the King Fahd Causeway into Bahrain (about 60 km to Manama).',
    },
    {
        q: 'How long does the drive take?',
        a: 'Plan on 14 to 16 hours in one go, including short prayer and meal stops, plus the time at the causeway border checks, which varies. You can also split it with a night in Riyadh or Al Khobar.',
    },
    {
        q: 'How much is a taxi from Makkah to Bahrain?',
        a: 'This trip is quoted for your date, vehicle, pace and drop-off. Send the details on WhatsApp and we reply with a quotation that states the fare, waiting time and payment terms.',
    },
    {
        q: 'Do I change cars at the border?',
        a: 'No. The same car and driver take you from your Makkah hotel across the King Fahd Causeway to your address in Bahrain.',
    },
    {
        q: 'What documents do I need for the causeway?',
        a: 'Every passenger needs their own passport or GCC ID. Saudi residents need a valid exit/re-entry visa. Visitors need a Bahrain visa or eVisa unless their nationality is exempt; check evisa.gov.bh before travelling. Documents are the traveller’s responsibility.',
    },
    {
        q: 'Can I stop overnight on the way?',
        a: 'Yes. Choose a night in Riyadh or Al Khobar when you ask for a quote. You arrange your own hotel; an overnight stop changes the quote.',
    },
    {
        q: 'I have a flight from Bahrain International Airport. Can I go straight there?',
        a: 'Yes. Tell us the flight time when you book. Because border waits vary, leave a generous margin, or plan a night in Al Khobar and cross in the morning.',
    },
    {
        q: 'Which car is better for such a long trip?',
        a: 'For two or three people with light luggage a Toyota Camry is fine. For families, or anyone who wants more room over 1,350 km, the GMC Yukon takes up to 7 passengers with more luggage space.',
    },
    {
        q: 'How do I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT. Some bookings need an advance by bank transfer; your quotation says if yours does.',
    },
];

/* ---------------------------------------------------------------- schema */

const schema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'en',
            breadcrumb: {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
                    { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://haramtaxiservice.com/routes' },
                    { '@type': 'ListItem', position: 3, name: 'Makkah to Bahrain', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Makkah to Bahrain private taxi',
            serviceType: 'Private cross-border taxi with driver',
            url: URL,
            areaServed: [
                { '@type': 'City', name: 'Makkah' },
                { '@type': 'Country', name: 'Bahrain' },
            ],
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
        },
        {
            '@type': 'FAQPage',
            '@id': `${URL}#faq`,
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

/* ------------------------------------------------------------------ page */

export default function MakkahToBahrainPage() {
    return (
        <div className="bg-[#f4f6f8] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: image on top, headline overlapping into a white sheet ── */}
            <section className="relative">
                <div className="relative h-[46vh] min-h-[300px] w-full sm:h-[54vh]">
                    <Image src="/makkah-highway-scenic-route.webp" alt="GMC Yukon on the highway leaving Makkah at sunrise" fill priority sizes="100vw" className="object-cover object-[60%_55%]" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0a1428]/60 via-transparent to-transparent" aria-hidden="true" />
                    <nav aria-label="Breadcrumb" className="absolute inset-x-0 top-0 mx-auto max-w-6xl px-4 pt-6 text-xs text-white/80 sm:px-6">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/routes" className="hover:text-white">Routes</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Makkah to Bahrain</span>
                    </nav>
                </div>
                <div className="relative mx-auto -mt-24 max-w-6xl px-4 sm:-mt-32 sm:px-6">
                    <div className="rounded-3xl bg-white p-6 shadow-[0_30px_80px_-40px_rgba(10,20,40,0.5)] sm:p-10">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9a7b3f]">Hijaz → Gulf coast → Bahrain</p>
                        <h1 className="mt-3 font-display text-[2.3rem] leading-[1.05] text-[#0a1428] sm:text-5xl lg:text-6xl">Makkah to Bahrain taxi</h1>
                        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">
                            After your Umrah, go home by road in one car: from your Makkah hotel, across the Kingdom through Riyadh, over the King Fahd
                            Causeway and to your door in Bahrain. No flights, no taxi change at the border.
                        </p>
                        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-[#e3e8ed] sm:grid-cols-4">
                            {[
                                ['Distance', `about ${TOTAL_KM.toLocaleString('en-US')} km`],
                                ['On the road', '14–16 h + border'],
                                ['Vehicles', 'Camry · GMC Yukon'],
                                ['Fare', 'Quoted per trip'],
                            ].map(([k, v]) => (
                                <div key={k} className="bg-white p-4">
                                    <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">{k}</dt>
                                    <dd className="mt-1 font-bold text-[#0a1428]">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href="#plan" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#0a1428] px-7 font-bold text-white transition hover:bg-[#13213f]">
                                Plan the trip
                            </a>
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49]">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Three legs, drawn to scale ── */}
            <section aria-labelledby="legs">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">The road</p>
                    <h2 id="legs" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Three legs across the Kingdom</h2>
                    <p className="mt-3 max-w-2xl text-gray-600">The bar is drawn to scale. Most of the trip is the long run from Makkah to Riyadh; the causeway is the short last stretch.</p>

                    <div className="mt-10 flex h-3 w-full overflow-hidden rounded-full" aria-hidden="true">
                        {LEGS.map((l, i) => (
                            <span key={l.id} style={{ width: `${(l.km / TOTAL_KM) * 100}%` }} className={i === 0 ? 'bg-[#0a1428]' : i === 1 ? 'bg-[#9a7b3f]' : 'min-w-[14px] bg-[#1FAF54]'} />
                        ))}
                    </div>
                    <ol className="mt-8 grid gap-8 md:grid-cols-3">
                        {LEGS.map((l, i) => (
                            <li key={l.id}>
                                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">
                                    <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-[#0a1428]' : i === 1 ? 'bg-[#9a7b3f]' : 'bg-[#1FAF54]'}`} />
                                    Leg {i + 1}
                                </p>
                                <h3 className="mt-2 font-display text-2xl text-[#0a1428]">{l.from} → {l.to}</h3>
                                <p className="mt-1 font-semibold">about {l.km} km · {l.time}</p>
                                <p className="mt-2 text-gray-600">{l.note}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── Planner ── */}
            <section id="plan" aria-labelledby="plan-h" className="scroll-mt-24 border-y border-[#e3e8ed] bg-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">Choose your pace</p>
                        <h2 id="plan-h" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">One long day, or a night on the way?</h2>
                        <p className="mt-3 text-gray-600">Pick a pace and a departure time to see roughly when you reach each stop. Then send the plan for a quote.</p>
                    </div>
                    <div className="mt-10">
                        <PacePlanner />
                    </div>
                </div>
            </section>

            {/* ── Border ── */}
            <section aria-labelledby="border">
                <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:py-20">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">King Fahd Causeway</p>
                        <h2 id="border" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Before you reach the border</h2>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            The causeway has Saudi exit checks and Bahraini entry checks on an island in the middle. You stay in the same car through both.
                            How long it takes depends on the day and the queue, so we never promise a crossing time.
                        </p>
                        <p className="mt-3 leading-relaxed text-gray-600">
                            The toll is <strong>SAR 35 per car</strong> each way since February 2026. Your quotation says whether it is included.
                        </p>
                        <p className="mt-6 text-sm text-gray-500">
                            Visa rules change. Check{' '}
                            <a href="https://www.evisa.gov.bh/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0a1428] underline underline-offset-4">evisa.gov.bh</a>
                            {' '}before you travel. Documents are the traveller’s responsibility.
                        </p>
                    </div>
                    <dl className="divide-y divide-[#e3e8ed] rounded-2xl border border-[#e3e8ed] bg-white">
                        {DOCS.map(d => (
                            <div key={d.who} className="grid gap-1 p-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                                <dt className="font-bold text-[#0a1428]">{d.who}</dt>
                                <dd className="text-gray-600">{d.need}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ── Vehicles + what shapes the quote ── */}
            <section aria-labelledby="cars" className="bg-[#0a1428] text-white">
                <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
                    <h2 id="cars" className="font-display text-3xl leading-tight sm:text-4xl">The car for 1,350 km</h2>
                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {[
                            { img: '/toyota-camry-taxi-sedan.webp', t: 'Toyota Camry', s: 'Up to 4 passengers', d: 'Comfortable for two or three people with normal luggage.' },
                            { img: '/gmc-yukon-xl-taxi.webp', t: 'GMC Yukon', s: 'Up to 7 passengers', d: 'More legroom and luggage space for families and long days.' },
                        ].map(v => (
                            <figure key={v.t} className="overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10">
                                <div className="relative aspect-[16/9] bg-white">
                                    <Image src={v.img} alt={`${v.t} for a Makkah to Bahrain taxi`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <figcaption className="p-5">
                                    <p className="font-display text-2xl">{v.t}</p>
                                    <p className="text-sm text-brand-gold">{v.s}</p>
                                    <p className="mt-2 text-white/70">{v.d}</p>
                                </figcaption>
                            </figure>
                        ))}
                    </div>

                    <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Price</p>
                            <h3 className="mt-3 font-display text-2xl sm:text-3xl">How the fare is worked out</h3>
                            <p className="mt-3 text-white/70">
                                There is no fixed fare for this route on the website. We quote each trip, and the quotation also states the waiting time,
                                payment terms and cancellation terms.
                            </p>
                        </div>
                        <ul className="divide-y divide-white/10 border-y border-white/10">
                            {QUOTE_FACTORS.map(f => (
                                <li key={f.t} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                                    <span className="font-bold">{f.t}</span>
                                    <span className="text-white/70">{f.d}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── FAQ + related ── */}
            <section aria-labelledby="faq">
                <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.6fr_1fr] lg:py-20">
                    <div>
                        <h2 id="faq" className="font-display text-3xl leading-tight sm:text-4xl">Makkah to Bahrain questions</h2>
                        <div className="mt-8 divide-y divide-[#dde3e9] border-y border-[#dde3e9]">
                            {FAQS.map(f => (
                                <details key={f.q} className="group py-1">
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                                        <span>{f.q}</span>
                                        <span aria-hidden="true" className="text-xl text-[#9a7b3f] transition-transform group-open:rotate-45">+</span>
                                    </summary>
                                    <p className="pb-5 leading-relaxed text-gray-600">{f.a}</p>
                                </details>
                            ))}
                        </div>
                    </div>
                    <aside aria-labelledby="related">
                        <h2 id="related" className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a7b3f]">Related routes</h2>
                        <ul className="mt-4 divide-y divide-[#dde3e9] border-y border-[#dde3e9]">
                            {RELATED.map(r => (
                                <li key={r.href}>
                                    <Link href={r.href} className="group flex items-center justify-between py-3 font-semibold text-[#0a1428]">
                                        {r.t}
                                        <span aria-hidden="true" className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#0a1428]">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-sm text-gray-500">
                            Still in Makkah? See <Link href="/locations/makkah" className="font-semibold text-[#0a1428] underline underline-offset-4">Makkah taxi</Link> for
                            Miqat, Ziyarat and airport fares.
                        </p>
                    </aside>
                </div>
            </section>

            {/* ── Closing CTA ── */}
            <section className="border-t border-[#dde3e9] bg-white">
                <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="font-display text-3xl text-[#0a1428]">Heading home to Bahrain?</p>
                        <p className="mt-2 text-gray-600">Send your date, hotel and drop-off. We reply with a quotation.</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49]">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                        <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#0a1428]/30 px-7 font-bold text-[#0a1428] transition hover:bg-[#0a1428]/5">
                            Call us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
