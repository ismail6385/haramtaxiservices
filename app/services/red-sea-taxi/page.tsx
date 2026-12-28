import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CoastPlanner from './CoastPlanner';
import { STOPS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/services/red-sea-taxi';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a taxi along the Red Sea coast.');

const TITLE = 'Red Sea Coast Taxi | Jeddah to KAEC, Yanbu, Umluj & Red Sea Resorts';
const DESCRIPTION =
    'Private car with driver along Saudi Arabia’s Red Sea coast: Jeddah, KAEC, Yanbu, Umluj, Red Sea International Airport, Al Wajh and Duba. Quoted per vehicle.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const SEA = '#0F6E73';
const CORAL = '#E0634A';

const USES = [
    { h: 'Airport to resort', d: 'Land at Jeddah, Yanbu, Al Wajh or Red Sea International Airport and go straight to your resort or hotel. Send the flight number and resort name.' },
    { h: 'City to coast', d: 'A beach weekend in KAEC, a family trip to Yanbu or a few days in Umluj — door to door from Jeddah, Makkah or Madinah.' },
    { h: 'Work on the coast', d: 'Crews and staff to Yanbu industrial city, coastal projects and resorts under construction. Hiace and Coaster for groups.' },
    { h: 'Several days, several stops', d: 'Drive up the coast over a few days with nights in different towns. Tell us the plan and we quote it as one trip.' },
];

const TIPS = [
    { h: 'Distances are long', d: 'Jeddah to Yanbu is about 3.5 hours and Jeddah to Umluj about 5.5–6 hours. Plan breaks, and do not schedule a meeting or check-in too tightly.' },
    { h: 'Services thin out up north', d: 'North of Yanbu, towns are further apart. Stops for fuel, food and prayer are planned with the driver before you set off.' },
    { h: 'Resorts have their own rules', d: 'Some Red Sea resorts meet guests at a gate or marina, and island resorts may continue by boat or seaplane. Ask your resort where cars drop off and tell us.' },
    { h: 'Heat and sun', d: 'Summer on the coast is hot and humid. Early-morning departures are more comfortable, and the car is air-conditioned throughout.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan · up to 4', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van · up to 7', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV · up to 7', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van · up to 11', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
    { name: 'Toyota Coaster', kind: 'Minibus · up to 17', img: '/toyota-coaster-minibus.webp', href: '/fleet/toyota-coaster' },
];

const FAQS = [
    { q: 'Which places on the Red Sea coast do you cover?', a: 'The coast road from Jeddah north: KAEC, Rabigh, Yanbu, Umluj, Red Sea International Airport, Al Wajh and Duba, plus the NEOM area (usually via Tabuk or Duba). Trips can start in Jeddah, Makkah, Madinah or any of these towns.' },
    { q: 'How far is Umluj from Jeddah?', a: 'About 560 km, roughly 5.5–6 hours of driving. Yanbu is about halfway, at around 350 km and 3.5 hours.' },
    { q: 'How much is a Red Sea coast taxi?', a: 'Coast trips are quoted per vehicle, not per person, based on the distance, the car, waiting time and any extra stops. Send your plan and we confirm the full price on WhatsApp before you book.' },
    { q: 'Can you pick me up at Red Sea International Airport?', a: 'Yes. Send your flight number and the name of your resort or hotel. Some resorts have their own arrival point or continue by boat — tell us what your resort has told you.' },
    { q: 'Can you take us to KAEC for the day?', a: 'Yes. KAEC is about an hour north of Jeddah. Choose a return trip and tell us how long you want to stay; waiting time is included in the quote.' },
    { q: 'Can we do a multi-day trip along the coast?', a: 'Yes. Choose “Several days along the coast” and list the towns and nights. We quote the whole trip as one price for the vehicle.' },
    { q: 'Do you carry diving or beach gear?', a: 'Yes, if there is space. Tell us what you are bringing so we send a vehicle with enough room — usually a Staria, GMC or Hiace.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Red Sea coast taxi',
        name: 'Red Sea coast private car with driver',
        description: 'Private transfers and multi-day trips along Saudi Arabia’s Red Sea coast, from Jeddah to KAEC, Yanbu, Umluj, Red Sea International Airport, Al Wajh, Duba and the NEOM area.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: STOPS.map(s => ({ '@type': 'Place', name: s.name })),
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://haramtaxiservice.com/services' },
            { '@type': 'ListItem', position: 3, name: 'Red Sea coast taxi', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#0F6E73]';
const h2 = 'text-3xl md:text-[2.5rem] font-bold leading-[1.08] tracking-tight text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#0F6E73] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#0F6E73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-lg bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function RedSeaTaxiPage() {
    return (
        <div className="bg-[#F5FAF9] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — centred headline + coastline strip */}
            <section className="bg-white overflow-hidden">
                <div className={`${wrap} pt-6`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/services" className="hover:text-gray-900 underline-offset-4 hover:underline">Services</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Red Sea coast taxi</li>
                        </ol>
                    </nav>
                    <div className="mx-auto max-w-4xl text-center pt-12 pb-10">
                        <p className={kicker}>Jeddah → the north-west coast</p>
                        <h1 className="mt-4 text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight">
                            Red Sea Coast Taxi — One Car From Jeddah to the Resorts of the North
                        </h1>
                        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-700 leading-relaxed">
                            A private car with your own driver along Saudi Arabia’s Red Sea coast: KAEC, Yanbu, Umluj, Red Sea International
                            Airport, Al Wajh and beyond. Airport-to-resort transfers, beach trips and multi-day drives — one price for the whole vehicle.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-3">
                            <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg px-6 font-semibold text-white hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2" style={{ backgroundColor: SEA }}>Plan a coast trip</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                        </div>
                    </div>
                </div>

                {/* coastline: south (left) → north (right), scrolls on mobile */}
                <div>
                    <div className="relative overflow-x-auto pb-8">
                        <ol aria-label="Stops along the Red Sea coast, south to north" className={`${wrap} flex min-w-max gap-0 pt-4`}>
                            {STOPS.map((s, i) => (
                                <li key={s.key} className="relative w-36 sm:w-40 shrink-0">
                                    {i > 0 && <span aria-hidden="true" className="absolute top-[9px] right-1/2 w-full h-[2px] bg-[#9CC9C6]" />}
                                    <a href={`#to-${s.key}`} className="group relative flex flex-col items-center text-center px-2 focus-visible:outline-none">
                                        <span aria-hidden="true" className="h-5 w-5 rounded-full border-4 border-white shadow group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-brand-gold transition-transform" style={{ backgroundColor: i === 0 ? CORAL : SEA }} />
                                        <span className="mt-3 font-bold leading-tight group-hover:underline underline-offset-4 decoration-brand-gold">{s.name}</span>
                                        <span className="mt-1 text-xs text-gray-500">{s.km === null ? 'on request' : s.km === 0 ? 'start' : `≈ ${s.km} km`}</span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div style={{ backgroundColor: SEA }}>
                        <p className={`${wrap} py-4 text-sm text-white`}>Tap a town to plan a trip there. Distances are approximate road kilometres from Jeddah.</p>
                    </div>
                </div>
            </section>

            {/* ============================== PLANNER + USES */}
            <section id="plan" className="scroll-mt-20 py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10 lg:gap-14`}>
                    <div className="lg:col-span-7 order-2 lg:order-1 rounded-2xl bg-white border border-[#CFE0DF] p-5 sm:p-8">
                        <h2 className="text-2xl font-bold tracking-tight">Plan your coast trip</h2>
                        <p className="mt-1 mb-6 text-sm text-gray-600">Pick two points on the coast, add your details and send them on WhatsApp.</p>
                        <CoastPlanner />
                    </div>
                    <div className="lg:col-span-5 order-1 lg:order-2">
                        <p className={kicker}>What people book</p>
                        <h2 className={`mt-3 ${h2}`}>Four ways to use a car on the coast</h2>
                        <dl className="mt-8 space-y-6">
                            {USES.map((u, i) => (
                                <div key={u.h} className="grid grid-cols-[2.25rem_1fr] gap-3">
                                    <span aria-hidden="true" className="mt-0.5 grid h-9 w-9 place-items-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: i % 2 ? SEA : CORAL }}>{i + 1}</span>
                                    <div>
                                        <dt className="font-bold text-lg">{u.h}</dt>
                                        <dd className="mt-1 text-gray-700 leading-relaxed">{u.d}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* ============================== PHOTO BAND */}
            <section className="relative h-[280px] sm:h-[360px] lg:h-[420px] bg-gray-800">
                <Image src="/jeddah-corniche-view.webp" alt="Sunset over the Red Sea from the Jeddah corniche, with the King Fahd Fountain" fill sizes="100vw" className="object-cover" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
                <div className={`${wrap} relative h-full flex items-end pb-10`}>
                    <p className="max-w-md text-2xl sm:text-3xl font-bold text-white leading-snug">Every trip up the coast starts here — on the Jeddah corniche, facing the Red Sea.</p>
                </div>
            </section>

            {/* ============================== TOWN GUIDE */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Town by town</p>
                    <h2 className={`mt-3 ${h2} max-w-3xl`}>Where we drive on the Red Sea coast</h2>
                    <ol className="mt-10 border-t border-[#CFE0DF]">
                        {STOPS.map(s => (
                            <li key={s.key} id={`stop-${s.key}`} className="grid sm:grid-cols-[12rem_7rem_1fr_auto] gap-x-6 gap-y-1 items-baseline border-b border-[#CFE0DF] py-5">
                                <h3 className="text-xl font-bold">{s.name}</h3>
                                <span className="text-sm font-mono text-[#0F6E73]">{s.km === null ? 'On request' : s.km === 0 ? 'Start' : `≈ ${s.km} km`}</span>
                                <p className="text-gray-700">{s.note}</p>
                                <span className="flex gap-4 text-sm">
                                    <Link href={s.href} className="inline-flex min-h-[44px] items-center font-semibold text-[#0F6E73] underline decoration-brand-gold decoration-2 underline-offset-4">Guide</Link>
                                    {s.key !== 'jeddah' && <a href={`#to-${s.key}`} className="inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Quote</a>}
                                </span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== TIPS */}
            <section className="text-white py-16 lg:py-24" style={{ backgroundColor: SEA }}>
                <div className={wrap}>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Good to know</p>
                    <h2 className="mt-3 text-3xl md:text-[2.5rem] font-bold leading-[1.08] tracking-tight max-w-3xl">Before you drive the coast</h2>
                    <dl className="mt-10 grid md:grid-cols-2 gap-x-12 gap-y-8">
                        {TIPS.map(t => (
                            <div key={t.h} className="border-t border-white/25 pt-5">
                                <dt className="text-lg font-bold">{t.h}</dt>
                                <dd className="mt-2 text-white/80 leading-relaxed">{t.d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== VEHICLES — compact strip */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <p className={kicker}>Vehicles</p>
                            <h2 className={`mt-3 ${h2}`}>Room for people, bags and beach gear</h2>
                        </div>
                        <Link href="/fleet" className={textLink}>Compare the fleet</Link>
                    </div>
                    <ul className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
                        {VEHICLES.map(v => (
                            <li key={v.name}>
                                <Link href={v.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg">
                                    <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-white border border-[#CFE0DF]">
                                        <Image src={v.img} alt={v.name} fill sizes="(min-width:768px) 20vw, 50vw" className="object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                                    </span>
                                    <span className="mt-3 block font-bold group-hover:text-[#0F6E73]">{v.name}</span>
                                    <span className="block text-sm text-gray-600">{v.kind}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="bg-white border-t border-[#CFE0DF] py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Red Sea coast taxi FAQs</h2>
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
                    <h2 className="text-2xl font-bold tracking-tight">Related routes and services</h2>
                    <ul className="mt-6 flex flex-wrap gap-3">
                        {[
                            ['/routes/jeddah-to-yanbu', 'Jeddah to Yanbu'],
                            ['/routes/jeddah-airport-to-yanbu', 'Jeddah Airport to Yanbu'],
                            ['/routes/jeddah-to-umluj', 'Jeddah to Umluj'],
                            ['/routes/red-sea-airport-to-umluj', 'Red Sea Airport to Umluj'],
                            ['/routes/madinah-to-yanbu', 'Madinah to Yanbu'],
                            ['/services/red-sea-airport-taxi', 'Red Sea Airport taxi'],
                            ['/services/kaec-taxi', 'KAEC taxi'],
                            ['/services/umluj-taxi', 'Umluj taxi'],
                            ['/routes/tabuk-to-neom', 'Tabuk to NEOM'],
                        ].map(([href, t]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#CFE0DF] bg-white px-4 text-sm font-semibold hover:border-[#0F6E73] hover:text-[#0F6E73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-gray-900 text-white py-14">
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold tracking-tight">Heading to the coast?</h2>
                        <p className="mt-2 text-white/75">Tell us where you start, where you are going and when. We confirm the car and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#plan" className="inline-flex items-center justify-center min-h-[48px] rounded-lg bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Plan a coast trip</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
