import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import TravellerPicker from './TravellerPicker';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/dammam-to-madinah';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I would like a price for a private taxi from Dammam to Madinah.')}`;

const TITLE = 'Dammam to Madinah Taxi | Private Car for Umrah, ≈1,200 km';
const DESCRIPTION =
    'Private taxi from Dammam, Khobar or Dhahran to your Madinah hotel: about 1,200–1,250 km via Riyadh and Qassim, 11–12 hours of driving. Camry, GMC Yukon or Staria. Fare on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'Dammam to Madinah taxi',
        'taxi from Dammam to Madinah',
        'Khobar to Madinah taxi',
        'Eastern Province to Madinah by car',
        'Dammam to Madinah distance by road',
        'Umrah taxi from Dammam',
        'private driver Dammam Madinah',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const DAY = [
    { at: 'Start', place: 'Dammam, Khobar or Dhahran', d: 'Pickup at your home, hotel or King Fahd Airport (DMM). An early start is easiest.' },
    { at: '≈ 4 hrs', place: 'Riyadh', d: 'The first long stretch on Highway 40. A natural stop for breakfast or prayer.' },
    { at: '≈ 7–8 hrs', place: 'Al-Qassim', d: 'Buraidah and Unaizah area — good for lunch and a proper break.' },
    { at: '≈ 11–12 hrs', place: 'Madinah', d: 'Drop-off at your hotel. Add the time you spend at stops on top.' },
];

const PICKUPS = [
    { t: 'Dammam', href: '/locations/dammam' },
    { t: 'Al Khobar', href: '/locations/khobar' },
    { t: 'Dhahran', href: '/locations/dhahran' },
    { t: 'Jubail', href: '/locations/jubail' },
    { t: 'Qatif', href: '/locations/qatif' },
];

const MADINAH_FARES = [
    { t: 'Madinah Ziyarat', camry: '250', gmc: '450' },
    { t: 'Ziyarat + Wadi Al-Jinn', camry: '350', gmc: '600' },
    { t: 'Madinah hotel → Makkah hotel', camry: '400', gmc: '1,000' },
    { t: 'Madinah → Makkah via Badr', camry: '500', gmc: '1,200' },
    { t: 'Madinah hotel → Madinah Airport', camry: '150', gmc: '250' },
];

const FAQS = [
    {
        q: 'How far is Dammam from Madinah by road?',
        a: 'About 1,200–1,250 km, depending on your exact pickup point in the Eastern Province and your hotel in Madinah. The usual route goes west through Riyadh and Al-Qassim.',
    },
    {
        q: 'How long does a taxi from Dammam to Madinah take?',
        a: 'About 11–12 hours of driving. With stops for prayer, meals and fuel, plan for a full day on the road.',
    },
    {
        q: 'How much is a private taxi from Dammam to Madinah?',
        a: 'We quote this route per trip because the fare depends on the vehicle and the exact pickup and drop-off. Send your pickup city, Madinah hotel, date, passengers and suitcases on WhatsApp and we reply with the price before anything is booked.',
    },
    {
        q: 'Can I be picked up in Khobar, Dhahran or Jubail instead of Dammam?',
        a: 'Yes. Pickup can be anywhere in the Eastern Province you give us, including Khobar, Dhahran, Jubail, Qatif or King Fahd International Airport. Distances from Jubail are a little longer.',
    },
    {
        q: 'Can we split the journey over two days?',
        a: 'Ask when you book. We will tell you whether an overnight split can be arranged for your dates and how it changes the fare. Hotel costs on the way are your own.',
    },
    {
        q: 'Which vehicle is best for Dammam to Madinah?',
        a: 'For one or two people a Toyota Camry is fine. For families, elderly passengers or full Umrah luggage, the GMC Yukon or Hyundai Staria gives far more room over 1,200 km.',
    },
    {
        q: 'Can you take us on to Makkah after Madinah?',
        a: 'Yes. Madinah hotel to Makkah hotel is SAR 400 in a Toyota Camry or SAR 1,000 in a GMC Yukon. You can ask for a stop at the Miqat at Dhul Hulayfah (Abyar Ali) on the way.',
    },
    {
        q: 'How can I pay?',
        a: 'Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank transfer are charged at the fare quoted. Part payment in advance by bank transfer is possible.',
    },
];

const RELATED = [
    { t: 'Madinah to Dammam', href: '/routes/madinah-to-dammam' },
    { t: 'Khobar to Madinah', href: '/routes/khobar-to-madinah' },
    { t: 'Dammam Airport to Madinah', href: '/routes/dammam-airport-to-madinah' },
    { t: 'Jubail to Madinah', href: '/routes/jubail-to-madinah' },
    { t: 'Dammam to Makkah', href: '/routes/dammam-to-makkah' },
    { t: 'Dammam to Riyadh', href: '/routes/dammam-to-riyadh' },
    { t: 'Riyadh to Madinah', href: '/routes/riyadh-to-madinah' },
    { t: 'Madinah taxi & Ziyarat', href: '/locations/madinah' },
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
                    { '@type': 'ListItem', position: 3, name: 'Dammam to Madinah', item: URL },
                ],
            },
        },
        {
            '@type': 'TaxiService',
            '@id': `${URL}#service`,
            name: 'Dammam to Madinah private taxi',
            serviceType: 'Intercity private transfer with driver',
            url: URL,
            description: 'Door-to-door private car with driver from Dammam, Khobar or Dhahran to Madinah, about 1,200–1,250 km.',
            areaServed: [
                { '@type': 'City', name: 'Dammam' },
                { '@type': 'City', name: 'Al Khobar' },
                { '@type': 'City', name: 'Dhahran' },
                { '@type': 'City', name: 'Madinah' },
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

export default function DammamToMadinahPage() {
    return (
        <div className="bg-[#f6f4ee] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: split, Gulf on the left, Madinah on the right ── */}
            <section className="grid grid-cols-1 lg:min-h-[36rem] lg:grid-cols-[1.05fr_1fr]">
                <div className="flex flex-col justify-center bg-[#0a1428] px-4 py-10 text-white sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14">
                    <nav aria-label="Breadcrumb" className="text-xs text-white/50">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/routes" className="hover:text-white">Routes</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white/80">Dammam to Madinah</span>
                    </nav>
                    <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">Eastern Province → Al-Madinah</p>
                    <h1 className="mt-3 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem]">Dammam to Madinah private taxi</h1>
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                        One car and one driver from your door in Dammam, Khobar or Dhahran to your hotel in Madinah — about
                        <strong className="text-white"> 1,200–1,250 km</strong> and <strong className="text-white">11–12 hours</strong> of driving via Riyadh
                        and Al-Qassim. No flights, no connections, all your luggage with you.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold transition-colors hover:bg-[#1a9a49]">
                            Get the fare on WhatsApp
                        </a>
                        <a href={`tel:${PHONE}`} className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/30 px-7 font-semibold transition hover:border-brand-gold hover:text-brand-gold">
                            Call {PHONE_DISPLAY}
                        </a>
                    </div>
                    <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
                        <div><dt className="text-xs text-white/50">Distance</dt><dd className="font-display text-2xl">≈ 1,200 km</dd></div>
                        <div><dt className="text-xs text-white/50">Driving</dt><dd className="font-display text-2xl">11–12 hrs</dd></div>
                        <div><dt className="text-xs text-white/50">Seats</dt><dd className="font-display text-2xl">4 or 7</dd></div>
                    </dl>
                </div>
                <div className="relative min-h-[16rem] sm:min-h-[22rem]">
                    <Image src="/masjid-nabawi-green-dome.webp" alt="The Green Dome of Masjid an-Nabawi in Madinah" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    <div className="absolute bottom-4 left-4 hidden w-40 overflow-hidden rounded-lg border-4 border-white shadow-xl sm:block lg:bottom-8 lg:left-8 lg:w-52">
                        <div className="relative aspect-[4/3]">
                            <Image src="/khobar-water-tower.webp" alt="Khobar Water Tower on the Gulf coast" fill sizes="13rem" className="object-cover" />
                        </div>
                        <p className="bg-white px-2 py-1 text-[11px] font-semibold text-gray-700">From the Gulf coast</p>
                    </div>
                </div>
            </section>

            {/* ── Who is travelling ── */}
            <section aria-labelledby="who" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <h2 id="who" className="font-display text-3xl sm:text-4xl">Who is making the trip?</h2>
                <p className="mt-3 max-w-2xl text-gray-600">A 12-hour drive feels very different for a couple than for a family with small children. Pick yours for a vehicle suggestion and tips.</p>
                <div className="mt-8">
                    <TravellerPicker />
                </div>
            </section>

            {/* ── The day on the road ── */}
            <section aria-labelledby="day" className="border-y border-gray-200 bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:px-8 lg:py-24">
                    <div>
                        <h2 id="day" className="font-display text-3xl leading-tight sm:text-4xl">What the day looks like</h2>
                        <p className="mt-4 leading-relaxed text-gray-600">
                            Times are driving time from pickup and change with traffic, weather and how long you stop. Tell the driver whenever
                            you want a break.
                        </p>
                        <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
                            <Image src="/qassim-dates-market.webp" alt="Dates market in Al-Qassim" fill sizes="30vw" className="object-cover" />
                        </div>
                    </div>
                    <ol className="relative border-l-2 border-gray-200 pl-8">
                        {DAY.map((s, i) => (
                            <li key={s.place} className={i < DAY.length - 1 ? 'pb-10' : ''}>
                                <span className={`absolute -left-[9px] mt-1.5 h-4 w-4 rounded-full border-2 ${i === 0 || i === DAY.length - 1 ? 'border-brand-gold bg-brand-gold' : 'border-gray-400 bg-white'}`} aria-hidden="true" />
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">{s.at}</p>
                                <h3 className="mt-1 text-xl font-semibold">{s.place}</h3>
                                <p className="mt-1.5 leading-relaxed text-gray-600">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── Taxi vs flying ── */}
            <section aria-labelledby="why" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
                    <div>
                        <h2 id="why" className="font-display text-3xl leading-tight sm:text-4xl">Why drive 1,200 km instead of flying?</h2>
                        <p className="mt-4 leading-relaxed text-gray-700">
                            Flying is quicker in the air, but the trip still means getting to King Fahd Airport, checking in, landing in Madinah
                            and finding a car to your hotel. By road you leave from your own door and arrive at your hotel entrance.
                        </p>
                    </div>
                    <ul className="divide-y divide-gray-300 border-y border-gray-300">
                        {[
                            ['Luggage', 'Bring what the vehicle fits — Zamzam on the way back, family suitcases, no airline weight limits.'],
                            ['Families', 'Children, elderly parents and everyone travels together in one vehicle.'],
                            ['Door to door', 'No airport transfers at either end.'],
                            ['Your pace', 'Stop for prayer, food or rest whenever you ask.'],
                        ].map(([k, v]) => (
                            <li key={k} className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                                <span className="font-semibold">{k}</span>
                                <span className="text-gray-700">{v}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── Once you are in Madinah ── */}
            <section aria-labelledby="next" className="bg-[#0a1428] text-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-start">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">After you arrive</p>
                            <h2 id="next" className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Ziyarat, then on to Makkah</h2>
                            <p className="mt-4 leading-relaxed text-white/70">
                                Doing Madinah first and Umrah in Makkah after? These Madinah trips are priced for the whole vehicle, in SAR.
                            </p>
                            <Link href="/locations/madinah" className="mt-6 inline-flex min-h-[44px] items-center font-semibold text-brand-gold underline underline-offset-4">
                                All Madinah trips and fares →
                            </Link>
                        </div>
                        <div className="overflow-x-auto rounded-2xl border border-white/10">
                            <table className="w-full min-w-[26rem] text-left text-[15px]">
                                <caption className="sr-only">Madinah trip prices in Saudi riyals</caption>
                                <thead>
                                    <tr className="border-b border-white/10 text-xs uppercase tracking-[0.12em] text-white/50">
                                        <th scope="col" className="px-5 py-3 font-semibold">Trip</th>
                                        <th scope="col" className="px-4 py-3 text-right font-semibold">Camry</th>
                                        <th scope="col" className="px-5 py-3 text-right font-semibold">GMC Yukon</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MADINAH_FARES.map(f => (
                                        <tr key={f.t} className="border-b border-white/[0.06] last:border-0">
                                            <th scope="row" className="px-5 py-3.5 font-medium">{f.t}</th>
                                            <td className="px-4 py-3.5 text-right tabular-nums text-brand-gold">{f.camry}</td>
                                            <td className="px-5 py-3.5 text-right tabular-nums text-brand-gold">{f.gmc}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Booking + pickups ── */}
            <section aria-labelledby="book" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
                    <div>
                        <h2 id="book" className="font-display text-3xl sm:text-4xl">Booking in three messages</h2>
                        <ol className="mt-8 space-y-6">
                            {[
                                ['Send the trip', 'Pickup address, Madinah hotel, date, departure time, passengers and suitcases.'],
                                ['Get the fare', 'We reply with the price and the vehicle. A quotation PDF can be emailed if you need one.'],
                                ['Confirm', 'Your trip is booked once you confirm. Card, online and POS payments add 15% VAT; cash and bank transfer do not.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4">
                                    <span className="font-display text-4xl leading-none text-brand-gold">{i + 1}</span>
                                    <div>
                                        <h3 className="text-lg font-semibold">{t}</h3>
                                        <p className="mt-1 leading-relaxed text-gray-600">{d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="rounded-2xl border border-gray-200 bg-white p-6">
                        <h3 className="font-semibold">Pickup anywhere in the Eastern Province</h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {PICKUPS.map(p => (
                                <li key={p.href}>
                                    <Link href={p.href} className="inline-flex min-h-[40px] items-center rounded-full border border-gray-300 px-4 text-sm font-medium transition hover:border-brand-navy hover:bg-brand-navy hover:text-white">{p.t}</Link>
                                </li>
                            ))}
                            <li><span className="inline-flex min-h-[40px] items-center rounded-full border border-dashed border-gray-300 px-4 text-sm text-gray-500">King Fahd Airport (DMM)</span></li>
                        </ul>
                        <p className="mt-5 text-sm leading-relaxed text-gray-600">
                            English-speaking drivers are available — ask when you book. Child seats can be requested and are subject to availability.
                        </p>
                        <Link href="/booking" className="mt-5 inline-flex min-h-[44px] items-center font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">
                            Prefer a form? Booking form →
                        </Link>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-gray-200 bg-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8 lg:py-24">
                    <h2 id="faq" className="font-display text-3xl leading-tight sm:text-4xl">Dammam to Madinah — questions</h2>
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

            {/* ── Related + CTA ── */}
            <section aria-labelledby="related" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <h2 id="related" className="font-display text-2xl">Related routes</h2>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                    {RELATED.map(r => (
                        <li key={r.href}>
                            <Link href={r.href} className="inline-flex min-h-[40px] items-center font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-brand-navy hover:decoration-brand-gold">{r.t}</Link>
                        </li>
                    ))}
                </ul>
                <div className="mt-12 flex flex-col items-start gap-5 rounded-2xl bg-brand-gold-pale p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="font-display text-2xl sm:text-3xl">Planning Umrah from the Eastern Province?</h2>
                        <p className="mt-1 text-gray-700">Send your dates — Dammam to Madinah, Ziyarat and Makkah can be quoted together.</p>
                    </div>
                    <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl bg-[#1FAF54] px-7 font-bold text-white transition-colors hover:bg-[#1a9a49] sm:w-auto">
                        WhatsApp {PHONE_DISPLAY}
                    </a>
                </div>
            </section>
        </div>
    );
}
