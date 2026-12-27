import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import RotationQuote from './RotationQuote';
import { JUBAIL_AREAS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/jubail-to-riyadh';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Jubail to Riyadh.');

const TITLE = 'Jubail to Riyadh Taxi | Private Car from Jubail Industrial City';
const DESCRIPTION =
    'Private taxi from Jubail Industrial City, Jubail city or Ras Al Khair to Riyadh, KAFD or RUH Airport. About 460 km, 4.5–5 hours. Price per car on WhatsApp.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈460 km / 4.5–5 h (route data). No confirmed price for this route —
   reference only to Dammam–Riyadh (from SAR 500 / 1,000). */

const SPEC = [
    ['Distance', '≈ 460 km'],
    ['Driving time', '4.5–5 hrs'],
    ['Route', 'Via the Dammam area & Highway 40'],
    ['Pricing', 'Per vehicle, confirmed before pickup'],
];

const RIDERS = [
    {
        n: 'A',
        h: 'Contractors and rotation staff',
        d: 'Going home to Riyadh at the end of a rotation, or heading out for a week on site. Book single trips or ask us about regular runs.',
        cta: 'Quote regular trips',
        hash: '#trip-2',
    },
    {
        n: 'B',
        h: 'Business visitors',
        d: 'Meetings at head offices in Riyadh or KAFD, or a flight from King Khalid International Airport. Add your company name for the booking.',
        cta: 'Quote a one-way trip',
        hash: '#trip-0',
    },
    {
        n: 'C',
        h: 'Families and medical trips',
        d: 'Visiting family, or appointments at Riyadh hospitals. Choose a larger vehicle for luggage, and stops for prayer and rest.',
        cta: 'Quote a return trip',
        hash: '#trip-1',
    },
];

const CHECK = [
    ['Price per car, in writing', 'Your quote is for the whole vehicle, not per seat, and is sent on WhatsApp before you confirm.'],
    ['What it covers', 'Tell us if you need a drop at RUH Airport, waiting time or an extra stop, so the quote includes it.'],
    ['The right vehicle', 'A sedan suits 1–3 people with light bags. Groups, tools or heavy luggage usually need an SUV or van.'],
    ['Exact pickup point', 'Share a location pin for your compound, camp gate or office so the driver comes to the right entrance.'],
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: '2–3 cases', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', kind: 'SUV', pax: 7, bags: '≈ 5–6 cases', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', kind: 'Van', pax: 7, bags: '≈ 5–6 cases', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 11, bags: 'Plenty', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How far is Jubail from Riyadh by car?', a: 'About 460 km. Most trips head south towards the Dammam area and then west on Highway 40 to Riyadh. The exact distance depends on where in Jubail you start.' },
    { q: 'How long does a taxi from Jubail to Riyadh take?', a: 'Typically 4.5 to 5 hours of driving. Add time for stops, and allow extra if you arrive in Riyadh during rush hour.' },
    { q: 'How much is a taxi from Jubail to Riyadh?', a: 'Jubail to Riyadh is quoted per vehicle, not per person, based on your pickup area, vehicle and timing. For reference, our Dammam to Riyadh route starts from SAR 500 in a Toyota Camry and SAR 1,000 in a GMC Yukon. Send your details and we confirm the full price before pickup.' },
    { q: 'Do you pick up inside Jubail Industrial City and the compounds?', a: 'Yes — Al Fanateer, Jalmudah, Al Deffi, Al Huwaylat, the old town and other areas. Share a location pin and any gate or access instructions for your compound or site.' },
    { q: 'Can you pick up from Ras Al Khair?', a: 'Yes. Ras Al Khair is further north, so the trip is longer — choose it in the form and we include it in the quote.' },
    { q: 'Can I go straight to Riyadh airport (RUH)?', a: 'Yes. Tell us your flight time and we suggest a pickup time with a safe margin.' },
    { q: 'Do you offer regular trips for rotation workers?', a: 'You can book recurring trips — for example at the start and end of each rotation. Choose “Regular or rotation trips” in the form and describe your schedule; we reply with the options.' },
    { q: 'Can my company book the trip?', a: 'Yes. Add the company name in the form. Card payments are accepted; payment details are confirmed with your booking.' },
    { q: 'Do drivers speak English?', a: 'English-speaking drivers are available — mention it when you book and we confirm it with your quote.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Jubail to Riyadh private taxi',
        description: 'Private intercity transfers from Jubail Industrial City, Jubail and Ras Al Khair to Riyadh and King Khalid International Airport.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Jubail' }, { '@type': 'City', name: 'Riyadh' }],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const steel = 'text-[#22313A]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#22313A] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#22313A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const grid = '[background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]';

export default function JubailToRiyadhPage() {
    return (
        <div className="bg-[#F4F5F4] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — blueprint */}
            <section className={`bg-[#22313A] text-white ${grid}`}>
                <div className={`${wrap} pt-6 pb-36 md:pb-40`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Jubail to Riyadh</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-end">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>Jubail Industrial City → Riyadh</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] font-bold">
                                Jubail to Riyadh Taxi — Private Car from Site, Compound or Home
                            </h1>
                            <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-xl">
                                Door to door from Jubail Industrial City, Jubail old town or Ras Al Khair to your address in Riyadh, KAFD or
                                King Khalid International Airport. One price for the whole car, agreed before pickup.
                            </p>
                        </div>
                        <dl className="border border-white/20 bg-black/20 font-mono text-sm">
                            {SPEC.map(([k, v]) => (
                                <div key={k} className="grid grid-cols-[130px_1fr] border-b border-white/10 last:border-0">
                                    <dt className="px-4 py-3 uppercase tracking-[0.14em] text-[11px] text-white/55 border-r border-white/10">{k}</dt>
                                    <dd className="px-4 py-3 text-white">{v}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ============================== INLINE QUOTE (overlaps hero) */}
            <section aria-labelledby="book-h" className="relative -mt-28 md:-mt-32">
                <div className={wrap}>
                    <div id="book" className="scroll-mt-24 rounded-lg bg-white p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] border-t-4 border-brand-gold">
                        <div className="mb-5 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
                            <h2 id="book-h" className="font-serif text-2xl font-bold">Get a price for your trip</h2>
                            <p className="text-sm text-gray-600">
                                Or message us directly:{' '}
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1a9a49] underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>
                                {' · '}
                                <a href="tel:+966575806733" className="font-semibold underline underline-offset-4">Call</a>
                            </p>
                        </div>
                        <RotationQuote />
                    </div>
                </div>
            </section>

            {/* ============================== WHO RIDES */}
            <section className="py-16 md:py-24" aria-labelledby="riders">
                <div className={wrap}>
                    <p className={`${kicker} ${steel}`}>Who books this route</p>
                    <h2 id="riders" className={`${h2} mt-3 max-w-2xl`}>Built around Jubail’s working week</h2>
                    <div className="mt-10 grid gap-6 lg:grid-cols-3">
                        {RIDERS.map(r => (
                            <article key={r.n} className="relative border-l-4 border-[#22313A] bg-white p-6 md:p-7">
                                <p aria-hidden="true" className="absolute right-5 top-4 font-mono text-5xl font-bold text-gray-100">{r.n}</p>
                                <h3 className="relative font-serif text-xl font-bold">{r.h}</h3>
                                <p className="relative mt-3 text-gray-700 leading-relaxed">{r.d}</p>
                                <a href={r.hash} className={`${textLink} relative mt-3`}>{r.cta} →</a>
                            </article>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-gray-600">
                        Also see{' '}
                        <Link href="/services/jubail-contractor-transfer" className="font-semibold underline underline-offset-4">contractor transfers</Link>,{' '}
                        <Link href="/services/jubail-industrial-taxi" className="font-semibold underline underline-offset-4">Jubail industrial taxi</Link> and{' '}
                        <Link href="/services/royal-commission-taxi" className="font-semibold underline underline-offset-4">Royal Commission area taxi</Link>.
                    </p>
                </div>
            </section>

            {/* ============================== PICKUP AREAS */}
            <section className="bg-white py-16 md:py-20 border-y border-gray-200" aria-labelledby="areas">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] items-start`}>
                    <div>
                        <p className={`${kicker} ${steel}`}>Pickup areas</p>
                        <h2 id="areas" className={`${h2} mt-3`}>We collect across Jubail</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">Tap your area to start a quote. For compounds and sites, send a location pin and any gate or security instructions.</p>
                    </div>
                    <ul className="flex flex-wrap gap-3">
                        {JUBAIL_AREAS.map((a, i) => (
                            <li key={a}>
                                <a href={`#area-${i}`} className="inline-flex min-h-[48px] items-center rounded-full border-2 border-[#22313A] px-5 font-semibold text-[#22313A] hover:bg-[#22313A] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    {a}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== CHECKLIST */}
            <section className="py-16 md:py-24" aria-labelledby="check">
                <div className={wrap}>
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className={`${kicker} ${steel}`}>Before you confirm</p>
                            <h2 id="check" className={`${h2} mt-3`}>Four things to agree up front</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">A long intercity trip goes smoothly when these are settled before the driver arrives. We cover each one with your quote.</p>
                        </div>
                        <ol className="grid gap-px bg-gray-300 sm:grid-cols-2">
                            {CHECK.map(([t, d], i) => (
                                <li key={t} className="bg-[#F4F5F4] p-6">
                                    <p className="font-mono text-sm font-bold text-[#8A6A00]">{String(i + 1).padStart(2, '0')}</p>
                                    <h3 className="mt-2 font-serif text-lg font-bold">{t}</h3>
                                    <p className="mt-1.5 text-gray-700 leading-relaxed">{d}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES & PRICE */}
            <section className="bg-[#22313A] text-white py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <p className={`${kicker} text-brand-gold`}>Vehicles & price</p>
                            <h2 id="vehicles" className="font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] mt-3">Choose by people and luggage</h2>
                            <p className="mt-4 text-white/75 leading-relaxed">
                                Jubail to Riyadh is quoted per vehicle. For reference, our{' '}
                                <Link href="/routes/dammam-to-riyadh" className="font-semibold text-white underline underline-offset-4">Dammam to Riyadh</Link>{' '}
                                route starts from <strong className="text-brand-gold">SAR 500</strong> (Camry) and <strong className="text-brand-gold">SAR 1,000</strong> (GMC Yukon). Vehicles are subject to availability.
                            </p>
                        </div>
                        <a href="#book" className="inline-flex min-h-[48px] items-center rounded-md bg-brand-gold px-5 font-bold text-gray-900 hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Get my price</a>
                    </div>
                    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="bg-white/5 ring-1 ring-white/10">
                                <div className="relative aspect-[16/10] bg-white/10">
                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for a Jubail to Riyadh taxi`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5">
                                    <h3 className="font-serif text-lg font-bold">{v.name}</h3>
                                    <dl className="mt-2 grid grid-cols-2 gap-2 font-mono text-xs">
                                        <div><dt className="text-white/50 uppercase tracking-wider">Seats</dt><dd className="text-white">{v.pax}</dd></div>
                                        <div><dt className="text-white/50 uppercase tracking-wider">Luggage</dt><dd className="text-white">{v.bags}</dd></div>
                                    </dl>
                                    <Link href={v.href} className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-gold underline-offset-4 hover:underline">Vehicle details →</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} max-w-4xl`}>
                    <p className={`${kicker} text-[#8A6A00]`}>FAQ</p>
                    <h2 id="faq" className={`${h2} mt-3`}>Jubail to Riyadh taxi — questions</h2>
                    <div className="mt-10 divide-y divide-gray-300 border-y border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="flex-none mt-0.5 flex h-6 w-6 items-center justify-center border-2 border-[#22313A] text-sm font-bold transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-white border-t border-gray-200 py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">More from Jubail and the Eastern Province</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Riyadh to Jubail', '/routes/riyadh-to-jubail'],
                            ['Jubail to Dammam', '/routes/jubail-to-dammam'],
                            ['Jubail to Dammam Airport', '/routes/jubail-to-dammam-airport'],
                            ['Jubail to Bahrain', '/routes/jubail-to-bahrain'],
                            ['Dammam to Riyadh', '/routes/dammam-to-riyadh'],
                            ['Jubail taxi', '/locations/jubail'],
                            ['Jubail airport taxi', '/services/jubail-airport-taxi'],
                            ['Price list', '/pricing'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-brand-gold">
                <div className={`${wrap} py-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Heading from Jubail to Riyadh?</h2>
                        <p className="mt-2 text-gray-800 max-w-xl">Send your pickup area, Riyadh address, date and passengers — we reply with a price for the whole car.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md bg-[#22313A] px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-md border-2 border-[#22313A] px-6 font-bold text-[#22313A] hover:bg-[#22313A] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Fill in the form
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
