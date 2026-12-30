import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TaifDayPlanner from './TaifDayPlanner';
import { STARTS, STOPS } from './taifTrips';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/taif';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (t: string) => `https://wa.me/966575806733?text=${encodeURIComponent(t)}`;
const WA = wa('Assalamu alaikum, I need a taxi for Taif.');

const TITLE = 'Taif Taxi | Day Trips from Makkah & Jeddah, Al Hada, Shafa & Rose Farms';
const DESCRIPTION =
    'Private taxi to Taif: Makkah to Taif and back SAR 500, Jeddah to Taif and back SAR 650 in a Toyota Camry. Al Hada, Al Shafa, rose farms and Taif city with your own driver. Book on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Taif taxi',
        'Makkah to Taif taxi',
        'Jeddah to Taif taxi',
        'Taif day trip from Makkah',
        'Al Hada taxi',
        'Al Shafa Taif',
        'Taif rose farm tour',
        'Taif to Makkah taxi',
        'private driver Taif',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const PROFILE = [
    { x: 40, y: 190, t: 'Jeddah', s: 'near sea level' },
    { x: 330, y: 168, t: 'Makkah', s: 'about 300 m' },
    { x: 560, y: 70, t: 'Al Hada', s: 'the climb' },
    { x: 760, y: 40, t: 'Taif', s: 'about 1,800 m' },
];

const ONWARD = [
    { t: 'Taif to Makkah', d: 'About 90 km · 1.5–2 h', href: '/routes/taif-to-makkah' },
    { t: 'Taif to Jeddah Airport', d: 'About 170 km · 2.5–3 h', href: '/routes/taif-to-jeddah-airport' },
    { t: 'Taif Airport to Makkah', d: 'From TIF to your hotel', href: '/routes/taif-airport-to-makkah' },
    { t: 'Taif to Madinah', d: 'Long drive · quote on WhatsApp', href: '/routes/taif-to-madinah' },
    { t: 'Taif to Al Baha', d: 'About 220 km · around 3 h', href: '/routes/taif-to-al-baha' },
    { t: 'Taif to Abha', d: 'Through the southern mountains', href: '/routes/taif-to-abha' },
    { t: 'Taif to Riyadh', d: 'About 780 km · around 8 h', href: '/routes/taif-to-riyadh' },
    { t: 'Taif to Khobar', d: 'Across the country · quote on WhatsApp', href: '/routes/taif-to-khobar' },
];

const FAQS = [
    {
        q: 'How much is a taxi from Makkah to Taif and back?',
        a: 'A Makkah to Taif day trip with return to Makkah is SAR 500 in a Toyota Camry or SAR 1,000 in a GMC Yukon, for the whole vehicle. Tell us the places you want to see and we confirm the plan and waiting time in your quotation.',
    },
    {
        q: 'How much is a taxi from Jeddah to Taif and back?',
        a: 'A Jeddah to Taif day trip with return to Jeddah is SAR 650 in a Toyota Camry or SAR 1,000 in a GMC Yukon, for the whole vehicle.',
    },
    {
        q: 'Do you do one-way trips to or from Taif?',
        a: 'Yes. One-way trips such as Taif to Makkah, Taif to Jeddah Airport or Taif to Riyadh are quoted on WhatsApp for your date and vehicle.',
    },
    {
        q: 'How long is the drive from Makkah to Taif?',
        a: 'About 90 km, usually 1.5 to 2 hours depending on the road and traffic. There are two roads: the Al Hada mountain road and the As-Sayl road.',
    },
    {
        q: 'Where is the Miqat if I go from Taif to Makkah for Umrah?',
        a: 'Pilgrims coming from Taif enter ihram at Qarn al-Manazil, at As-Sayl al-Kabir on the As-Sayl road. On the Al Hada road, Wadi Mahram is used. Tell the driver you are going for Umrah and which Miqat you want, and they will stop there.',
    },
    {
        q: 'When is the Taif rose season?',
        a: 'The roses bloom in spring, and the harvest is usually around March and April. Outside that time the farms are quieter, but the mountains and viewpoints are worth the trip all year.',
    },
    {
        q: 'Can I hire a driver by the hour in Taif?',
        a: 'Yes. A driver by the hour is SAR 100 per hour in a Toyota Camry or SAR 130 per hour in a GMC Yukon. Tell us how many hours you need when you book.',
    },
    {
        q: 'Which vehicle should I choose for the mountain roads?',
        a: 'Both are fine on the Taif roads. The Toyota Camry suits up to 4 passengers. The GMC Yukon takes up to 7 passengers and gives more room for families on a long day out.',
    },
    {
        q: 'How do I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted. Some bookings need an advance; your quotation says if yours does.',
    },
    {
        q: 'Do you have English-speaking drivers?',
        a: 'English-speaking drivers are available. Mention it when you book so we can arrange one.',
    },
];

/* ---------------------------------------------------------------- schema */

const priced = STARTS.filter(s => s.camry && s.gmc);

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
                    { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://haramtaxiservice.com/locations' },
                    { '@type': 'ListItem', position: 3, name: 'Taif', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Private taxi and day trips in Taif',
            serviceType: 'Private taxi with driver',
            url: URL,
            areaServed: { '@type': 'City', name: 'Taif', containedInPlace: { '@type': 'Country', name: 'Saudi Arabia' } },
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Taif fares',
                itemListElement: priced.flatMap(s => {
                    const name = s.id === 'jeddah' ? 'Jeddah to Taif day trip, return' : s.id === 'makkah' ? 'Makkah to Taif day trip, return' : 'Driver by the hour in Taif';
                    return [
                        { '@type': 'Offer', name: `${name} — Toyota Camry`, price: s.camry, priceCurrency: 'SAR' },
                        { '@type': 'Offer', name: `${name} — GMC Yukon`, price: s.gmc, priceCurrency: 'SAR' },
                    ];
                }),
            },
        },
        {
            '@type': 'FAQPage',
            '@id': `${URL}#faq`,
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

/* ------------------------------------------------------------------ page */

export default function TaifPage() {
    const line = PROFILE.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');

    return (
        <div className="bg-[#f6f8f3] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: mountain photo with the climb drawn across it ── */}
            <section className="relative isolate overflow-hidden bg-[#0a1428] text-white">
                <Image src="/taif-al-hada.webp" alt="Mountain road climbing through green terraces near Taif" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_60%] opacity-55" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a1428] via-[#0a1428]/75 to-[#0a1428]/20" aria-hidden="true" />
                <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:pb-20 lg:pt-10">
                    <nav aria-label="Breadcrumb" className="text-xs text-white/55">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/locations" className="hover:text-white">Locations</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white/85">Taif</span>
                    </nav>
                    <div className="mt-14 max-w-2xl sm:mt-20">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#b9d3a8]">Taif · Sarawat mountains</p>
                        <h1 className="mt-4 font-display text-[2.5rem] leading-[1.04] sm:text-6xl">Taif taxi &amp; mountain day trips</h1>
                        <p className="mt-6 text-lg leading-relaxed text-white/80">
                            Leave the heat of Makkah or Jeddah for the day. Your own car and driver up to Taif, around Al Hada, Al Shafa and the rose
                            farms, and back to your hotel the same evening.
                        </p>
                    </div>
                    <dl className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
                        {STARTS.filter(s => s.id !== 'taif').map(s => (
                            <div key={s.id} className="rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm">
                                <dt className="text-sm text-white/70">{s.label}, and back</dt>
                                <dd className="mt-1 font-display text-3xl">SAR {s.camry}<span className="ml-2 text-sm font-sans text-white/60">Camry · SAR {s.gmc?.toLocaleString('en-US')} GMC</span></dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href="#plan" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-7 font-bold text-[#0a1428] transition hover:brightness-105">
                            Plan your Taif day
                        </a>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                    <p className="mt-4 text-xs text-white/55">Prices are for the whole vehicle. Card, online and POS payments add 15% VAT.</p>
                </div>
            </section>

            {/* ── The climb: elevation profile ── */}
            <section aria-labelledby="climb" className="border-b border-[#dfe6dc] bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">Why people go</p>
                            <h2 id="climb" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">From the coast to the mountain in one morning</h2>
                            <p className="mt-4 leading-relaxed text-gray-600">
                                Taif sits high in the Sarawat mountains, so the air is noticeably cooler than in Makkah or Jeddah. From Makkah the road climbs
                                steadily, and on the Al Hada road it winds through hairpin bends with views back over the plain.
                            </p>
                            <p className="mt-3 leading-relaxed text-gray-600">
                                Makkah to Taif is about 90 km, usually 1.5 to 2 hours. Jeddah to Taif is about 170 km, usually 2.5 to 3 hours.
                            </p>
                        </div>
                        <figure className="min-w-0">
                            <svg viewBox="0 0 800 240" role="img" aria-label="Elevation rises from Jeddah near sea level to Makkah at about 300 metres and Taif at about 1,800 metres" className="h-auto w-full">
                                <defs>
                                    <linearGradient id="hill" x1="0" x2="0" y1="0" y2="1">
                                        <stop offset="0" stopColor="#4d6b4a" stopOpacity="0.35" />
                                        <stop offset="1" stopColor="#4d6b4a" stopOpacity="0.03" />
                                    </linearGradient>
                                </defs>
                                <path d={`${line} L760 220 L40 220 Z`} fill="url(#hill)" />
                                <path d={line} fill="none" stroke="#4d6b4a" strokeWidth="3" strokeLinejoin="round" />
                                <line x1="40" x2="760" y1="220" y2="220" stroke="#dfe6dc" />
                                {PROFILE.map(p => (
                                    <g key={p.t}>
                                        <circle cx={p.x} cy={p.y} r="6" fill="#0a1428" />
                                        <text x={p.x} y={p.y - 16} textAnchor={p.x > 700 ? 'end' : p.x < 100 ? 'start' : 'middle'} className="fill-[#0a1428] text-[17px] font-bold">{p.t}</text>
                                        <text x={p.x} y={p.y + 26} textAnchor={p.x > 700 ? 'end' : p.x < 100 ? 'start' : 'middle'} className="fill-gray-500 text-[13px]">{p.s}</text>
                                    </g>
                                ))}
                            </svg>
                            <figcaption className="mt-2 text-xs text-gray-500">Heights are approximate and not to scale.</figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            {/* ── Planner ── */}
            <section id="plan" aria-labelledby="plan-h" className="scroll-mt-20">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
                    <div className="max-w-2xl">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">Day-trip planner</p>
                        <h2 id="plan-h" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Plan your Taif day, see the fare</h2>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            Choose where you start, the car and the places you want to see. The plan goes to us on WhatsApp and we confirm the timing.
                        </p>
                    </div>
                    <div className="mt-8">
                        <TaifDayPlanner />
                    </div>
                </div>
            </section>

            {/* ── Places ── */}
            <section aria-labelledby="places" className="bg-white">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">Where to go</p>
                            <h2 id="places" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Places around Taif</h2>
                            <ol className="mt-8 divide-y divide-[#e7ece4] border-y border-[#e7ece4]">
                                {STOPS.map((s, i) => (
                                    <li key={s.id}>
                                        <Link href={s.href} className="group flex items-baseline gap-4 py-4">
                                            <span className="font-display text-xl text-[#4d6b4a] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block font-bold group-hover:underline">{s.t}</span>
                                                <span className="block text-sm text-gray-500">{s.s}</span>
                                            </span>
                                            <span aria-hidden="true" className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#0a1428]">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-4 text-sm text-gray-500">
                                Opening days and times for the cable car, parks and palace change. Check before you go, or ask us and we will tell you what we know.
                            </p>
                        </div>
                        <figure className="overflow-hidden rounded-3xl bg-[#0a1428] text-white">
                            <div className="relative aspect-[4/3]">
                                <Image src="/taif-rose-gardens.webp" alt="Rose fields in Taif at harvest time with mountains behind" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                            </div>
                            <figcaption className="p-6">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Rose season</p>
                                <p className="mt-2 font-display text-2xl">Spring, around March and April</p>
                                <p className="mt-2 text-sm leading-relaxed text-white/70">
                                    Taif is known for its roses and rose water. The farms are at their best during the spring harvest. If roses are the reason for
                                    your trip, send us your dates first.
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                </div>
            </section>

            {/* ── Miqat ── */}
            <section aria-labelledby="miqat" className="bg-[#0a1428] text-white">
                <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:py-16">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Taif to Makkah for Umrah</p>
                        <h2 id="miqat" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">The Miqat is on your way down</h2>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/15 p-5">
                            <p className="font-bold">Qarn al-Manazil</p>
                            <p className="mt-1 text-sm text-white/60">As-Sayl al-Kabir, on the As-Sayl road</p>
                            <p className="mt-3 text-sm leading-relaxed text-white/80">The Miqat for pilgrims coming from Taif and the Najd side. There is a mosque where you can change into ihram.</p>
                        </div>
                        <div className="rounded-2xl border border-white/15 p-5">
                            <p className="font-bold">Wadi Mahram</p>
                            <p className="mt-1 text-sm text-white/60">On the Al Hada road</p>
                            <p className="mt-3 text-sm leading-relaxed text-white/80">Used by pilgrims who go down the Al Hada road. Tell us which Miqat you want so the driver takes that road.</p>
                        </div>
                        <a href={wa('Assalamu alaikum, I need a taxi from Taif to Makkah for Umrah, with a stop at the Miqat.')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold transition-colors hover:bg-[#1a9a49] sm:col-span-2 sm:justify-self-start">
                            Book Taif to Makkah with a Miqat stop
                        </a>
                    </div>
                </div>
            </section>

            {/* ── Onward routes ── */}
            <section aria-labelledby="onward">
                <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">From Taif</p>
                    <h2 id="onward" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Onward trips from Taif</h2>
                    <p className="mt-3 max-w-2xl text-gray-600">One-way trips are quoted on WhatsApp for your date and vehicle. Distances and times are approximate.</p>
                    <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {ONWARD.map(r => (
                            <li key={r.href}>
                                <Link href={r.href} className="flex h-full flex-col rounded-2xl border border-[#dfe6dc] bg-white p-5 transition hover:border-[#4d6b4a] hover:shadow-sm">
                                    <span className="font-bold">{r.t}</span>
                                    <span className="mt-1 text-sm text-gray-500">{r.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        <Link href="/routes/makkah-to-taif" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Makkah to Taif</Link>
                        <Link href="/routes/jeddah-to-taif" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Jeddah to Taif</Link>
                        <Link href="/locations/makkah" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Makkah taxi</Link>
                        <Link href="/locations/jeddah" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Jeddah taxi</Link>
                        <Link href="/locations/madinah" className="font-semibold text-[#0a1428] underline-offset-4 hover:underline">Madinah taxi</Link>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-[#dfe6dc] bg-white">
                <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
                    <h2 id="faq" className="font-display text-3xl leading-tight sm:text-4xl">Taif taxi questions</h2>
                    <div className="mt-8 divide-y divide-[#e7ece4] border-y border-[#e7ece4]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group py-1">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                                    <span>{f.q}</span>
                                    <span aria-hidden="true" className="text-xl text-[#4d6b4a] transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Closing CTA ── */}
            <section className="bg-[#4d6b4a] text-white">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <p className="font-display text-3xl">Going up to Taif?</p>
                        <p className="mt-2 text-white/80">Send your date, pickup and the places you want to see. We reply with the plan and fare.</p>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                        <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/40 px-7 font-bold transition hover:bg-white/10">
                            Call us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
