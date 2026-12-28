import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import BorderFinder from './BorderFinder';
import { STARTS } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/services/visa-run-taxi';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a visa run taxi.');

const TITLE = 'Visa Run Taxi Saudi Arabia | Private Car to Bahrain, Qatar or Jordan';
const DESCRIPTION =
    'Private car for a visa run from Riyadh, Dammam or Tabuk to the nearest border — Bahrain, Qatar or Jordan — one way or there and back. Quoted per vehicle.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const MAROON = '#5C1A2B';

const CHECKLIST = [
    { h: 'A valid passport', d: 'For every passenger. Many countries expect at least six months of validity left — check before you travel.' },
    { h: 'A Saudi visa that lets you back in', d: 'A multiple-entry visit visa with entries and time left, or an exit and re-entry visa if you live in Saudi Arabia. A single-entry visa usually ends when you leave.' },
    { h: 'Permission to enter the other country', d: 'A Bahrain, Qatar or Jordan visa if your nationality needs one — on arrival, online or in advance. Rules differ by passport.' },
    { h: 'A plan for how long you stay', d: 'Some travellers turn around the same day, others stay a night or more. Know what your visa needs before you book the return.' },
];

const DAY = [
    { t: 'Pickup', d: 'From your home, hotel or office. Early starts are best — border queues build later in the day.' },
    { t: 'Saudi exit', d: 'Passport control on the Saudi side. Stay with your passport and documents; the driver waits with the car.' },
    { t: 'Entry abroad', d: 'Immigration on the other side. On a there-and-back trip, if entry is refused you return with the same car.' },
    { t: 'Time across the border', d: 'A short stop or a longer stay — the driver waits or comes back for you, as agreed in the quote.' },
    { t: 'Back into Saudi Arabia', d: 'Exit the other country and re-enter Saudi Arabia, then the drive home.' },
];

const FAQS = [
    { q: 'What is a visa run?', a: 'A visa run is a trip out of Saudi Arabia and back in, usually because a visit visa allows only a certain number of days per entry. Many people do it by road to the nearest neighbouring country. We provide the private car and driver for that trip.' },
    { q: 'Which border is closest to me?', a: 'From Dammam, Khobar or Dhahran it is Bahrain, across the King Fahd Causeway, about 60–70 km away. From Riyadh, Bahrain (≈ 460 km) or Qatar (≈ 580 km to Doha). From Tabuk, Jordan. From Jeddah, Makkah or Madinah there is no nearby land border, so most people fly.' },
    { q: 'How much is a visa run taxi?', a: 'From Riyadh to Bahrain, one way starts from SAR 1,250 in a Toyota Camry and SAR 1,500 in a GMC Yukon. Riyadh to Doha starts from SAR 1,500, or SAR 2,500 in a GMC. Same-day returns, waiting time and Eastern Province or Tabuk trips are quoted per vehicle.' },
    { q: 'Can the driver wait and bring me back the same day?', a: 'Yes. Choose “Same day — there and back” and tell us roughly how long you plan to stay. Waiting time is included in the quote you accept.' },
    { q: 'Will a visa run reset my visit visa?', a: 'That depends on your visa type and current rules, which can change. We cannot advise on immigration questions — check with the official Saudi visa platform or your sponsor before you travel.' },
    { q: 'What happens if I am refused entry at the border?', a: 'On a there-and-back booking you return to Saudi Arabia with the same car. Tell us when you book if you are unsure about your visa, so the trip can be planned as a there-and-back.' },
    { q: 'How long does the King Fahd Causeway take?', a: 'The drive across is short; the two border checks decide the time. Most trips from Dammam or Khobar to Manama take 1–3 hours one way. Weekend evenings and public holidays are usually the busiest.' },
    { q: 'I am in Jeddah or Makkah — what can I do?', a: 'There is no land border nearby, so most people take a flight out. We can drive you to Jeddah Airport: Makkah hotel to the airport is SAR 250 in a Camry or SAR 450 in a GMC. A road trip to Bahrain is possible but takes 13–15 hours.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Visa run taxi',
        name: 'Visa run private car service',
        description: 'Private car and driver from Saudi cities to the nearest land border — Bahrain, Qatar or Jordan — one way, same-day return or return on another day. Transport only.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'Country', name: 'Saudi Arabia' }, { '@type': 'Country', name: 'Bahrain' }, { '@type': 'Country', name: 'Qatar' }, { '@type': 'Country', name: 'Jordan' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://haramtaxiservice.com/services' },
            { '@type': 'ListItem', position: 3, name: 'Visa run taxi', item: URL },
        ],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em] text-[#8E3346]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.08] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#5C1A2B] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#5C1A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';
const btnWa = 'inline-flex items-center justify-center min-h-[48px] rounded-md bg-[#1FAF54] px-6 font-semibold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

export default function VisaRunTaxiPage() {
    const rows = STARTS.flatMap(s => s.crossings.map(c => ({ from: s.city, ...c })));
    return (
        <div className="bg-[#FBF7F2] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — passport cover + finder */}
            <section className="text-white" style={{ backgroundColor: MAROON }}>
                <div className={`${wrap} pt-6 pb-10 lg:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/services" className="hover:text-white underline-offset-4 hover:underline">Services</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Visa run taxi</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid lg:grid-cols-12 gap-10 items-start">
                        <div className="lg:col-span-5">
                            <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Exit · Enter · Return</p>
                            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] font-bold">
                                Visa Run Taxi — A Private Car to the Nearest Border and Back
                            </h1>
                            <p className="mt-6 text-lg text-white/80 leading-relaxed">
                                Need to leave Saudi Arabia and come back in? We drive you from your door to Bahrain, Qatar or Jordan —
                                one way, there and back the same day, or with your return on another day. One price for the whole car.
                            </p>
                            <div className="mt-8 rounded-md border-2 border-dashed border-brand-gold/70 p-4 text-sm text-white/90 rotate-[-1deg] max-w-md">
                                <p className="font-bold uppercase tracking-[0.16em] text-brand-gold text-xs">Transport only</p>
                                <p className="mt-1">We provide the car and driver. We do not issue visas or give immigration advice — check your visa rules before you travel.</p>
                            </div>
                            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                                <a href="tel:+966575806733" className="inline-flex min-h-[44px] items-center font-semibold underline decoration-brand-gold decoration-2 underline-offset-4">Call {PHONE_DISPLAY}</a>
                            </div>
                        </div>
                        <div id="finder" className="lg:col-span-7 scroll-mt-20 rounded-lg bg-[#FBF7F2] text-gray-900 p-5 sm:p-8 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
                            <h2 className="font-serif text-2xl font-bold">Find your nearest border</h2>
                            <p className="mt-1 mb-6 text-sm text-gray-600">Pick where you are, choose the crossing and send us the details.</p>
                            <BorderFinder />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== CHECKLIST — stamp style */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <div className="grid lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-4">
                            <p className={kicker}>Before you book</p>
                            <h2 className={`mt-3 ${h2}`}>Check these four things first</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">
                                Most failed visa runs are about paperwork, not the drive. Rules depend on your passport and visa and can change, so
                                confirm them with official sources.
                            </p>
                        </div>
                        <ol className="lg:col-span-8 grid sm:grid-cols-2 gap-5">
                            {CHECKLIST.map((c, i) => (
                                <li key={c.h} className="relative rounded-md border-2 border-dashed border-[#D9CFC4] bg-white p-6">
                                    <span aria-hidden="true" className="absolute -top-4 right-5 grid h-10 w-10 place-items-center rounded-full border-2 border-[#8E3346] bg-[#FBF7F2] font-serif font-bold text-[#8E3346] rotate-[-8deg]">{i + 1}</span>
                                    <h3 className="font-bold text-lg pr-10">{c.h}</h3>
                                    <p className="mt-2 text-gray-700 leading-relaxed">{c.d}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </section>

            {/* ============================== THE DAY — horizontal timeline */}
            <section className="bg-white border-y border-[#EADFD4] py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Same-day visa run</p>
                    <h2 className={`mt-3 ${h2} max-w-3xl`}>How the day goes</h2>
                    <ol className="mt-12 grid md:grid-cols-5 gap-8 md:gap-4">
                        {DAY.map((d, i) => (
                            <li key={d.t} className="relative md:pt-10">
                                <span aria-hidden="true" className="hidden md:block absolute top-[11px] left-0 right-0 h-px bg-[#D9CFC4]" />
                                <span aria-hidden="true" className="hidden md:block absolute top-0 left-0 h-6 w-6 rounded-full border-2 border-[#5C1A2B] bg-white" />
                                <p className="font-mono text-xs text-[#8E3346]">Step {i + 1}</p>
                                <h3 className="mt-1 font-bold text-lg">{d.t}</h3>
                                <p className="mt-2 text-sm text-gray-700 leading-relaxed">{d.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== ALL CROSSINGS TABLE */}
            <section className="py-16 lg:py-24">
                <div className={wrap}>
                    <p className={kicker}>Every option at a glance</p>
                    <h2 className={`mt-3 ${h2}`}>Visa run routes from Saudi cities</h2>
                    <div className="mt-8 overflow-x-auto rounded-lg border border-[#EADFD4] bg-white">
                        <table className="w-full min-w-[720px] text-left">
                            <caption className="sr-only">Visa run routes, distances, times and prices</caption>
                            <thead className="bg-[#F4ECE3] text-[12px] uppercase tracking-[0.14em] text-gray-600">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-bold">From</th>
                                    <th scope="col" className="px-4 py-3 font-bold">To</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Distance</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Time one way</th>
                                    <th scope="col" className="px-4 py-3 font-bold">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map(r => (
                                    <tr key={r.from + r.to} className="border-t border-[#EADFD4] align-top">
                                        <td className="px-4 py-3 text-gray-700">{r.from}</td>
                                        <th scope="row" className="px-4 py-3">
                                            <Link href={r.href} className="font-semibold underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#5C1A2B]">{r.to}</Link>
                                            <span className="block text-xs font-normal text-gray-500">{r.via}</span>
                                        </th>
                                        <td className="px-4 py-3 text-gray-700">{r.km}</td>
                                        <td className="px-4 py-3 text-gray-700">{r.time}</td>
                                        <td className="px-4 py-3 text-sm font-semibold text-[#5C1A2B]">{r.price ?? 'On quote'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm text-gray-600">Prices are per vehicle. Same-day returns and waiting time are added to the quote.</p>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="bg-white border-t border-[#EADFD4] py-16 lg:py-24">
                <div className={`${wrap} grid lg:grid-cols-12 gap-10`}>
                    <div className="lg:col-span-4">
                        <p className={kicker}>Questions</p>
                        <h2 className={`mt-3 ${h2}`}>Visa run taxi FAQs</h2>
                        <p className="mt-4 text-gray-700">
                            Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a>
                        </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-[#EADFD4] border-y border-[#EADFD4]">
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
                    <h2 className="font-serif text-2xl font-bold">Related pages</h2>
                    <ul className="mt-6 flex flex-wrap gap-3">
                        {[
                            ['/locations/dammam/bahrain-causeway', 'Bahrain Causeway guide'],
                            ['/routes/riyadh-to-bahrain', 'Riyadh to Bahrain'],
                            ['/routes/dammam-to-bahrain', 'Dammam to Bahrain'],
                            ['/routes/riyadh-to-doha', 'Riyadh to Doha'],
                            ['/services/tabuk-to-jordan-border', 'Tabuk to Jordan border'],
                            ['/routes/makkah-to-jeddah-airport', 'Makkah to Jeddah Airport'],
                            ['/locations/dammam', 'Taxi in Dammam'],
                            ['/services', 'All services'],
                        ].map(([href, t]) => (
                            <li key={href}>
                                <Link href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-[#D9CFC4] bg-white px-4 text-sm font-semibold hover:border-[#5C1A2B] hover:text-[#5C1A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">{t}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="text-white py-14" style={{ backgroundColor: MAROON }}>
                <div className={`${wrap} flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
                    <div className="max-w-2xl">
                        <h2 className="font-serif text-3xl font-bold">Planning a visa run?</h2>
                        <p className="mt-2 text-white/75">Tell us where you are, where you want to cross and when. We confirm the car and the full price on WhatsApp.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#finder" className="inline-flex items-center justify-center min-h-[48px] rounded-md bg-brand-gold px-6 font-semibold text-gray-900 hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Find my border</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
