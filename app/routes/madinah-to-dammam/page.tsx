import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HomewardPlanner from './HomewardPlanner';
import { LEGS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/madinah-to-dammam';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to Dammam.');

const TITLE = 'Madinah to Dammam Taxi | Private Car to Khobar & Dhahran, ≈1,250 km';
const DESCRIPTION =
    'Private taxi from your Madinah hotel to Dammam, Khobar, Dhahran or Jubail — about 1,200–1,250 km via Qassim and Riyadh, in one day or with a night on the way.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const PLUM = '#3D2347';
const TOTAL = LEGS.reduce((n, l) => n + l.km, 0);

const STOPS = [
    {
        id: 'buraidah',
        name: 'Night in Buraidah',
        when: 'After ≈ 5 hours',
        good: 'Split early: an easy first afternoon, then a longer second day through Riyadh to the Gulf.',
        days: ['Day 1 · ≈ 5 h', 'Day 2 · ≈ 7–7.5 h'],
    },
    {
        id: 'riyadh',
        name: 'Night in Riyadh',
        when: 'After ≈ 8–8.5 hours',
        good: 'Most of the distance on day one, then a short morning run to Dammam. Handy if you have family or errands in Riyadh.',
        days: ['Day 1 · ≈ 8–8.5 h', 'Day 2 · ≈ 4 h'],
    },
];

const COMPARE = [
    { k: 'Door to door', car: 'Madinah hotel to your Eastern Province address', fly: 'Transfers to Madinah Airport and from King Fahd Airport' },
    { k: 'Total time', car: '≈ 13–14.5 hours in one day, or two easy days', fly: 'Shorter in the air; add check-in and two airport transfers' },
    { k: 'Luggage', car: 'All your bags, Zamzam and shopping included', fly: 'Airline allowance and excess-baggage fees' },
    { k: 'Stops', car: 'Qassim, Riyadh or anywhere on the way', fly: 'None — or a connection' },
    { k: 'Price', car: 'One price for the whole vehicle', fly: 'Per ticket, per person' },
];

const DROPS = [
    { name: 'Dammam', href: '/locations/dammam' },
    { name: 'Al Khobar', href: '/locations/dammam/khobar' },
    { name: 'Dhahran', href: '/locations/dammam/dhahran' },
    { name: 'Qatif', href: '/locations/dammam/qatif' },
    { name: 'Jubail', href: '/routes/madinah-to-jubail' },
    { name: 'King Fahd Airport (DMM)', href: '/routes/madinah-to-dammam-airport' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4', fit: 'Couples and small families with light bags', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van · up to 7', fit: 'Space to rest on a long day', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV · up to 7', fit: 'The most comfortable long haul', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
];

const FAQS = [
    { q: 'How far is Dammam from Madinah by road?', a: 'About 1,200–1,250 km on the usual road: Madinah to Buraidah in Qassim (≈ 520 km), on to Riyadh (≈ 330 km) and then to Dammam (≈ 400 km). Khobar and Dhahran are a little further; Jubail is about an hour beyond Dammam.' },
    { q: 'How long does a taxi from Madinah to Dammam take?', a: 'About 11.5–12.5 hours of driving, so roughly 13–14.5 hours door to door with prayer and rest stops. Many families split it into two days with a night in Buraidah or Riyadh.' },
    { q: 'How much is a taxi from Madinah to Dammam?', a: 'It is quoted per vehicle, not per person, based on the car, your exact pickup and drop-off, and whether you stay a night on the way. Send your details and we confirm the full price on WhatsApp before you book.' },
    { q: 'Can we stay overnight on the way?', a: 'Yes. Buraidah and Riyadh are the natural places to stop. Choose “Night in Buraidah” or “Night in Riyadh” in the planner and it is included in the quote.' },
    { q: 'Can we visit the Ziyarat sites before we leave Madinah?', a: 'Yes. Tick the Ziyarat option and the driver takes you to Quba, Uhud and other sites on the morning you leave, then sets off for the Eastern Province.' },
    { q: 'Can you pick us up from Madinah Airport?', a: 'Yes. Choose Madinah Airport (MED) as the pickup and add your flight number or landing time.' },
    { q: 'Do you drop in Khobar, Dhahran, Qatif and Jubail too?', a: 'Yes. Choose the city in the planner and add the district, compound or company name. For compounds and industrial sites we drop at the gate or visitor centre.' },
    { q: 'Is it better to fly from Madinah to Dammam?', a: 'Flying is faster for one person with light bags. A private car is door to door, carries all your luggage and costs one price for the whole family — often the easier choice after Umrah or Ziyarat.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Madinah to Dammam private taxi',
        description: 'Long-distance private car with driver from Madinah hotels and Madinah Airport to Dammam, Al Khobar, Dhahran, Qatif, Jubail and King Fahd International Airport, in one day or with an overnight stop.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Madinah' }, { '@type': 'City', name: 'Buraidah' }, { '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Dammam' }, { '@type': 'City', name: 'Al Khobar' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Routes', item: 'https://haramtaxiservice.com/routes' },
            { '@type': 'ListItem', position: 3, name: 'Madinah to Dammam', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#7A4A88]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.08] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#3D2347] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#3D2347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-lg bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function MadinahToDammamPage() {
    return (
        <div className="bg-[#FAF8FA] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — headline, then cinematic photo band with journey bar */}
            <section className="bg-white">
                <div className={`${wrap} pt-6 pb-10`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-gray-900 underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Madinah to Dammam</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid lg:grid-cols-12 gap-8 items-end">
                        <div className="lg:col-span-8">
                            <p className={kicker}>Madinah → Qassim → Riyadh → the Gulf</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold">
                                Madinah to Dammam Taxi — From the Prophet’s City Home to the Eastern Province
                            </h1>
                        </div>
                        <div className="lg:col-span-4">
                            <p className="text-lg text-gray-700 leading-relaxed">
                                A private car with your own driver from your Madinah hotel to your door in Dammam, Khobar, Dhahran or Jubail —
                                in one long day or two easy ones. One price for the whole vehicle.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                                <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg px-6 font-semibold text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2" style={{ backgroundColor: PLUM }}>Plan my trip</a>
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp</a>
                                <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">{PHONE_DISPLAY}</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative h-[300px] sm:h-[380px] lg:h-[460px] bg-gray-200">
                    <Image src="/madinah-nabawi-umbrellas.webp" alt="The shade umbrellas in the courtyard of Masjid an-Nabawi, Madinah" fill priority sizes="100vw" className="object-cover object-[50%_70%]" />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className={`${wrap} absolute inset-x-0 bottom-0 pb-6`}>
                        <p className="text-sm font-semibold text-white">≈ {TOTAL.toLocaleString('en-US')} km · 11.5–12.5 hours of driving</p>
                        <ol aria-label="The three legs of the journey" className="mt-3 flex h-12 overflow-hidden rounded-md text-white text-xs sm:text-sm font-semibold">
                            {LEGS.map((l, i) => (
                                <li key={l.to} className="flex items-center px-3 border-r border-white/30 last:border-r-0 min-w-0" style={{ flexGrow: l.km, flexBasis: 0, backgroundColor: i === 0 ? '#3D2347' : i === 1 ? '#5A3566' : '#7A4A88' }}>
                                    <span className="truncate">{l.to.split(' ')[0]} · {l.km} km</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============================== PLANNER */}
            <section id="plan" className="scroll-mt-20 py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-14`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Trip planner</p>
                        <h2 className={`mt-3 ${h2}`}>One day or two?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Choose how to split the drive and when you leave. You see the timing straight away and get the price for the vehicle on WhatsApp.
                        </p>
                        <table className="mt-8 w-full text-left text-sm">
                            <caption className="sr-only">Legs of the Madinah to Dammam drive</caption>
                            <thead className="text-[11px] uppercase tracking-[0.16em] text-gray-500">
                                <tr className="border-b border-gray-300"><th scope="col" className="py-2 font-bold">Leg</th><th scope="col" className="py-2 font-bold">km</th><th scope="col" className="py-2 font-bold">Drive</th></tr>
                            </thead>
                            <tbody>
                                {LEGS.map(l => (
                                    <tr key={l.to} className="border-b border-gray-200">
                                        <th scope="row" className="py-3 pr-2 font-semibold">{l.from} → {l.to}</th>
                                        <td className="py-3 pr-2 text-gray-700">≈ {l.km}</td>
                                        <td className="py-3 text-gray-700">{l.h}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E8E0EB] p-5 sm:p-8 shadow-[0_24px_48px_-32px_rgba(61,35,71,0.45)]">
                        <HomewardPlanner />
                    </div>
                </div>
            </section>

            {/* ============================== WHERE TO BREAK THE DRIVE */}
            <section className="text-white py-16 lg:py-24" style={{ backgroundColor: PLUM }}>
                <div className={wrap}>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Two-day option</p>
                    <h2 className="mt-3 font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.08] max-w-3xl">Where to spend the night</h2>
                    <div className="mt-10 grid md:grid-cols-2 gap-px bg-white/15 rounded-xl overflow-hidden">
                        {STOPS.map(s => (
                            <article key={s.id} className="p-6 sm:p-8" style={{ backgroundColor: PLUM }}>
                                <p className="text-sm text-white/60">{s.when}</p>
                                <h3 className="mt-1 font-serif text-2xl md:text-3xl font-bold">{s.name}</h3>
                                <p className="mt-3 text-white/80 leading-relaxed">{s.good}</p>
                                <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                                    {s.days.map(d => <li key={d} className="rounded-full border border-white/30 px-3 py-1">{d}</li>)}
                                </ul>
                                <a href={`#split-${s.id}`} className="mt-5 inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Plan with a {s.name.toLowerCase()} →</a>
                            </article>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-white/70">Hotels are booked by you; tell us the name so the driver picks you up there on day two.</p>
                </div>
            </section>

            {/* ============================== DROP-OFFS */}
            <section className="py-16 lg:py-20">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 items-start`}>
                    <div className="lg:col-span-5">
                        <p className={kicker}>Arriving in the Eastern Province</p>
                        <h2 className={`mt-3 ${h2}`}>Dropped where you actually live or work</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Dammam, Khobar and Dhahran run into each other, so give us the district, compound or a map pin. For compounds
                            and industrial sites we drop at the gate or visitor centre.
                        </p>
                    </div>
                    <ul className="lg:col-span-7 grid sm:grid-cols-2 border-t border-gray-300">
                        {DROPS.map(d => (
                            <li key={d.name} className="border-b border-gray-300 sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                                <Link href={d.href} className="group flex min-h-[64px] items-center justify-between py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span className="font-serif text-xl font-bold group-hover:text-[#3D2347]">{d.name}</span>
                                    <span aria-hidden="true" className="text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-[#3D2347]">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== CAR VS FLIGHT */}
            <section className="bg-white border-y border-[#E8E0EB] py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Compare</p>
                    <h2 className={`mt-3 ${h2} max-w-3xl`}>Drive home or fly?</h2>
                    <div className="mt-8 overflow-x-auto">
                        <table className="w-full min-w-[600px] text-left">
                            <caption className="sr-only">Private car compared with flying from Madinah to Dammam</caption>
                            <thead className="text-[12px] uppercase tracking-[0.14em] text-gray-600">
                                <tr className="border-b-2" style={{ borderColor: PLUM }}>
                                    <th scope="col" className="py-3 pr-4 font-bold"><span className="sr-only">Compare</span></th>
                                    <th scope="col" className="py-3 pr-4 font-bold text-gray-900">Private car</th>
                                    <th scope="col" className="py-3 font-bold">Flight</th>
                                </tr>
                            </thead>
                            <tbody>
                                {COMPARE.map(c => (
                                    <tr key={c.k} className="border-b border-gray-200">
                                        <th scope="row" className="py-4 pr-4 font-semibold">{c.k}</th>
                                        <td className="py-4 pr-4 text-gray-900">{c.car}</td>
                                        <td className="py-4 text-gray-600">{c.fly}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={kicker}>Vehicles</p>
                            <h2 className={`mt-3 ${h2}`}>Comfortable for 1,200 km</h2>
                        </div>
                        <Link href="/fleet" className={textLink}>See the full fleet</Link>
                    </div>
                    <ul className="mt-10 grid md:grid-cols-3 gap-6">
                        {VEHICLES.map(v => (
                            <li key={v.name}>
                                <Link href={v.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg">
                                    <span className="relative block aspect-[16/10] overflow-hidden rounded-lg bg-gray-100">
                                        <Image src={v.img} alt={`${v.name}`} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                                    </span>
                                    <span className="mt-4 block font-serif text-2xl font-bold group-hover:text-[#3D2347]">{v.name}</span>
                                    <span className="block text-sm font-semibold text-gray-500">{v.kind}</span>
                                    <span className="mt-1 block text-gray-700">{v.fit}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-sm text-gray-600">All quoted per vehicle. Groups of 8–11: ask for the Toyota Hiace; larger groups the Toyota Coaster.</p>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="bg-white border-t border-[#E8E0EB] py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Madinah to Dammam taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <h3 className="font-semibold text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="text-2xl leading-none text-gray-400 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 text-gray-700 leading-relaxed max-w-3xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="py-14">
                <div className={wrap}>
                    <h2 className="font-serif text-2xl font-bold">Related routes</h2>
                    <ul className="mt-6 flex flex-wrap gap-3">
                        {[
                            ['/routes/dammam-to-madinah', 'Dammam to Madinah'],
                            ['/routes/madinah-to-khobar', 'Madinah to Khobar'],
                            ['/routes/madinah-to-riyadh', 'Madinah to Riyadh'],
                            ['/routes/madinah-to-buraidah', 'Madinah to Buraidah'],
                            ['/routes/madinah-to-makkah', 'Madinah to Makkah'],
                            ['/services/madinah-ziyarat', 'Madinah Ziyarat'],
                            ['/locations/madinah', 'Taxi in Madinah'],
                        ].map(([href, t]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#DCD2E0] bg-white px-4 text-sm font-semibold hover:border-[#3D2347] hover:text-[#3D2347] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="text-white py-14" style={{ backgroundColor: PLUM }}>
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl font-bold">Heading home to the Eastern Province?</h2>
                        <p className="mt-2 text-white/75">Send the date, your Madinah hotel and where you are going. We confirm the car and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan my trip</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
