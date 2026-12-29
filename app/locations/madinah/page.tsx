import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import MadinahFareBoard from './MadinahFareBoard';
import { FARES } from './madinahFares';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/madinah';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (t: string) => `https://wa.me/966575806733?text=${encodeURIComponent(t)}`;
const WA = wa('Assalamu alaikum, I need a private taxi in Madinah.');

const TITLE = 'Madinah Taxi | MED Airport, Ziyarat & Makkah Transfers';
const DESCRIPTION =
    'Private taxi in Madinah: MED airport to hotel from SAR 150, Madinah Ziyarat SAR 250, Madinah to Makkah SAR 400. Toyota Camry or GMC Yukon. Book on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Madinah taxi',
        'taxi in Madinah',
        'Madinah airport taxi',
        'MED airport to Madinah hotel',
        'Madinah Ziyarat taxi',
        'Madinah to Makkah taxi',
        'Madinah to Jeddah airport taxi',
        'Wadi Al-Jinn taxi',
        'private driver Madinah',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const STAGES = [
    {
        n: '01',
        t: 'Arriving in Madinah',
        lead: 'Most visitors land at Prince Mohammad bin Abdulaziz Airport (MED), come up from Jeddah Airport, or drive in from Makkah after Umrah.',
        points: [
            { k: 'From MED Airport', v: 'Around 20–30 minutes to the hotels around Masjid an-Nabawi, depending on traffic.', href: '/locations/madinah/med-airport' },
            { k: 'From Jeddah Airport', v: 'About 4 hours by road — useful when your flight lands in Jeddah but your first stay is Madinah.', href: '/routes/jeddah-airport-to-madinah' },
            { k: 'From Makkah', v: 'About 4.5 hours on the Hijrah Highway, or a longer drive via Badr if you want to stop there.', href: '/routes/makkah-to-madinah' },
        ],
    },
    {
        n: '02',
        t: 'While you stay',
        lead: 'Ziyarat, a day out to Wadi Al-Jinn, train-station runs, or a driver by the hour for shopping and errands.',
        points: [
            { k: 'Madinah Ziyarat', v: 'The historic sites around the city in one private trip, at your own pace.', href: '/services/madinah-ziyarat' },
            { k: 'Wadi Al-Jinn', v: 'Add the valley north of the city to your Ziyarat, or go on its own.', href: '/locations/madinah/wadi-al-jinn' },
            { k: 'Hourly driver', v: 'Keep one car and driver for a few hours — SAR 100/hr in a Camry, 130/hr in a GMC Yukon.', href: '/services/hourly-chauffeur' },
        ],
    },
    {
        n: '03',
        t: 'Leaving Madinah',
        lead: 'Back to the airport, on to Makkah for Umrah, or down to Jeddah for a flight home.',
        points: [
            { k: 'To Makkah', v: 'Heading for Umrah? Ask the driver to stop at the Miqat at Dhul Hulayfah (Abyar Ali) to enter ihram.', href: '/routes/madinah-to-makkah' },
            { k: 'To Jeddah Airport', v: 'About 4 hours by road. Leave enough time for check-in on top of the drive.', href: '/routes/madinah-hotel-to-jeddah-airport' },
            { k: 'To MED Airport', v: 'A short hop from central Madinah — tell us your flight time and we suggest a pickup time.', href: '/routes/madinah-hotel-to-madinah-airport' },
        ],
    },
];

const ZIYARAT = [
    { img: '/quba-mosque-madinah.webp', alt: 'Masjid Quba in Madinah', t: 'Masjid Quba', d: 'The first mosque built in Islam, south of the city centre.', href: '/locations/madinah/quba' },
    { img: '/mount-uhud-historical-site.webp', alt: 'Mount Uhud on the north side of Madinah', t: 'Mount Uhud', d: 'Site of the Battle of Uhud and the martyrs’ graveyard.', href: '/locations/madinah/mount-uhud' },
    { img: '/masjid-nabawi-green-dome.webp', alt: 'Green Dome of Masjid an-Nabawi', t: 'Around the Haram', d: 'Masjid an-Nabawi and Jannat al-Baqi are a walk from most central hotels.', href: '/locations/madinah/markaziah' },
];

const ZIYARAT_STOPS = ['Masjid Quba', 'Masjid al-Qiblatain', 'Mount Uhud & the martyrs’ graveyard', 'The Seven Mosques (Khandaq)', 'Wadi Al-Jinn (add-on)'];

const VEHICLES = [
    { name: 'Toyota Camry', seats: 'Up to 4 passengers', bags: 'About 3 suitcases', fit: 'Couples and small families with normal luggage. Lowest fare on every route.', href: '/fleet/toyota-camry', img: '/toyota-camry-taxi-sedan.webp' },
    { name: 'GMC Yukon', seats: 'Up to 7 passengers', bags: 'About 5 suitcases', fit: 'Larger families, or anyone travelling with Zamzam and full Umrah luggage.', href: '/fleet/gmc-yukon', img: '/gmc-yukon-xl-taxi.webp' },
    { name: 'Hyundai Staria', seats: 'Up to 7 passengers', bags: 'About 6 suitcases', fit: 'Families who want van space and easy sliding-door access. Ask for the fare.', href: '/fleet/hyundai-staria', img: '/hyundai-staria-family-taxi.webp' },
];

const AREAS = [
    { t: 'Markaziah', s: 'Central hotels around Masjid an-Nabawi', href: '/locations/madinah/markaziah' },
    { t: 'MED Airport', s: 'Prince Mohammad bin Abdulaziz Airport', href: '/locations/madinah/med-airport' },
    { t: 'Quba', s: 'Masjid Quba and the south of the city', href: '/locations/madinah/quba' },
    { t: 'Mount Uhud', s: 'North of the city', href: '/locations/madinah/mount-uhud' },
    { t: 'Al-Aqiq & Miqat', s: 'Dhul Hulayfah (Abyar Ali)', href: '/locations/madinah/al-aqiq' },
    { t: 'Wadi Al-Jinn', s: 'Valley trip north of Madinah', href: '/locations/madinah/wadi-al-jinn' },
];

const FURTHER = [
    { t: 'Madinah to Yanbu', href: '/routes/madinah-to-yanbu' },
    { t: 'Madinah to AlUla', href: '/routes/madinah-to-alula' },
    { t: 'Madinah Airport to AlUla', href: '/routes/madinah-airport-to-alula' },
    { t: 'Madinah to Tabuk', href: '/routes/madinah-to-tabuk' },
    { t: 'Madinah to Riyadh', href: '/routes/madinah-to-riyadh' },
    { t: 'Madinah to Dammam', href: '/routes/madinah-to-dammam' },
];

const FAQS = [
    {
        q: 'How much is a taxi from Madinah Airport to my hotel?',
        a: 'From Madinah Airport (MED) to a hotel in Madinah it is SAR 150 in a Toyota Camry or SAR 350 in a GMC Yukon, for the whole vehicle. Going back from the hotel to the airport is SAR 150 or SAR 250.',
    },
    {
        q: 'How much is a taxi from Madinah to Makkah?',
        a: 'Madinah hotel to Makkah hotel is SAR 400 in a Toyota Camry or SAR 1,000 in a GMC Yukon. Going via Badr is SAR 500 or SAR 1,200. The drive takes about 4.5 hours on the direct road.',
    },
    {
        q: 'Can we stop at the Miqat on the way from Madinah to Makkah?',
        a: 'Yes, ask for it when you book. The Miqat for travellers leaving Madinah is Dhul Hulayfah (Abyar Ali), on the edge of the city on the road to Makkah.',
    },
    {
        q: 'What does the Madinah Ziyarat include and how much is it?',
        a: 'Madinah Ziyarat is SAR 250 in a Toyota Camry or SAR 450 in a GMC Yukon. It usually covers Masjid Quba, Masjid al-Qiblatain, Mount Uhud and the Seven Mosques; tell us which places matter most to you. Adding Wadi Al-Jinn makes it SAR 350 or SAR 600.',
    },
    {
        q: 'How much is a taxi from Madinah to Jeddah Airport?',
        a: 'Madinah hotel to Jeddah Airport is SAR 400 in a Toyota Camry or SAR 1,000 in a GMC Yukon. The road journey is about 4 hours, so plan your pickup with time for check-in.',
    },
    {
        q: 'Can I get a taxi between my hotel and the Haramain train station?',
        a: 'Yes. Hotel to Madinah train station, or station to hotel, is SAR 130 in a Toyota Camry or SAR 250 in a GMC Yukon.',
    },
    {
        q: 'Which vehicle should I choose for my family?',
        a: 'A Toyota Camry suits up to 4 passengers with around 3 suitcases. For 5 to 7 passengers, or lots of luggage and Zamzam, choose a GMC Yukon or a Hyundai Staria. Tell us your passenger count and bags and we will suggest one.',
    },
    {
        q: 'How do I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted.',
    },
    {
        q: 'Do you have English-speaking drivers in Madinah?',
        a: 'English-speaking drivers are available. Mention it when you book so we can arrange one.',
    },
];

/* ---------------------------------------------------------------- schema */

const allFares = [...FARES.arrive, ...FARES.stay, ...FARES.leave].filter((f, i, a) => a.findIndex(x => x.trip === f.trip) === i);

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
                    { '@type': 'ListItem', position: 3, name: 'Madinah', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Private taxi and transfers in Madinah',
            serviceType: 'Private taxi with driver',
            url: URL,
            areaServed: { '@type': 'City', name: 'Madinah', containedInPlace: { '@type': 'Country', name: 'Saudi Arabia' } },
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: PHONE, email: 'booking@haramtaxiservice.com' },
            hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'Madinah fares',
                itemListElement: allFares.flatMap(f => [
                    { '@type': 'Offer', name: `${f.trip} — Toyota Camry`, price: f.sedan, priceCurrency: 'SAR' },
                    { '@type': 'Offer', name: `${f.trip} — GMC Yukon`, price: f.gmc, priceCurrency: 'SAR' },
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

export default function MadinahPage() {
    return (
        <div className="bg-[#faf8f3] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: ivory, arch-framed photo, fare board ── */}
            <section className="relative overflow-hidden">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8 lg:pb-20 lg:pt-12">
                    <div className="min-w-0">
                        <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
                            <Link href="/" className="hover:text-brand-navy">Home</Link>
                            <span className="mx-2">/</span>
                            <Link href="/locations" className="hover:text-brand-navy">Locations</Link>
                            <span className="mx-2">/</span>
                            <span className="text-gray-800">Madinah</span>
                        </nav>

                        <div className="mt-8 grid grid-cols-1 items-end gap-8 sm:grid-cols-[1fr_11rem] lg:grid-cols-[1fr_13rem]">
                            <div className="min-w-0">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">Al-Madinah al-Munawwarah</p>
                                <h1 className="mt-3 font-display text-[2.5rem] leading-[1.02] sm:text-5xl lg:text-[3.75rem]">
                                    Madinah taxi &amp; private transfers
                                </h1>
                            </div>
                            <div className="relative hidden aspect-[3/4] overflow-hidden rounded-t-full sm:block">
                                <Image src="/madinah-nabawi-umbrellas.webp" alt="Courtyard umbrellas at Masjid an-Nabawi, Madinah" fill priority sizes="(min-width:1024px) 13rem, 11rem" className="object-cover" />
                            </div>
                        </div>

                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-700">
                            A private car and driver for your whole Madinah trip: Madinah Airport to your hotel from <strong>SAR 150</strong>,
                            Madinah Ziyarat from <strong>SAR 250</strong>, and Madinah to Makkah from <strong>SAR 400</strong> — prices for the whole
                            vehicle, in a Toyota Camry or a GMC Yukon.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49]">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                            <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border-2 border-gray-900 px-7 font-bold transition-colors hover:bg-gray-900 hover:text-white">
                                Call us
                            </a>
                        </div>

                        <dl className="mt-10 grid max-w-xl grid-cols-3 border-t border-gray-300 pt-5 text-sm">
                            <div><dt className="text-gray-500">MED → Haram</dt><dd className="mt-1 font-semibold">≈ 20–30 min</dd></div>
                            <div><dt className="text-gray-500">To Makkah</dt><dd className="mt-1 font-semibold">≈ 4.5 hrs</dd></div>
                            <div><dt className="text-gray-500">To Jeddah Airport</dt><dd className="mt-1 font-semibold">≈ 4 hrs</dd></div>
                        </dl>
                    </div>

                    <div className="min-w-0 lg:pt-10">
                        <MadinahFareBoard />
                    </div>
                </div>
            </section>

            {/* ── Your trip in three stages ── */}
            <section aria-labelledby="stages" className="border-t border-gray-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <h2 id="stages" className="max-w-2xl font-display text-3xl leading-tight sm:text-4xl">Getting around Madinah, from arrival to departure</h2>
                    <div className="mt-12 space-y-14">
                        {STAGES.map(s => (
                            <div key={s.n} className="grid grid-cols-1 gap-6 lg:grid-cols-[5rem_0.9fr_1.6fr] lg:gap-10">
                                <span className="font-display text-5xl leading-none text-brand-gold" aria-hidden="true">{s.n}</span>
                                <div>
                                    <h3 className="text-2xl font-semibold">{s.t}</h3>
                                    <p className="mt-3 leading-relaxed text-gray-600">{s.lead}</p>
                                </div>
                                <ul className="divide-y divide-gray-200 border-y border-gray-200">
                                    {s.points.map(p => (
                                        <li key={p.k}>
                                            <Link href={p.href} className="group grid grid-cols-1 gap-1 py-4 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-5">
                                                <span className="font-semibold text-brand-navy">{p.k}</span>
                                                <span className="text-[15px] leading-relaxed text-gray-700">{p.v}</span>
                                                <span className="hidden text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-gold sm:inline" aria-hidden="true">→</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Ziyarat ── */}
            <section aria-labelledby="ziyarat" className="bg-[#0a1428] text-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-end">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">Madinah Ziyarat</p>
                            <h2 id="ziyarat" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Visit the historic sites with your own driver</h2>
                            <p className="mt-4 leading-relaxed text-white/70">
                                SAR 250 in a Toyota Camry or SAR 450 in a GMC Yukon. Add Wadi Al-Jinn for SAR 350 / 600. You choose the
                                order and how long to spend at each stop.
                            </p>
                        </div>
                        <ol className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-white/85 lg:justify-end">
                            {ZIYARAT_STOPS.map((z, i) => (
                                <li key={z} className="flex items-baseline gap-2"><span className="text-xs text-brand-gold tabular-nums">{i + 1}</span>{z}</li>
                            ))}
                        </ol>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-[1.3fr_1fr_1fr]">
                        {ZIYARAT.map((z, i) => (
                            <Link key={z.t} href={z.href} className="group relative block overflow-hidden rounded-2xl">
                                <div className={`relative ${i === 0 ? 'aspect-[4/3] md:aspect-auto md:h-full md:min-h-[22rem]' : 'aspect-[4/3] md:aspect-[3/4]'}`}>
                                    <Image src={z.img} alt={z.alt} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" aria-hidden="true" />
                                    <div className="absolute inset-x-0 bottom-0 p-5">
                                        <h3 className="font-display text-xl">{z.t}</h3>
                                        <p className="mt-1 text-sm text-white/75">{z.d}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                        <a href={wa('Assalamu alaikum, I would like to book a Madinah Ziyarat.\nDate: \nPassengers: \nAdd Wadi Al-Jinn: yes / no')} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-brand-gold px-6 font-bold text-[#0a1428] transition hover:brightness-105">
                            Book a Ziyarat on WhatsApp
                        </a>
                        <Link href="/services/madinah-ziyarat" className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/25 px-6 font-semibold transition hover:border-brand-gold hover:text-brand-gold">
                            Ziyarat details
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── Vehicles ── */}
            <section aria-labelledby="cars" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <h2 id="cars" className="font-display text-3xl sm:text-4xl">Which car for your group?</h2>
                    <p className="max-w-md text-gray-600">Count passengers and large suitcases — that decides the vehicle more than anything else.</p>
                </div>
                <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
                    {VEHICLES.map(v => (
                        <Link key={v.name} href={v.href} className="group grid grid-cols-[6.5rem_1fr] items-center gap-4 py-5 sm:grid-cols-[10rem_12rem_1fr_auto] sm:gap-8">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gray-100">
                                <Image src={v.img} alt={v.name} fill sizes="10rem" className="object-cover" />
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-lg font-semibold group-hover:text-brand-navy">{v.name}</h3>
                                <p className="text-sm text-gray-500">{v.seats} · {v.bags}</p>
                            </div>
                            <p className="col-span-2 text-[15px] leading-relaxed text-gray-700 sm:col-span-1">{v.fit}</p>
                            <span className="hidden text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-brand-gold sm:inline" aria-hidden="true">→</span>
                        </Link>
                    ))}
                </div>
                <p className="mt-4 text-sm text-gray-500">Bigger group? Ask on WhatsApp about vans and minibuses. Child seats can be requested and are subject to availability.</p>
            </section>

            {/* ── Practical notes ── */}
            <section aria-labelledby="notes" className="border-y border-gray-200 bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-8 lg:py-20">
                    <div className="relative hidden aspect-[4/5] overflow-hidden rounded-t-[12rem] lg:block">
                        <Image src="/madinah-night-view.webp" alt="Madinah at night" fill sizes="35vw" className="object-cover" />
                    </div>
                    <div className="min-w-0">
                        <h2 id="notes" className="font-display text-3xl sm:text-4xl">Good to know before you book</h2>
                        <dl className="mt-8 space-y-7">
                            <div>
                                <dt className="font-semibold">Send your hotel name, not just the area</dt>
                                <dd className="mt-1.5 leading-relaxed text-gray-600">Central Madinah has many hotels close together around the Haram. The exact hotel name — or a Google Maps pin — gets you dropped at the right entrance.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold">Arriving by air? Add your flight number</dt>
                                <dd className="mt-1.5 leading-relaxed text-gray-600">Include the flight number and landing time with your booking so the pickup is planned around your arrival.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold">Going on to Makkah for Umrah</dt>
                                <dd className="mt-1.5 leading-relaxed text-gray-600">Tell us if you want to stop at the Miqat at Dhul Hulayfah (Abyar Ali) to enter ihram. It is on the way out of the city, so it fits naturally into the journey.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold">Visiting the Rawdah</dt>
                                <dd className="mt-1.5 leading-relaxed text-gray-600">Entry to the Rawdah in Masjid an-Nabawi needs a time slot booked through the Nusuk app. Book that first, then plan your transport around it.</dd>
                            </div>
                            <div>
                                <dt className="font-semibold">Paying</dt>
                                <dd className="mt-1.5 leading-relaxed text-gray-600">Cash, bank transfer or card. Card, online and POS payments add 15% VAT; cash and bank transfer are charged at the quoted fare.</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* ── Areas & onward routes ── */}
            <section aria-labelledby="areas" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    <div>
                        <h2 id="areas" className="font-display text-2xl sm:text-3xl">Areas in and around Madinah</h2>
                        <ul className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                            {AREAS.map(a => (
                                <li key={a.href} className="border-b border-gray-200">
                                    <Link href={a.href} className="group block py-3.5">
                                        <span className="font-semibold group-hover:text-brand-navy">{a.t}</span>
                                        <span className="block text-sm text-gray-500">{a.s}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl">Further from Madinah</h2>
                        <p className="mt-3 text-gray-600">Longer drives are priced per trip — ask on WhatsApp for a fare.</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {FURTHER.map(f => (
                                <li key={f.href}>
                                    <Link href={f.href} className="inline-flex min-h-[40px] items-center rounded-full border border-gray-300 px-4 text-sm font-medium transition hover:border-brand-navy hover:bg-brand-navy hover:text-white">
                                        {f.t}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-gray-200 bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-24">
                    <div>
                        <h2 id="faq" className="font-display text-3xl leading-tight sm:text-4xl">Madinah taxi questions</h2>
                        <p className="mt-4 text-gray-600">Still unsure? Send your question on WhatsApp.</p>
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">
                            Ask on WhatsApp →
                        </a>
                    </div>
                    <div className="divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span className="shrink-0 text-2xl font-light text-brand-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="pb-5 pr-8 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Closing CTA ── */}
            <section className="relative overflow-hidden bg-[#0a1428] text-white">
                <Image src="/masjid-nabawi-madinah.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" />
                <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <div>
                        <h2 className="font-display text-3xl sm:text-4xl">Planning your days in Madinah?</h2>
                        <p className="mt-2 max-w-xl text-white/75">Send your dates, hotel and the trips you need — airport, Ziyarat, Makkah — and we quote them together.</p>
                    </div>
                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            WhatsApp us
                        </a>
                        <Link href="/booking" className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/30 px-7 font-semibold transition hover:border-brand-gold hover:text-brand-gold">
                            Booking form
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
