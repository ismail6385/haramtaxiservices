import type { Metadata } from 'next';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import { getServicesByCategory, orderedCategories } from '@/lib/serviceCategories';
import ServiceFinder from './ServiceFinder';

const URL = 'https://haramtaxiservice.com/services';
const TITLE = 'Taxi & Chauffeur Services in Saudi Arabia | Haram Taxi Service';
const DESCRIPTION =
    'Private taxi services across Saudi Arabia: airport transfers, Umrah trips, Makkah–Madinah, Ziyarat, intercity, GCC and hourly chauffeur. Price before you book.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Hello Haram Taxi Service, I would like a quote.')}`;
const name = (t: string) => t.split('|')[0].trim();

/* Owner-confirmed starting prices only (lib/priceList.ts, routesData). */
const FROM: Record<string, { trip: string; price: string; href: string }> = {
    'airport-taxi': { trip: 'Jeddah Airport → Makkah hotel', price: 'SAR 300', href: '/routes/jeddah-airport-to-makkah' },
    'umrah-hajj': { trip: 'Makkah ↔ Madinah hotel', price: 'SAR 400', href: '/routes/makkah-to-madinah' },
    'ziyarat-tours': { trip: 'Makkah or Madinah Ziyarat', price: 'SAR 250', href: '/services/makkah-ziyarat' },
    'intercity-gcc-border': { trip: 'Dammam → Riyadh', price: 'SAR 500', href: '/routes/dammam-to-riyadh' },
    'vip-corporate': { trip: 'Car with driver, per hour', price: 'SAR 100', href: '/services/hourly-chauffeur' },
};

const POPULAR = [
    { trip: 'Jeddah Airport → Makkah hotel', sedan: 300, gmc: 450, href: '/routes/jeddah-airport-to-makkah' },
    { trip: 'Makkah ↔ Madinah hotel', sedan: 400, gmc: 1000, href: '/routes/makkah-to-madinah' },
    { trip: 'Makkah hotel → Jeddah Airport', sedan: 250, gmc: 450, href: '/routes/makkah-to-jeddah-airport' },
    { trip: 'Madinah Airport → Madinah hotel', sedan: 150, gmc: 350, href: '/routes/madinah-airport-to-madinah-hotel' },
    { trip: 'Makkah or Madinah Ziyarat', sedan: 250, gmc: 450, href: '/services/makkah-ziyarat' },
    { trip: 'Car with driver, per hour', sedan: 100, gmc: 130, href: '/services/hourly-chauffeur' },
];

const STEPS = [
    ['Tell us the trip', 'Pickup, drop-off, date, passengers and bags — on WhatsApp or the quote form below.'],
    ['Get a price', 'We reply with a price for the whole vehicle. Nothing is booked until you accept it.'],
    ['Travel', 'Your driver picks you up at the agreed time and place, in a private car with no shared riders.'],
];

const FACTS = ['Private car — never shared', 'Price per vehicle, agreed before booking', 'Card payments accepted', 'English-speaking drivers available', 'Child seats subject to availability'];

const FAQS = [
    { q: 'What taxi services do you offer in Saudi Arabia?', a: 'Private airport transfers, Umrah and Hajj transport, Makkah to Madinah trips, Ziyarat tours and day trips, intercity and GCC cross-border transfers, hourly chauffeur and corporate transport, and local city rides. Every trip is in a private car with your own driver.' },
    { q: 'How do I book a private taxi?', a: 'Send your pickup, drop-off, date and number of passengers on WhatsApp (+966 57 580 6733) or use the quote form. We reply with a price for the whole vehicle, and the booking is only made once you accept it.' },
    { q: 'How much does a private taxi cost?', a: 'Prices are per vehicle, not per person. For example, Jeddah Airport to a Makkah hotel starts from SAR 300 in a Toyota Camry and SAR 450 in a GMC Yukon, Makkah to Madinah from SAR 400 and SAR 1,000, and a Makkah or Madinah Ziyarat from SAR 250 and SAR 450. See the full price list for more trips.' },
    { q: 'Which vehicles can I choose?', a: 'Toyota Camry sedan (up to 4 passengers), Hyundai Staria or GMC Yukon (up to 7), Toyota Hiace (up to 11) and Toyota Coaster minibus for larger groups. If you are unsure, tell us your group and luggage and we suggest one.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Yes, card payments are accepted, and English-speaking drivers are available — mention it when you book.' },
    { q: 'Do you drive to Bahrain, Qatar or the UAE?', a: 'Cross-border trips can be arranged on request, subject to passenger documents, vehicle eligibility and border rules. Tell us your route and nationality when you ask for a quote.' },
    { q: 'Do you provide child seats?', a: 'Child seats are subject to availability. Add it to your request and we confirm with your quote.' },
];

export default function ServicesIndexPage() {
    const byCat = getServicesByCategory();
    const cats = orderedCategories();
    const total = cats.reduce((n, c) => n + byCat[c.slug].length, 0);
    const items = cats
        .flatMap(c => byCat[c.slug].map(s => ({ slug: s.slug, title: name(s.title), cat: c.slug })))
        .sort((a, b) => a.title.localeCompare(b.title));

    const schema = [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
        {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Haram Taxi Service — service categories',
            itemListElement: cats.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, url: `https://haramtaxiservice.com/services/category/${c.slug}` })),
        },
        { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ];

    const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
    const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
    const h2 = 'font-display text-3xl md:text-[2.4rem] font-black leading-[1.1] text-gray-900';

    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — directory index */}
            <section className="bg-brand-navy text-white">
                <div className={`${wrap} pt-6 pb-16 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Services</li>
                        </ol>
                    </nav>
                    <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>All services</p>
                            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.4rem] font-black">
                                Taxi &amp; Chauffeur Services in Saudi Arabia
                            </h1>
                            <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-xl">
                                Haram Taxi Service arranges private cars with a driver across Saudi Arabia and the GCC — airport pickups,
                                Umrah journeys, Makkah to Madinah, Ziyarat, intercity trips and chauffeurs by the hour. You get one price for
                                the whole vehicle before you book.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href={WA} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    WhatsApp +966 57 580 6733
                                </a>
                                <Link href="/pricing"
                                    className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-white/30 px-6 font-bold text-white hover:bg-white hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    See the price list
                                </Link>
                            </div>
                            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
                                {FACTS.slice(0, 4).map(f => <li key={f} className="flex items-center gap-2"><span aria-hidden="true" className="text-brand-gold">●</span>{f}</li>)}
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/60">What do you need?</h2>
                            <ol className="mt-4 border-t border-white/15">
                                {cats.map((c, i) => {
                                    const Icon = c.icon;
                                    return (
                                        <li key={c.slug} className="border-b border-white/15">
                                            <a href={`#${c.slug}`} className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                <span className="font-display text-lg font-black text-white/35 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                                <span>
                                                    <span className="flex items-center gap-2 text-lg font-bold group-hover:text-brand-gold">
                                                        <Icon className="h-4 w-4 text-brand-gold" aria-hidden="true" />{c.label}
                                                    </span>
                                                    <span className="mt-0.5 block text-sm text-white/60 line-clamp-1">{c.description}</span>
                                                </span>
                                                <span className="text-sm font-semibold text-white/50 tabular-nums whitespace-nowrap">{byCat[c.slug].length}</span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ol>
                            <p className="mt-4 text-sm text-white/55">{total} services in total — <a href="#all-services" className="underline underline-offset-4 hover:text-white">search them all</a>.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== POPULAR PRICES */}
            <section className="bg-brand-gold-pale border-b border-brand-gold/30 py-14 md:py-16" aria-labelledby="popular">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div>
                            <p className={`${kicker} text-[#8A6A00]`}>Starting prices</p>
                            <h2 id="popular" className={`mt-2 ${h2}`}>Popular trips</h2>
                        </div>
                        <p className="text-gray-700 max-w-md">Per vehicle, not per person. Toyota Camry sedan and GMC Yukon SUV. Your exact price is confirmed on WhatsApp.</p>
                    </div>
                    <div className="mt-8 overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left">
                            <caption className="sr-only">Popular private taxi trips and starting prices in SAR</caption>
                            <thead>
                                <tr className="border-b-2 border-gray-900 text-xs uppercase tracking-[0.14em] text-gray-700">
                                    <th scope="col" className="py-3 font-bold">Trip</th>
                                    <th scope="col" className="py-3 font-bold text-right">Camry</th>
                                    <th scope="col" className="py-3 font-bold text-right">GMC Yukon</th>
                                </tr>
                            </thead>
                            <tbody>
                                {POPULAR.map(p => (
                                    <tr key={p.trip} className="border-b border-gray-900/10">
                                        <th scope="row" className="py-3.5 font-semibold">
                                            <Link href={p.href} className="hover:underline underline-offset-4 decoration-brand-navy">{p.trip}</Link>
                                        </th>
                                        <td className="py-3.5 text-right font-display text-lg font-black tabular-nums">SAR {p.sedan.toLocaleString('en-US')}</td>
                                        <td className="py-3.5 text-right font-display text-lg font-black tabular-nums">SAR {p.gmc.toLocaleString('en-US')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 text-sm text-gray-700">Hourly prices are per hour. <Link href="/pricing" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Full price list →</Link></p>
                </div>
            </section>

            {/* ============================== CATEGORIES */}
            {cats.map((c, i) => {
                const all = byCat[c.slug];
                const top = all.slice(0, 8);
                const from = FROM[c.slug];
                return (
                    <section key={c.slug} id={c.slug} aria-labelledby={`${c.slug}-h`} className={`scroll-mt-24 py-16 md:py-20 border-b border-gray-200 ${i % 2 ? 'bg-gray-50' : 'bg-white'}`}>
                        <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
                            <div className="lg:sticky lg:top-28 self-start">
                                <p className={`${kicker} text-gray-500`}>{String(i + 1).padStart(2, '0')} · {all.length} services</p>
                                <h2 id={`${c.slug}-h`} className={`mt-2 ${h2}`}>{c.label}</h2>
                                <p className="mt-4 text-gray-700 leading-relaxed">{c.intro[0] ?? c.description}</p>
                                {from && (
                                    <Link href={from.href} className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white px-5 py-4 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        <span className="text-sm text-gray-600">{from.trip}</span>
                                        <span className="text-right"><span className="block text-[11px] uppercase tracking-wider text-gray-500">from</span><span className="font-display text-xl font-black">{from.price}</span></span>
                                    </Link>
                                )}
                                <Link href={`/services/category/${c.slug}`}
                                    className="mt-6 inline-flex min-h-[48px] items-center rounded-xl bg-brand-navy px-6 font-bold text-white hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    All {all.length} {c.label} services
                                </Link>
                            </div>
                            <ul className="border-t border-gray-300">
                                {top.map(s => (
                                    <li key={s.slug} className="border-b border-gray-300">
                                        <Link href={`/services/${s.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                            <span>
                                                <span className="block font-bold text-[17px] group-hover:text-brand-navy group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">{name(s.title)}</span>
                                                <span className="mt-1 block text-sm text-gray-600 line-clamp-2">{s.description}</span>
                                            </span>
                                            <span aria-hidden="true" className="text-xl text-gray-400 group-hover:text-brand-navy transition-transform group-hover:translate-x-1">→</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>
                );
            })}

            {/* ============================== A–Z */}
            <section id="all-services" aria-labelledby="az" className="scroll-mt-24 bg-gray-50 py-16 md:py-20">
                <div className={wrap}>
                    <p className={`${kicker} text-gray-500`}>A–Z</p>
                    <h2 id="az" className={`mt-2 ${h2}`}>Find a service</h2>
                    <p className="mt-3 text-gray-700 max-w-2xl">Search by city, airport or place. Don’t see your trip? Most journeys in Saudi Arabia can still be arranged — just ask.</p>
                    <div className="mt-8">
                        <ServiceFinder items={items} cats={cats.map(c => ({ slug: c.slug, label: c.label }))} />
                    </div>
                </div>
            </section>

            {/* ============================== HOW IT WORKS */}
            <section className="bg-brand-navy text-white py-16 md:py-20" aria-labelledby="how">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Booking</p>
                        <h2 id="how" className="mt-2 font-display text-3xl md:text-[2.4rem] font-black leading-[1.1]">How booking works</h2>
                        <ul className="mt-6 space-y-2 text-white/80">
                            {FACTS.map(f => <li key={f} className="flex gap-3"><span aria-hidden="true" className="text-brand-gold">—</span>{f}</li>)}
                        </ul>
                    </div>
                    <ol className="grid gap-8 sm:grid-cols-3">
                        {STEPS.map(([h, d], i) => (
                            <li key={h} className="border-t-2 border-brand-gold pt-5">
                                <span className="font-display text-4xl font-black text-brand-gold tabular-nums">{i + 1}</span>
                                <h3 className="mt-2 text-xl font-bold">{h}</h3>
                                <p className="mt-2 text-white/70 leading-relaxed">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} text-gray-500`}>FAQ</p>
                        <h2 id="faq" className={`mt-2 ${h2}`}>Questions about our services</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">Ask on WhatsApp</a></p>
                    </div>
                    <div className="border-t border-gray-300">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-gray-300">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="text-lg font-bold">{f.q}</h3>
                                    <span aria-hidden="true" className="mt-0.5 text-xl font-bold text-gray-500 transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
