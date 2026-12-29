import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import MakkahItinerary from './MakkahItinerary';
import { TRIPS } from './makkahFares';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/makkah';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (t: string) => `https://wa.me/966575806733?text=${encodeURIComponent(t)}`;
const WA = wa('Assalamu alaikum, I need a private taxi in Makkah.');

const TITLE = 'Makkah Taxi | Jeddah Airport, Miqat, Ziyarat & Madinah Transfers';
const DESCRIPTION =
    'Private taxi in Makkah: Jeddah Airport to Makkah SAR 300, Masjid Aisha Miqat SAR 130, Makkah Ziyarat SAR 250, Makkah to Madinah SAR 400. Camry or GMC Yukon, book on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Makkah taxi',
        'taxi in Makkah',
        'Jeddah airport to Makkah taxi',
        'Masjid Aisha taxi',
        'Tan’eem Miqat taxi',
        'Ji’ranah Miqat taxi',
        'Makkah Ziyarat taxi',
        'Makkah to Madinah taxi',
        'Makkah to Taif taxi',
        'private driver Makkah',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const MIQAT = [
    {
        t: 'Masjid Aisha (Tan’eem)',
        price: 'SAR 130 Camry · SAR 250 GMC',
        d: 'The nearest Miqat to the Haram, on the north side of Makkah. The usual choice for another Umrah during your stay.',
    },
    {
        t: 'Ji’ranah',
        price: 'SAR 150 Camry · SAR 300 GMC',
        d: 'Further out from the city centre. Some pilgrims prefer it; the round trip takes longer than Tan’eem.',
    },
];

const ZIYARAT = [
    { img: '/jabal-al-nour-hira-cave.webp', alt: 'Path up Jabal al-Nour to the Cave of Hira', t: 'Jabal al-Nour', s: 'The mountain of the Cave of Hira', href: '/locations/makkah/jabal-al-nour' },
    { img: '/mina-tent-city-makkah.webp', alt: 'The tents of Mina outside Makkah', t: 'Mina', s: 'The valley of tents', href: '/locations/makkah/mina' },
    { img: '/makkah-royal-clock-tower.webp', alt: 'The clock tower beside Masjid al-Haram', t: 'Around the Haram', s: 'Hotels, drop-off points and access', href: '/locations/makkah/masjid-al-haram' },
];

const AREAS = [
    { t: 'Masjid al-Haram area', s: 'Central hotels and access points', href: '/locations/makkah/masjid-al-haram' },
    { t: 'Aziziyah', s: 'Hotels between the Haram and Mina', href: '/locations/makkah/aziziyah' },
    { t: 'Mina', s: 'Valley east of the city', href: '/locations/makkah/mina' },
    { t: 'Muzdalifah', s: 'Between Mina and Arafat', href: '/locations/makkah/muzdalifah' },
    { t: 'Arafat', s: 'Plain of Arafat and Jabal al-Rahmah', href: '/locations/makkah/arafat' },
    { t: 'Jabal al-Nour', s: 'Cave of Hira', href: '/locations/makkah/jabal-al-nour' },
];

const FURTHER = [
    { t: 'Makkah to Taif', href: '/routes/makkah-to-taif' },
    { t: 'Makkah to Badr', href: '/routes/makkah-to-badr' },
    { t: 'Makkah to Madinah Airport', href: '/routes/makkah-to-madinah-airport' },
    { t: 'Makkah to Riyadh', href: '/routes/makkah-to-riyadh' },
    { t: 'Makkah to Dammam', href: '/routes/makkah-to-dammam' },
    { t: 'Jeddah taxi', href: '/locations/jeddah' },
    { t: 'Madinah taxi', href: '/locations/madinah' },
];

const FAQS = [
    {
        q: 'How much is a taxi from Jeddah Airport to Makkah?',
        a: 'From Jeddah Airport to a hotel in Makkah it is SAR 300 in a Toyota Camry or SAR 450 in a GMC Yukon, for the whole vehicle. If you arrive on a tourist visa or an Umrah visa, a SAR 90 airport parking fee is added.',
    },
    {
        q: 'How much is a taxi from Makkah to Masjid Aisha for Umrah?',
        a: 'Makkah to the Miqat at Masjid Aisha (Tan’eem) and back is SAR 130 in a Toyota Camry or SAR 250 in a GMC Yukon. Ji’ranah Miqat and back is SAR 150 or SAR 300.',
    },
    {
        q: 'How much is a taxi from Makkah to Madinah?',
        a: 'Makkah hotel to Madinah hotel is SAR 400 in a Toyota Camry or SAR 1,000 in a GMC Yukon. Via Badr it is SAR 500 or SAR 1,200. The drive is about 4.5 hours on the direct road.',
    },
    {
        q: 'How much is a taxi from Makkah to Jeddah Airport?',
        a: 'Makkah hotel to Jeddah Airport is SAR 250 in a Toyota Camry or SAR 450 in a GMC Yukon. Leave enough time for traffic leaving Makkah and for airport check-in.',
    },
    {
        q: 'What does the Makkah Ziyarat include?',
        a: 'Makkah Ziyarat is SAR 250 in a Toyota Camry or SAR 450 in a GMC Yukon. It usually covers places such as Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah and Arafat. Tell us which places matter most to you.',
    },
    {
        q: 'Can the taxi drop us right at Masjid al-Haram?',
        a: 'Cars cannot drive up to the Haram itself, and roads close to it are often closed, especially around prayer times and in busy seasons. The driver drops you as close to your hotel as the traffic rules allow at that time.',
    },
    {
        q: 'Do you provide transport between Mina, Muzdalifah and Arafat during Hajj?',
        a: 'Movement between the holy sites on the days of Hajj is organised through official Hajj packages. Outside the Hajj days you can visit Mina, Muzdalifah and Arafat as part of a Makkah Ziyarat.',
    },
    {
        q: 'I am on an Umrah visa. Anything I should know?',
        a: 'Umrah visa holders are transported in a Nusuk-registered vehicle. At Jeddah Airport, arrivals on an Umrah or tourist visa pay a SAR 90 airport parking fee on top of the fare.',
    },
    {
        q: 'How do I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted.',
    },
    {
        q: 'Do you have English-speaking drivers in Makkah?',
        a: 'English-speaking drivers are available. Mention it when you book so we can arrange one.',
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
                    { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://haramtaxiservice.com/locations' },
                    { '@type': 'ListItem', position: 3, name: 'Makkah', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Private taxi and transfers in Makkah',
            serviceType: 'Private taxi with driver',
            url: URL,
            areaServed: { '@type': 'City', name: 'Makkah', containedInPlace: { '@type': 'Country', name: 'Saudi Arabia' } },
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Makkah fares',
                itemListElement: TRIPS.filter((t, i, a) => a.findIndex(x => x.trip === t.trip) === i).flatMap(t => [
                    { '@type': 'Offer', name: `${t.trip} — Toyota Camry`, price: t.camry, priceCurrency: 'SAR' },
                    { '@type': 'Offer', name: `${t.trip} — GMC Yukon`, price: t.gmc, priceCurrency: 'SAR' },
                ]),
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

export default function MakkahPage() {
    return (
        <div className="bg-[#fbf8f1] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: centred, under the minarets ── */}
            <section className="relative isolate overflow-hidden bg-[#070d1c] text-white">
                <Image src="/makkah-haram-night-view.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_35%] opacity-45" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#070d1c]/70 via-[#070d1c]/40 to-[#070d1c]" aria-hidden="true" />
                <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 text-center sm:px-6 lg:pb-24 lg:pt-10">
                    <nav aria-label="Breadcrumb" className="text-left text-xs text-white/55 sm:text-center">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/locations" className="hover:text-white">Locations</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white/85">Makkah</span>
                    </nav>
                    <p className="mt-16 text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-gold sm:mt-24">Makkah al-Mukarramah</p>
                    <h1 className="mt-4 font-display text-[2.6rem] leading-[1.03] sm:text-6xl lg:text-7xl">Makkah taxi &amp; Umrah transfers</h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
                        Your own car and driver in Makkah: Jeddah Airport to your hotel from <strong className="text-white">SAR 300</strong>, Masjid Aisha
                        Miqat from <strong className="text-white">SAR 130</strong>, Ziyarat from <strong className="text-white">SAR 250</strong> and on to
                        Madinah from <strong className="text-white">SAR 400</strong>. Prices are for the whole vehicle.
                    </p>
                    <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <a href="#plan" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold px-7 font-bold text-[#070d1c] transition hover:brightness-105">
                            Build your Makkah plan
                        </a>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            WhatsApp {PHONE_DISPLAY}
                        </a>
                    </div>
                    <dl className="mx-auto mt-14 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5 text-sm">
                        <div><dt className="text-white/50">Jeddah Airport</dt><dd className="mt-1 font-semibold">≈ 1–1.5 hrs</dd></div>
                        <div><dt className="text-white/50">Masjid Aisha</dt><dd className="mt-1 font-semibold">North of the Haram</dd></div>
                        <div><dt className="text-white/50">Madinah</dt><dd className="mt-1 font-semibold">≈ 4.5 hrs</dd></div>
                    </dl>
                </div>
            </section>

            {/* ── Itinerary builder ── */}
            <section id="plan" aria-labelledby="plan-title" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="mb-8 max-w-2xl">
                    <h2 id="plan-title" className="font-display text-3xl sm:text-4xl">Plan your whole stay in one message</h2>
                    <p className="mt-3 text-gray-600">Tick what you need — arrival, Miqat trips, Ziyarat, a day in Taif, onward to Madinah — and send the list to us in one go.</p>
                </div>
                <MakkahItinerary />
            </section>

            {/* ── Another Umrah: Miqat ── */}
            <section aria-labelledby="miqat" className="border-y border-[#e9dfca] bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.3fr] lg:px-8 lg:py-20">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9a7b3f]">Another Umrah from Makkah</p>
                        <h2 id="miqat" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Going out to the Miqat</h2>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            If you are already in Makkah and want to perform another Umrah, you leave the Haram boundary to enter ihram. The driver
                            takes you there, waits while you prepare, and brings you back to the Haram area.
                        </p>
                        <a href={wa('Assalamu alaikum, I would like a car to Masjid Aisha (Tan’eem) Miqat and back.\nDate & time: \nPassengers: \nHotel: ')} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#0a1428] px-6 font-bold text-white transition hover:bg-[#13213f]">
                            Book a Miqat trip
                        </a>
                    </div>
                    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#e9dfca] bg-[#e9dfca] sm:grid-cols-2">
                        {MIQAT.map(m => (
                            <div key={m.t} className="bg-[#fbf8f1] p-6">
                                <h3 className="font-display text-2xl">{m.t}</h3>
                                <p className="mt-1 text-sm font-semibold text-[#9a7b3f]">{m.price}</p>
                                <p className="mt-3 leading-relaxed text-gray-700">{m.d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Ziyarat ── */}
            <section aria-labelledby="ziyarat" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h2 id="ziyarat" className="font-display text-3xl sm:text-4xl">Makkah Ziyarat</h2>
                        <p className="mt-2 max-w-xl text-gray-600">SAR 250 in a Camry or SAR 450 in a GMC Yukon — the historic places around Makkah at your own pace.</p>
                    </div>
                    <Link href="/routes/makkah-ziyarat-tour" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Ziyarat details →</Link>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-[1.4fr_1fr_1fr]">
                    {ZIYARAT.map((z, i) => (
                        <Link key={z.t} href={z.href} className={`group relative block overflow-hidden rounded-2xl ${i === 0 ? 'col-span-2 md:col-span-1 md:row-span-1' : ''}`}>
                            <div className={`relative ${i === 0 ? 'aspect-[16/10] md:aspect-[4/5]' : 'aspect-[4/5]'}`}>
                                <Image src={z.img} alt={z.alt} fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" aria-hidden="true" />
                                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                                    <h3 className="font-display text-lg sm:text-xl">{z.t}</h3>
                                    <p className="text-xs text-white/75 sm:text-sm">{z.s}</p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* ── Practical: drop-off, Hajj, visas ── */}
            <section aria-labelledby="know" className="bg-[#0a1428] text-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 id="know" className="max-w-2xl font-display text-3xl leading-tight sm:text-4xl">What to know about getting around Makkah</h2>
                    <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
                        {[
                            ['Drop-off near the Haram', 'Cars cannot drive up to Masjid al-Haram, and nearby roads often close around prayer times and in busy seasons. The driver drops you as close to your hotel as the rules allow at that moment — send the exact hotel name.'],
                            ['Arriving on an Umrah visa', 'Umrah visa holders are transported in a Nusuk-registered vehicle. At Jeddah Airport, arrivals on an Umrah or tourist visa pay a SAR 90 airport parking fee on top of the fare.'],
                            ['During the days of Hajj', 'Movement between Mina, Muzdalifah and Arafat on the days of Hajj is organised through official Hajj packages. Outside those days, these sites can be part of a Makkah Ziyarat.'],
                            ['Choosing the vehicle', 'Toyota Camry for up to 4 passengers and about 3 suitcases. GMC Yukon for up to 7 passengers, or when you carry Zamzam and full Umrah luggage. Ask about vans for larger groups.'],
                        ].map(([t, d]) => (
                            <div key={t} className="border-t border-white/15 pt-5">
                                <h3 className="text-lg font-semibold text-brand-gold">{t}</h3>
                                <p className="mt-2 leading-relaxed text-white/75">{d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Areas & further ── */}
            <section aria-labelledby="areas" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
                    <div>
                        <h2 id="areas" className="font-display text-2xl sm:text-3xl">Areas of Makkah</h2>
                        <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                            {AREAS.map(a => (
                                <li key={a.href} className="border-b border-[#e9dfca]">
                                    <Link href={a.href} className="group block py-3.5">
                                        <span className="font-semibold group-hover:text-brand-navy">{a.t}</span>
                                        <span className="block text-sm text-gray-500">{a.s}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl">Beyond Makkah</h2>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {FURTHER.map(f => (
                                <li key={f.href}>
                                    <Link href={f.href} className="inline-flex min-h-[40px] items-center rounded-full border border-[#d9cba9] px-4 text-sm font-medium transition hover:border-brand-navy hover:bg-brand-navy hover:text-white">{f.t}</Link>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-gray-500">Longer routes are quoted per trip on WhatsApp.</p>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-[#e9dfca] bg-white">
                <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 id="faq" className="text-center font-display text-3xl sm:text-4xl">Makkah taxi questions</h2>
                    <div className="mt-10 divide-y divide-[#e9dfca] border-y border-[#e9dfca]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span className="shrink-0 text-2xl font-light text-[#9a7b3f] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="pb-5 pr-8 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Closing ── */}
            <section className="bg-[#f3ead6]">
                <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6">
                    <h2 className="font-display text-3xl">Ready when you land</h2>
                    <p className="max-w-xl text-gray-700">Send your flight, hotel and dates. We reply with the fares and the vehicle, and nothing is booked until you confirm.</p>
                    <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49]">WhatsApp us</a>
                        <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-[#0a1428] px-7 font-bold transition hover:bg-[#0a1428] hover:text-white">Call {PHONE_DISPLAY}</a>
                        <Link href="/booking" className="inline-flex min-h-[52px] items-center justify-center px-4 font-semibold text-brand-navy underline underline-offset-4">Booking form</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
