import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Phone } from 'lucide-react';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import QuotePlanner from './QuotePlanner';

// Dedicated page. Takes precedence over app/routes/[slug] for this URL;
// the slug is excluded from that template's generateStaticParams.

const URL = 'https://haramtaxiservice.com/routes/qassim-to-makkah';
const PHONE_DISPLAY = '+966 57 580 6733';
const PHONE_HREF = 'tel:+966575806733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

export const metadata: Metadata = {
    alternates: { canonical: URL },
    title: { absolute: 'Qassim to Makkah Taxi | Private Umrah Transfer' },
    description:
        'Private taxi from Buraidah, Unaizah, Ar Rass or Qassim Airport to Makkah, with a Miqat stop for Umrah. Camry, GMC, Staria or Hiace. Quote on WhatsApp.',
    keywords: [
        'Qassim to Makkah taxi service', 'Al Qassim to Makkah private taxi', 'Buraidah to Makkah taxi', 'Unaizah to Makkah taxi',
        'Ar Rass to Makkah taxi', 'Qassim to Makkah Umrah transport', 'Qassim to Makkah private car', 'Qassim airport to Makkah',
    ],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'Qassim to Makkah Taxi | Private Umrah Transfer',
        description: 'Private car and driver from Al Qassim to your Makkah hotel, with a Miqat stop for Umrah. Quote on WhatsApp.',
        url: URL,
        type: 'website',
    },
};

/* ------------------------------------------------------------------ */
/* Research-based facts                                                */
/* ------------------------------------------------------------------ */
// Rome2rio: Buraydah→Mecca ≈823 km road, ≈9 h 47 min driving; Ar Rass→Makkah ≈741–746 km, ≈8 h 50 min.
// Travelprofy: Buraydah→Mecca ≈930 km, ≈9 h 19 min (different routing).
// No reliable road figure found for Unaizah; it lies between Buraidah and Ar Rass, so no number is published.
const ORIGINS = [
    { town: 'Buraidah', dist: '≈ 820–930 km', time: 'About 9–10 h of driving', note: 'Depends on the highway taken; route calculators differ.' },
    { town: 'Unaizah', dist: 'Between the two', time: 'Driving time also in between', note: 'South of Buraidah, so usually a little shorter than from Buraidah.' },
    { town: 'Ar Rass', dist: '≈ 740–750 km', time: 'About 8.5–9 h of driving', note: 'The closest of the main Qassim towns to Makkah.' },
    { town: 'Qassim Airport (ELQ)', dist: 'Similar to Buraidah', time: 'About 9–10 h of driving', note: 'Prince Naif bin Abdulaziz International Airport.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', img: '/toyota-camry-taxi-sedan.webp', pax: 4, bags: 2, who: 'Couples and small families travelling light.', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon XL', img: '/gmc-yukon-xl-taxi.webp', pax: 7, bags: 6, who: 'Families who want a full-size SUV for the long highway drive.', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', img: '/hyundai-staria-family-taxi.webp', pax: 7, bags: 7, who: 'Families with children and plenty of Umrah luggage.', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', img: '/toyota-hiace-commuter-van.webp', pax: 11, bags: 10, who: 'Extended families and groups travelling together.', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    {
        q: 'How far is Al Qassim from Makkah by road?',
        a: 'It depends on where you start. Route calculators put Buraidah at roughly 820–930 km from Makkah depending on the highway used, and Ar Rass at about 740–750 km. Unaizah falls between the two. We confirm the route for your exact pickup address when we quote.',
    },
    {
        q: 'How long does a private taxi from Qassim to Makkah take?',
        a: 'Driving time is about 8.5 to 10 hours depending on your pickup town and route, before any stops. With breaks for prayer, meals, fuel and the Miqat, most passengers should plan for a long day on the road.',
    },
    {
        q: 'Can you pick me up from Buraidah?',
        a: 'Yes. Pickups are from homes, hotels and other addresses in Buraidah. Send a location pin or the district and street when you book.',
    },
    {
        q: 'Can you collect passengers from Unaizah or Ar Rass?',
        a: 'Yes. Choose your town in the planner, or tell us the address in your message. Other Qassim towns can be quoted on request.',
    },
    {
        q: 'Is pickup available from Prince Naif bin Abdulaziz International Airport?',
        a: 'Yes, you can request pickup from Prince Naif bin Abdulaziz International Airport (ELQ), which serves Al Qassim. Share your flight number and arrival time so the pickup can be planned around your flight.',
    },
    {
        q: 'Can we stop at the Miqat for Umrah?',
        a: 'Yes. Tell us when booking that you are travelling for Umrah and the driver will stop at the Miqat on your route so you can enter Ihram. Which Miqat that is depends on the route — see the Miqat section on this page.',
    },
    {
        q: 'Should we tell the driver about our Ihram arrangements?',
        a: 'Yes, ideally when you book and again at pickup. Let us know whether you will change into Ihram at the Miqat or before leaving home, so the stop can be planned. Drivers can stop for you but do not give religious guidance; for rulings, please ask a qualified scholar.',
    },
    {
        q: 'Which vehicle is suitable for a family?',
        a: 'For up to 7 people, the Hyundai Staria (about 7 large bags) or GMC Yukon XL (about 6 bags) suit most families. Larger families can choose the Toyota Hiace for up to 11 passengers. Tell us your luggage and we will suggest the right car.',
    },
    {
        q: 'Is the quote for the whole vehicle or per passenger?',
        a: 'For the whole vehicle. The price does not change with each seat you fill, within the vehicle’s capacity.',
    },
    {
        q: 'Can I book a return journey?',
        a: 'Yes. Choose “Return to Qassim” in the planner, or ask for a return quote with your return date and Makkah pickup address.',
    },
    {
        q: 'Can I book Qassim to Makkah and then Madinah?',
        a: 'Yes. Choose “Continue to Madinah” in the planner and give your planned date. We can quote Qassim → Makkah and Makkah → Madinah together.',
    },
    {
        q: 'Can I book a larger vehicle for a group?',
        a: 'Yes. The Toyota Hiace carries up to 11 passengers. For bigger groups, ask about two vehicles or our group transport options.',
    },
    {
        q: 'How do I confirm my booking?',
        a: 'Send your request on WhatsApp or through the booking form. We reply with availability, the vehicle and the price. Your booking is confirmed when you accept the quote, and you receive the driver’s details before pickup.',
    },
    {
        q: 'What payment methods are available?',
        a: 'Card or cash (SAR). Under our current terms, payment is made on completion of the service. Please confirm the payment arrangement when you accept your quote.',
    },
];

const RELATED = [
    { l: 'Makkah to Qassim', d: 'The return journey', h: '/routes/makkah-to-qassim' },
    { l: 'Makkah to Madinah', d: 'Continue after Umrah', h: '/routes/makkah-to-madinah' },
    { l: 'Buraidah to Madinah', d: 'Visit Madinah first', h: '/routes/buraidah-to-madinah' },
    { l: 'Riyadh to Makkah', d: 'From the capital', h: '/routes/riyadh-to-makkah' },
    { l: 'Hail to Makkah', d: 'From the north', h: '/routes/hail-to-makkah' },
    { l: 'Dammam to Makkah', d: 'From the Eastern Province', h: '/routes/dammam-to-makkah' },
    { l: 'Jeddah Airport to Makkah', d: 'Flying instead?', h: '/routes/jeddah-airport-to-makkah' },
];
const SERVICES = [
    { l: 'Umrah taxi service', h: '/services/umrah-taxi' },
    { l: 'Makkah Ziyarat tour', h: '/services/makkah-ziyarat' },
    { l: 'Group transport', h: '/services/group-transport' },
    { l: 'Private chauffeur', h: '/services/chauffeur-service' },
    { l: 'Taxi in Buraidah', h: '/locations/buraidah' },
    { l: 'Taxi in Unaizah', h: '/locations/unaizah' },
    { l: 'Taxi in Ar Rass', h: '/locations/al-rass' },
];

/* ------------------------------------------------------------------ */

export default function QassimToMakkahPage() {
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: 'Qassim to Makkah Taxi | Private Umrah Transfer',
            inLanguage: 'en',
            description: 'Private taxi from Al Qassim (Buraidah, Unaizah, Ar Rass) to Makkah, with Miqat planning for Umrah travellers.',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            name: 'Qassim to Makkah private taxi',
            url: URL,
            serviceType: 'Private intercity taxi transfer',
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
            areaServed: [
                { '@type': 'City', name: 'Buraidah' },
                { '@type': 'City', name: 'Unaizah' },
                { '@type': 'City', name: 'Ar Rass' },
                { '@type': 'City', name: 'Makkah' },
            ],
            paymentAccepted: 'Cash, Credit Card',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ];

    return (
        <div className="bg-[#FBFAF7] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO — full-bleed, cinematic ============ */}
            <section className="relative isolate text-white">
                <Image
                    src="/makkah-highway-scenic-route.webp"
                    alt="Private SUV on the highway approaching Makkah, with the Makkah Clock Tower on the horizon"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[70%_60%] -z-10"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
                <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-10 lg:pb-14 min-h-[86svh] lg:min-h-[680px] flex flex-col">
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <Link href="/" className="hover:text-brand-gold">Home</Link>
                        <span className="mx-2" aria-hidden>/</span>
                        <Link href="/routes" className="hover:text-brand-gold">Routes</Link>
                        <span className="mx-2" aria-hidden>/</span>
                        <span className="text-white" aria-current="page">Qassim to Makkah</span>
                    </nav>

                    <div className="mt-auto max-w-3xl">
                        <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">
                            Al Qassim <span className="w-10 h-px bg-brand-gold" aria-hidden /> Miqat <span className="w-10 h-px bg-brand-gold" aria-hidden /> Makkah
                        </p>
                        <h1 className="mt-5 font-serif font-bold tracking-tight text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[4.5rem]">
                            Qassim to Makkah Taxi Service
                        </h1>
                        <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-2xl leading-relaxed">
                            A private car from Buraidah, Unaizah, Ar Rass or anywhere in Al Qassim to your hotel in Makkah — with a stop at
                            the Miqat when you are travelling for Umrah.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#quote" className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-md bg-brand-gold text-brand-navy font-bold hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Get a quote
                            </a>
                            <a href={wa('Hello, I would like a quote for a private taxi from Qassim to Makkah.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-md bg-white/10 backdrop-blur border border-white/30 font-semibold hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-y-5 border-t border-white/20 pt-6">
                        {[
                            { k: 'Road distance', v: '≈ 740–930 km', s: 'by pickup town' },
                            { k: 'Driving time', v: '8.5–10 h', s: 'before stops' },
                            { k: 'Your car', v: 'Private', s: 'no shared seats' },
                            { k: 'Vehicles', v: '4 sizes', s: 'up to 11 passengers' },
                        ].map(f => (
                            <div key={f.k} className="pr-4">
                                <dt className="text-[11px] uppercase tracking-[0.18em] text-white/60">{f.k}</dt>
                                <dd className="mt-1 text-2xl sm:text-3xl font-bold tabular-nums">{f.v}</dd>
                                <dd className="text-xs text-white/60">{f.s}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ QUOTE ============ */}
            <section id="quote" className="scroll-mt-32 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 lg:gap-16">
                    <div className="lg:col-span-7 order-2 lg:order-1">
                        <QuotePlanner />
                    </div>
                    <aside className="lg:col-span-5 order-1 lg:order-2 lg:border-l lg:border-gray-200 lg:pl-12">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gray-500">How the quote works</p>
                        <p className="mt-4 font-serif text-3xl font-bold leading-snug">One price for the whole car — agreed before you leave Qassim.</p>
                        <ol className="mt-8 space-y-5">
                            {[
                                ['Send your trip', 'Town, date, passengers and bags. Mention Umrah if you need the Miqat stop.'],
                                ['Receive a quote', 'Vehicle, price and availability, by WhatsApp.'],
                                ['Accept to book', 'Driver details follow before pickup. Pay by card or cash on completion.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="grid grid-cols-[2.5rem_1fr]">
                                    <span className="font-serif text-2xl font-bold text-brand-gold tabular-nums">{i + 1}</span>
                                    <span>
                                        <span className="block font-bold">{t}</span>
                                        <span className="block text-gray-600 text-sm mt-0.5">{d}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                        <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-navy hover:underline underline-offset-4">
                            <Phone className="w-4 h-4" aria-hidden /> Prefer to talk? {PHONE_DISPLAY}
                        </a>
                    </aside>
                </div>
            </section>

            {/* ============ ORIGINS ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28" aria-labelledby="origin-h">
                <div className="max-w-3xl">
                    <h2 id="origin-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
                        How far is it from your town to Makkah?
                    </h2>
                    <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                        Al Qassim covers a wide area, so there is no single distance. The drive heads south-west across Najd towards the
                        Makkah region, and the exact route — and therefore the Miqat — depends on where you start and the highway taken.
                    </p>
                </div>

                <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-brand-navy">
                    {ORIGINS.map((o, i) => (
                        <div key={o.town} className={`py-7 sm:pr-6 ${i > 0 ? 'lg:pl-6 lg:border-l border-gray-200' : ''} ${i % 2 === 1 ? 'sm:pl-6 sm:border-l lg:border-l' : ''} border-b lg:border-b-0 border-gray-200`}>
                            <h3 className="text-xl font-bold">{o.town}</h3>
                            <p className="mt-4 text-3xl font-bold tabular-nums">{o.dist}</p>
                            <p className="text-gray-500">{o.time}</p>
                            <p className="mt-3 text-sm text-gray-600">{o.note}</p>
                        </div>
                    ))}
                </div>
                <p className="mt-6 text-xs text-gray-500 max-w-3xl">
                    Approximate road figures from Rome2rio and other route calculators, which differ by route. Actual distance and time
                    depend on your pickup address, the highway, traffic and stops. Other Qassim towns are quoted on request.
                </p>
            </section>

            {/* ============ MIQAT ============ */}
            <section className="bg-brand-navy text-white" aria-labelledby="miqat-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="grid lg:grid-cols-12 gap-12">
                        <div className="lg:col-span-6">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">For Umrah travellers</p>
                            <h2 id="miqat-h" className="mt-4 font-serif text-3xl sm:text-5xl font-bold leading-tight">
                                Which Miqat do you pass from Qassim?
                            </h2>
                            <p className="mt-6 text-white/75 text-lg leading-relaxed">
                                Al Qassim is part of Najd, and the Miqat for travellers from Najd is <strong className="text-white">Qarn al-Manazil</strong>,
                                known today as <strong className="text-white">As-Sayl al-Kabir</strong>, north-east of Makkah. Road routes from Qassim that
                                approach Makkah from the Taif side pass this Miqat.
                            </p>
                            <p className="mt-4 text-white/75 leading-relaxed">
                                If you travel via Madinah instead — for example, visiting Madinah first — your Miqat is{' '}
                                <strong className="text-white">Dhul Hulaifah (Abyar Ali)</strong> on the way out of Madinah. Because the route decides the
                                Miqat, please tell us you are travelling for Umrah when you book.
                            </p>
                        </div>

                        <div className="lg:col-span-5 lg:col-start-8 self-end">
                            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] overflow-hidden">
                                <Image src="/umrah-family-arrival.webp" alt="Family in Ihram arriving at their Makkah hotel after a private transfer"
                                    fill sizes="(min-width: 1024px) 38vw, 100vw" className="object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* Two-route diagram */}
                    <div className="mt-16 grid md:grid-cols-2 gap-px bg-white/15 border border-white/15">
                        {[
                            {
                                tag: 'Approaching via the Taif side',
                                stops: ['Al Qassim', 'Highway towards Makkah via the Taif side', 'Qarn al-Manazil · As-Sayl al-Kabir', 'Makkah'],
                                miqat: 2,
                            },
                            {
                                tag: 'Via Madinah',
                                stops: ['Al Qassim', 'Madinah', 'Dhul Hulaifah · Abyar Ali', 'Makkah'],
                                miqat: 2,
                            },
                        ].map(r => (
                            <div key={r.tag} className="bg-brand-navy p-6 sm:p-8">
                                <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">{r.tag}</p>
                                <ol className="mt-5 relative border-l border-white/25 ml-1.5 space-y-5">
                                    {r.stops.map((s, i) => (
                                        <li key={s} className="pl-6 relative">
                                            <span className={`absolute -left-[7px] top-1 w-3.5 h-3.5 rounded-full ${i === r.miqat ? 'bg-brand-gold ring-4 ring-brand-gold/25' : 'bg-brand-navy border-2 border-white/60'}`} aria-hidden />
                                            <span className={i === r.miqat ? 'font-bold text-brand-gold' : 'text-white/85'}>{s}</span>
                                            {i === r.miqat && <span className="block text-xs text-white/50 mt-0.5">Miqat — enter Ihram here</span>}
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        ))}
                    </div>

                    <div className="mt-14 grid lg:grid-cols-3 gap-10">
                        <div>
                            <h3 className="font-bold text-lg">Before you leave</h3>
                            <p className="mt-2 text-white/70 leading-relaxed">Pack Ihram clothing in the cabin, not the boot. Many travellers perform ghusl at home and change at the Miqat.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Tell us when you book</h3>
                            <p className="mt-2 text-white/70 leading-relaxed">Say you are going for Umrah and whether you will change at the Miqat. The stop is then planned into your journey.</p>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">Religious questions</h3>
                            <p className="mt-2 text-white/70 leading-relaxed">Drivers stop where you need but do not give rulings. For questions about Ihram, please ask a qualified scholar.</p>
                        </div>
                    </div>
                    <a href={wa('Hello, I am travelling from Qassim to Makkah for Umrah. Please include a Miqat stop in my quote.')} target="_blank" rel="noopener noreferrer"
                        className="mt-12 inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:opacity-90">
                        Request a quote with a Miqat stop
                    </a>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section className="py-20 lg:py-28" aria-labelledby="veh-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-8 mb-10">
                    <h2 id="veh-h" className="lg:col-span-6 font-serif text-3xl sm:text-5xl font-bold leading-tight">Choose a car for your family</h2>
                    <p className="lg:col-span-5 lg:col-start-8 text-gray-600 leading-relaxed self-end">
                        Umrah trips mean luggage. Pick by suitcases first, then seats. Capacities are a guide — they vary with bag sizes and
                        the vehicle’s configuration, so we confirm the right car with your quote.
                    </p>
                </div>
                {/* Horizontal scroll on mobile, grid on desktop */}
                <ul className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:max-w-7xl lg:mx-auto pb-4 [scrollbar-width:thin]">
                    {VEHICLES.map(v => (
                        <li key={v.name} className="snap-start shrink-0 w-[80%] sm:w-[46%] lg:w-auto bg-white border border-gray-200 flex flex-col">
                            <div className="relative aspect-[4/3] bg-gray-100">
                                <Image src={v.img} alt={`${v.name} for a private Qassim to Makkah transfer`} fill
                                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 80vw" className="object-cover" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-xl font-bold">{v.name}</h3>
                                <div className="mt-4 space-y-2 text-sm">
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-gray-500">Passengers</span>
                                        <span className="flex gap-1" aria-label={`${v.pax} passengers`}>
                                            {Array.from({ length: 11 }).map((_, i) => (
                                                <span key={i} className={`w-2 h-2 rounded-full ${i < v.pax ? 'bg-brand-navy' : 'bg-gray-200'}`} aria-hidden />
                                            ))}
                                        </span>
                                        <span className="font-bold tabular-nums w-5 text-right">{v.pax}</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="text-gray-500">Large bags</span>
                                        <span className="flex-1 h-1.5 bg-gray-200 max-w-[7.5rem]" aria-hidden>
                                            <span className="block h-full bg-brand-gold" style={{ width: `${(v.bags / 10) * 100}%` }} />
                                        </span>
                                        <span className="font-bold tabular-nums w-5 text-right">{v.bags}</span>
                                    </div>
                                </div>
                                <p className="mt-4 text-gray-600 text-sm leading-relaxed flex-1">{v.who}</p>
                                <div className="mt-5 flex items-center justify-between gap-3">
                                    <a href={wa(`Hello, I would like a quote for a ${v.name} from Qassim to Makkah.`)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-md bg-brand-navy text-white text-sm font-semibold hover:bg-black">
                                        Quote this car
                                    </a>
                                    <Link href={v.href} className="text-sm font-semibold text-gray-500 hover:text-brand-navy inline-flex items-center gap-1">
                                        Details <ArrowUpRight className="w-3.5 h-3.5" aria-hidden />
                                    </Link>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ PRICE ============ */}
            <section className="bg-brand-gold-pale/60 border-y border-brand-gold/30" aria-labelledby="price-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-5">
                        <h2 id="price-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">How much is a taxi from Qassim to Makkah?</h2>
                        <p className="mt-5 text-gray-700 text-lg leading-relaxed">
                            We quote each trip individually rather than publishing a flat fare, because the price depends on details only you
                            know. The quote is <strong>per vehicle, not per person</strong>, and you have it in writing before you travel.
                        </p>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-600 mb-3">The price depends on</h3>
                            <ul className="space-y-2 text-gray-800 list-disc pl-5 marker:text-brand-gold">
                                <li>Pickup town and address</li>
                                <li>Makkah drop-off point</li>
                                <li>Vehicle size</li>
                                <li>Travel date</li>
                                <li>Requested stops and waiting</li>
                                <li>Return or onward legs</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-600 mb-3">Ask your quote to confirm</h3>
                            <ul className="space-y-2 text-gray-800 list-disc pl-5 marker:text-brand-gold">
                                <li>The complete amount for your trip</li>
                                <li>Whether any extra stops or waiting are charged</li>
                                <li>The price of a return or Madinah leg</li>
                                <li>Payment by card or cash</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ PLANNING ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28" aria-labelledby="plan-h">
                <h2 id="plan-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">Planning a long day on the road</h2>
                <div className="mt-14 grid md:grid-cols-3 gap-12 md:gap-0 md:divide-x divide-gray-200">
                    {[
                        {
                            phase: 'Before you go',
                            items: [
                                'Share an exact pickup address or location pin.',
                                'Flying into Qassim? Send your flight number.',
                                'Confirm passengers and suitcases so the car fits.',
                                'Tell us about Umrah and your Ihram plans.',
                                'Make sure the quote you accepted is the full amount.',
                            ],
                        },
                        {
                            phase: 'On the road',
                            items: [
                                'You receive the driver’s name and contact before pickup.',
                                'Agree with the driver when to stop for prayer, food and fuel.',
                                'Keep water, snacks, medicine and documents in the cabin.',
                                'The Miqat stop is planned for the right point of the route.',
                            ],
                        },
                        {
                            phase: 'Arriving in Makkah',
                            items: [
                                'Traffic varies — it is heavier in Ramadan, on Fridays and in busy Umrah seasons.',
                                'Near the Haram, cars may be restricted at times; the driver uses the nearest permitted drop-off.',
                                'Send your hotel name in advance to save time on arrival.',
                            ],
                        },
                    ].map((p, i) => (
                        <div key={p.phase} className={i > 0 ? 'md:pl-10' : 'md:pr-10'}>
                            <p className="font-serif text-5xl font-bold text-brand-gold/80 tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                            <h3 className="mt-3 text-xl font-bold">{p.phase}</h3>
                            <ul className="mt-5 space-y-3 text-gray-700">
                                {p.items.map(it => (
                                    <li key={it} className="flex gap-3"><span className="mt-2.5 w-3 h-px bg-gray-400 shrink-0" aria-hidden />{it}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* ============ ONWARD JOURNEYS ============ */}
            <section className="bg-white border-y border-gray-200" aria-labelledby="onward-h">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <h2 id="onward-h" className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Make it a full Umrah trip</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            Many Qassim families combine Makkah and Madinah. Book the legs together and plan the whole journey in one
                            conversation.
                        </p>
                        {/* Mini itinerary */}
                        <ol className="mt-8 flex items-center gap-2 text-sm font-semibold" aria-label="Example itinerary">
                            {['Qassim', 'Makkah', 'Madinah', 'Qassim'].map((s, i, a) => (
                                <li key={i} className="flex items-center gap-2">
                                    <span className={`px-3 py-1.5 ${i === 1 ? 'bg-brand-navy text-white' : 'bg-gray-100'}`}>{s}</span>
                                    {i < a.length - 1 && <span className="text-gray-400" aria-hidden>→</span>}
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="lg:col-span-7 lg:col-start-6">
                        <ul className="grid sm:grid-cols-2 border-t border-gray-200">
                            {RELATED.map(r => (
                                <li key={r.h} className="border-b border-gray-200 sm:odd:pr-6 sm:even:pl-6 sm:even:border-l">
                                    <Link href={r.h} className="group flex items-center justify-between gap-4 py-4">
                                        <span>
                                            <span className="block font-bold group-hover:text-brand-navy">{r.l}</span>
                                            <span className="block text-sm text-gray-500">{r.d}</span>
                                        </span>
                                        <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-brand-navy shrink-0" aria-hidden />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <ul className="mt-8 flex flex-wrap gap-2">
                            {SERVICES.map(s => (
                                <li key={s.h}>
                                    <Link href={s.h} className="inline-flex items-center min-h-[40px] px-4 border border-gray-300 text-sm font-semibold hover:border-brand-navy hover:text-brand-navy">
                                        {s.l}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section className="max-w-5xl mx-auto px-5 sm:px-8 py-20 lg:py-28" aria-labelledby="faq-h">
                <h2 id="faq-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-center">Qassim to Makkah: your questions</h2>
                <p className="mt-4 text-center text-gray-600">Direct answers about distance, Miqat, vehicles, payment and booking.</p>
                <div className="mt-12 border-t border-gray-300">
                    {FAQS.map(f => (
                        <details key={f.q} className="group border-b border-gray-300">
                            <summary className="flex items-start justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                <h3 className="font-semibold text-lg">{f.q}</h3>
                                <span className="mt-0.5 w-7 h-7 shrink-0 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 transition-transform group-open:rotate-45 motion-reduce:transition-none" aria-hidden>+</span>
                            </summary>
                            <p className="pb-6 pr-10 text-gray-700 leading-relaxed">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="relative isolate overflow-hidden text-white" aria-labelledby="final-h">
                <Image src="/makkah-highway-scenic-route.webp" alt="" fill sizes="100vw" className="object-cover object-[70%_50%] -z-10" />
                <div className="absolute inset-0 bg-brand-navy/90 -z-10" />
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-24 text-center">
                    <h2 id="final-h" className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Planning your journey to Makkah?</h2>
                    <p className="mt-5 text-white/75 text-lg">Tell us your town, date and group size. We reply with the right vehicle and a price for the whole car.</p>
                    <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={wa('Hello, I would like a quote for a private taxi from Qassim to Makkah.')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center min-h-[52px] px-8 rounded-md bg-brand-gold text-brand-navy font-bold hover:opacity-90">
                            Get a quote on WhatsApp
                        </a>
                        <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-md border border-white/30 font-semibold hover:bg-white/10">
                            <Phone className="w-4 h-4" aria-hidden /> {PHONE_DISPLAY}
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
