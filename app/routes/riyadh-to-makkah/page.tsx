import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import UmrahRoadQuote from './UmrahRoadQuote';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/riyadh-to-makkah';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Makkah.');

const TITLE = 'Riyadh to Makkah Taxi | Private Car for Umrah, Door to Hotel';
const DESCRIPTION =
    'Private taxi from Riyadh to your Makkah hotel for Umrah — about 870 km via Taif, with a Miqat stop for ihram. Overnight or morning departures. WhatsApp quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈870 km, 8–9 h driving (existing route data). Indices of DEPART match
   DEPARTURES in ./UmrahRoadQuote (#depart-n links). */

const DEPART = [
    {
        hash: '#depart-0',
        tag: 'Overnight',
        h: 'Leave after Isha, arrive around Fajr',
        d: 'A popular choice for Umrah. Rest in the car overnight and reach Makkah early in the morning, when the roads into the city are usually calmer.',
        when: 'e.g. leave 9–10 pm · arrive about 6–7 am',
    },
    {
        hash: '#depart-1',
        tag: 'Early morning',
        h: 'Leave before sunrise, arrive in the afternoon',
        d: 'Better if you’d rather sleep at home and travel in daylight. Good for families with young children and for passengers who don’t sleep well on the road.',
        when: 'e.g. leave 4–5 am · arrive early-to-mid afternoon',
    },
];

const ROUTE = [
    { h: 'Riyadh', d: 'Pickup at your home, hotel or King Khalid International Airport.' },
    { h: 'Highway 40 west', d: 'Long, straight driving across Najd. Fuel, food and prayer stops at highway service stations.' },
    { h: 'Taif region', d: 'The road climbs towards Taif. About an hour or so from Makkah.' },
    { h: 'Miqat', d: 'Stop to enter ihram if you are performing Umrah on arrival.' },
    { h: 'Makkah', d: 'Straight to your hotel — Ajyad, Aziziyah, near the Haram or elsewhere.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 'Up to 4', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', pax: 'Up to 7', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'SUV', pax: 'Up to 7', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', pax: 'Up to 11', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
    { name: 'Toyota Coaster', kind: 'Minibus', pax: 'Up to 17', img: '/toyota-coaster-minibus.webp', href: '/fleet/toyota-coaster' },
];

const FAQS = [
    { q: 'How far is Riyadh from Makkah by road?', a: 'About 870 km. The usual route runs west from Riyadh on Highway 40 across the Najd plateau, through the Taif region and down into Makkah.' },
    { q: 'How long does a taxi from Riyadh to Makkah take?', a: 'Around 8 to 9 hours of driving, plus time for rest, prayer and the Miqat stop. Most families should allow 9 to 10 hours door to door.' },
    { q: 'How much is a taxi from Riyadh to Makkah?', a: 'This route is quoted per vehicle, depending on the vehicle, pickup point, departure time and stops. For reference, our Riyadh to Jeddah route starts from SAR 1,500 in a Toyota Camry and SAR 2,500 in a GMC Yukon. Send your details and we confirm your exact price on WhatsApp.' },
    { q: 'Which Miqat do pilgrims from Riyadh use?', a: 'Travellers coming from Riyadh and the Najd region via Taif pass the Miqat of Qarn al-Manazil, known today as As-Sayl al-Kabir. On the Al Hada road it is at Wadi Muharram. Tell us you need a Miqat stop and we plan it into the journey. For rulings on which Miqat applies to you, follow qualified religious guidance.' },
    { q: 'Can I enter ihram at home in Riyadh instead?', a: 'Many pilgrims choose to stop at the Miqat to bathe and change. Others prefer to wear ihram before leaving. This is a religious decision — follow qualified guidance — and either way your driver can stop at the Miqat for prayer.' },
    { q: 'Should I leave at night or in the morning?', a: 'Overnight departures after Isha usually arrive around Fajr and suit pilgrims who sleep in the car. Early morning departures arrive in the afternoon and suit families who prefer daylight travel. Choose either in the form.' },
    { q: 'Do I need a permit to perform Umrah?', a: 'Yes. Umrah requires a permit booked through the official Nusuk app or website. Arrange it before you travel. Makkah city is open to Muslims only.' },
    { q: 'Can you drop me directly at my Makkah hotel?', a: 'Yes, door to door to your hotel. Some streets close to the Haram have traffic restrictions at busy times, so the driver takes you as close as is permitted.' },
    { q: 'Can I book the return from Makkah to Riyadh?', a: 'Yes. Tick the return option in the form, or switch the direction to Makkah → Riyadh.' },
    { q: 'How do I pay, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Payment details are confirmed with your booking.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Riyadh to Makkah private taxi',
        description: 'Private long-distance transfers from Riyadh to hotels in Makkah for Umrah, with optional Miqat stop, and return.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'City', name: 'Makkah' }],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const indigo = 'text-[#1B2150]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.08] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#1B2150] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function RiyadhToMakkahPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — full-bleed image */}
            <section className="relative isolate overflow-hidden bg-[#0E1230] text-white">
                <Image src="/makkah-haram-night-view.webp" alt="The Kaaba and Masjid al-Haram in Makkah at night" fill priority sizes="100vw" className="-z-10 object-cover object-center opacity-60" />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0E1230] via-[#0E1230]/85 to-[#0E1230]/30" />
                <div className={`${wrap} pt-6 pb-20 md:pb-28`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white font-medium">Riyadh to Makkah</li>
                        </ol>
                    </nav>
                    <div className="mt-14 md:mt-20 max-w-2xl">
                        <p className={`${kicker} text-brand-gold`}>Riyadh → Makkah · for Umrah</p>
                        <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.03] sm:text-5xl lg:text-[3.8rem] font-bold">
                            Riyadh to Makkah Taxi — A Private Car for Your Umrah Journey
                        </h1>
                        <p className="mt-6 text-lg text-white/80 leading-relaxed">
                            From your door in Riyadh to your hotel in Makkah, with a stop at the Miqat for ihram. Travel overnight and
                            arrive for Fajr, or leave at dawn and arrive by afternoon.
                        </p>
                        <dl className="mt-8 grid grid-cols-3 max-w-md border-y border-white/20 divide-x divide-white/20">
                            {[['Distance', '≈ 870 km'], ['Driving', '8–9 hrs'], ['Via', 'Taif']].map(([k, v]) => (
                                <div key={k} className="py-4 pl-4 first:pl-0">
                                    <dt className="text-[11px] uppercase tracking-[0.18em] text-white/55">{k}</dt>
                                    <dd className="mt-1 font-serif text-2xl font-bold">{v}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book" className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold px-7 font-bold text-gray-900 hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Plan my journey
                            </a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#1FAF54] px-7 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== WHEN TO LEAVE + FORM */}
            <section className="bg-[#F3F1EA] py-16 md:py-24" aria-labelledby="when">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[1fr_460px] items-start`}>
                    <div>
                        <p className={`${kicker} ${indigo}`}>Plan your departure</p>
                        <h2 id="when" className={`${h2} mt-3`}>Overnight or early morning?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed max-w-xl">
                            It’s a long day either way. Pick the plan that suits your family — tap one to add it to your quote.
                        </p>
                        <div className="mt-10 space-y-5">
                            {DEPART.map((p, i) => (
                                <a key={p.tag} href={p.hash}
                                    className="group block rounded-xl bg-white p-6 md:p-7 ring-1 ring-[#E2DDCC] transition hover:ring-2 hover:ring-[#1B2150] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="flex items-start gap-5">
                                        <span aria-hidden="true" className={`flex h-12 w-12 flex-none items-center justify-center rounded-full text-xl ${i === 0 ? 'bg-[#1B2150] text-brand-gold' : 'bg-brand-gold text-[#1B2150]'}`}>{i === 0 ? '☾' : '☀'}</span>
                                        <div>
                                            <p className={`text-xs font-bold uppercase tracking-[0.18em] ${indigo}`}>{p.tag}</p>
                                            <h3 className="mt-1 font-serif text-xl md:text-2xl font-bold">{p.h}</h3>
                                            <p className="mt-2 text-gray-700 leading-relaxed">{p.d}</p>
                                            <p className="mt-3 text-sm font-semibold text-gray-500">{p.when}</p>
                                            <span className="mt-3 inline-block text-sm font-bold text-[#1B2150] group-hover:underline underline-offset-4">Choose this plan →</span>
                                        </div>
                                    </div>
                                </a>
                            ))}
                        </div>
                        <p className="mt-5 text-sm text-gray-500">Times are examples and depend on stops and traffic. We suggest a pickup time with your quote.</p>
                    </div>
                    <div id="book" className="scroll-mt-24 lg:sticky lg:top-24 rounded-2xl bg-white p-5 sm:p-7 shadow-xl ring-1 ring-black/5">
                        <p className={`${kicker} text-[#8A6A00]`}>Request a quote</p>
                        <h2 className="mt-2 font-serif text-2xl font-bold">Your Riyadh–Makkah trip</h2>
                        <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with a price and a suggested pickup time.</p>
                        <UmrahRoadQuote />
                    </div>
                </div>
            </section>

            {/* ============================== MIQAT */}
            <section className="py-16 md:py-24" aria-labelledby="miqat">
                <div className={`${wrap} grid gap-12 lg:grid-cols-2 items-center`}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <Image src="/taif-al-hada.webp" alt="Mountain road in the Taif region on the way to Makkah" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div>
                        <p className={`${kicker} text-[#8A6A00]`}>On the way</p>
                        <h2 id="miqat" className={`${h2} mt-3`}>The Miqat for pilgrims from Riyadh</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                Coming from Riyadh through the Taif region, you pass <strong>Qarn al-Manazil</strong> — known today as
                                <strong> As-Sayl al-Kabir</strong>. If your route uses the Al Hada road, the Miqat point there is at
                                <strong> Wadi Muharram</strong>. Both have mosques and facilities where pilgrims bathe, change into ihram and pray.
                            </p>
                            <p>
                                Tick “Stop at the Miqat” in the form and we build the stop into your timing. Have your ihram clothes in a bag
                                you can reach easily, not under the luggage.
                            </p>
                            <p className="text-sm text-gray-500">
                                We are a transport service and don’t give religious rulings. For which Miqat applies to you and how to enter
                                ihram, follow qualified religious guidance.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== ROUTE */}
            <section className="bg-[#0E1230] text-white py-16 md:py-20" aria-labelledby="route">
                <div className={wrap}>
                    <p className={`${kicker} text-brand-gold`}>The road</p>
                    <h2 id="route" className="font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.08] mt-3">Riyadh to Makkah in five stages</h2>
                    <ol className="mt-12 grid gap-8 md:grid-cols-5 md:gap-5">
                        {ROUTE.map((r, i) => (
                            <li key={r.h} className="relative md:pt-10">
                                {i < ROUTE.length - 1 && <span aria-hidden="true" className="hidden md:block absolute top-[14px] left-0 right-[-20px] h-[2px] bg-white/15" />}
                                <span aria-hidden="true" className={`md:absolute md:top-0 inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${i === 3 ? 'bg-white text-[#0E1230]' : 'bg-brand-gold text-gray-900'}`}>{i + 1}</span>
                                <h3 className="mt-3 md:mt-2 font-serif text-xl font-bold">{r.h}</h3>
                                <p className="mt-1.5 text-white/70 leading-relaxed text-[15px]">{r.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============================== BEFORE YOU TRAVEL */}
            <section className="py-16 md:py-24" aria-labelledby="prep">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={`${kicker} ${indigo}`}>Before you travel</p>
                        <h2 id="prep" className={`${h2} mt-3`}>Good to know</h2>
                    </div>
                    <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
                        {[
                            ['Umrah permit', 'Book your Umrah permit through the official Nusuk app or website before you set off.'],
                            ['Makkah is for Muslims only', 'Non-Muslim travellers can’t enter Makkah city. For Jeddah or Taif, see the links below.'],
                            ['Hotel details', 'Share the hotel name and booking so the driver can take you to the right entrance.'],
                            ['Luggage', 'Tell us the number of bags — it decides whether a sedan is enough or you need a van.'],
                            ['Food and water', 'Highway service stations have food, but bring water and snacks for children.'],
                            ['Busy seasons', 'Ramadan and the Hajj season are the busiest times. Book early and allow extra time near the Haram.'],
                        ].map(([t, d]) => (
                            <div key={t} className="border-t-2 border-brand-gold pt-4">
                                <dt className="font-serif text-lg font-bold">{t}</dt>
                                <dd className="mt-1 text-gray-700 leading-relaxed">{d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============================== VEHICLES & PRICE */}
            <section className="bg-[#F3F1EA] py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
                        <div className="max-w-2xl">
                            <p className={`${kicker} ${indigo}`}>Vehicles & price</p>
                            <h2 id="vehicles" className={`${h2} mt-3`}>A car for every group size</h2>
                            <p className="mt-4 text-gray-700 leading-relaxed">
                                Riyadh to Makkah is quoted per vehicle, not per person. For reference, our{' '}
                                <Link href="/routes/riyadh-to-jeddah" className="font-semibold underline underline-offset-4">Riyadh to Jeddah</Link>{' '}
                                route starts from SAR 1,500 in a Toyota Camry and SAR 2,500 in a GMC Yukon. All vehicles are subject to availability.
                            </p>
                        </div>
                        <a href="#book" className={textLink}>Get my price →</a>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="overflow-hidden rounded-xl bg-white ring-1 ring-[#E2DDCC]">
                                <div className="relative aspect-[4/3] bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for a Riyadh to Makkah taxi`} fill sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-serif text-lg font-bold">{v.name}</h3>
                                    <p className="text-sm text-gray-500">{v.kind} · {v.pax}</p>
                                    <Link href={v.href} className={`${textLink} text-sm`}>Details →</Link>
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
                    <h2 id="faq" className={`${h2} mt-3`}>Riyadh to Makkah taxi — common questions</h2>
                    <div className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className={`flex-none mt-1 text-xl leading-none ${indigo} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                    <p className="mt-8 text-gray-700">
                        Another question? Ask on{' '}
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                    </p>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="border-t border-gray-200 py-14" aria-labelledby="related">
                <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
                    <div>
                        <h2 id="related" className="font-serif text-xl font-bold">From Riyadh</h2>
                        <ul className="mt-3">
                            {[['Riyadh Airport to Makkah', '/routes/riyadh-airport-to-makkah'], ['Riyadh to Madinah', '/routes/riyadh-to-madinah'], ['Riyadh to Jeddah', '/routes/riyadh-to-jeddah'], ['Riyadh to Taif', '/routes/riyadh-to-taif']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">Back and onward</h2>
                        <ul className="mt-3">
                            {[['Makkah to Riyadh', '/routes/makkah-to-riyadh'], ['Makkah to Madinah', '/routes/makkah-to-madinah'], ['Makkah Ziyarat', '/services/makkah-ziyarat'], ['Makkah taxi', '/locations/makkah']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">Umrah services</h2>
                        <ul className="mt-3">
                            {[['Umrah taxi', '/services/umrah-taxi'], ['Riyadh to Makkah Umrah taxi', '/services/riyadh-to-makkah-umrah-taxi'], ['Taif taxi', '/locations/taif'], ['Price list', '/pricing']].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="relative isolate overflow-hidden bg-[#0E1230] text-white">
                <div className={`${wrap} py-16 md:py-20 grid gap-6 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Ready for your journey to Makkah?</h2>
                        <p className="mt-2 text-white/75 max-w-xl">Send your pickup, hotel, date and passengers — we reply with a price and a suggested departure time.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="tel:+966575806733"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-white/40 px-6 font-bold text-white hover:bg-white hover:text-[#0E1230] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            Call us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
