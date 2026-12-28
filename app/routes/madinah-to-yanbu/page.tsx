import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CoastQuote from './CoastQuote';
import { YANBU_ZONES } from './options';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/madinah-to-yanbu';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to Yanbu.');

const TITLE = 'Madinah to Yanbu Taxi | Private Car, About 220 km & 2.5 Hours';
const DESCRIPTION =
    'Private taxi from Madinah hotels or Madinah Airport to Yanbu Al Bahr, Yanbu Industrial City, Yanbu Airport or a Red Sea resort. Stop at Badr on request.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   ≈220 km, ≈2.5 h west of Madinah (route data). No confirmed price for this
   route — quoted per vehicle. */

const FACTS = [['Distance', '≈ 220 km'], ['Driving', '≈ 2.5 hrs'], ['Price', 'Per vehicle, on quote']];

const JOURNEY = [
    { h: 'Pickup in Madinah', d: 'From your hotel near Masjid an-Nabawi, a home in Madinah, Madinah Airport (MED) or the Haramain train station.' },
    { h: 'West towards the coast', d: 'The road leaves Madinah heading west across the Hejaz towards the Red Sea. Short breaks for prayer or refreshments can be added.' },
    { h: 'Optional stop at Badr', d: 'Some travellers visit Badr, site of the Battle of Badr, on the way. Choose “One way with a stop at Badr” and it is included in the quote — it adds time to the trip.' },
    { h: 'Arrive in Yanbu', d: 'Drop-off at your hotel, home, company gate, resort or Yanbu Airport — in Yanbu Al Bahr or the industrial city.' },
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', fit: '1–3 people with light luggage', pax: 4, img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', kind: 'Family van', fit: 'Families with suitcases', pax: 7, img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', fit: 'Extra comfort for families', pax: 7, img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', kind: 'Group van', fit: 'Groups and work crews', pax: 11, img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How far is Yanbu from Madinah?', a: 'About 220 km by road. The exact distance depends on where you start in Madinah and which part of Yanbu you are going to — Yanbu Al Bahr and the industrial city are separate areas along the coast.' },
    { q: 'How long does a taxi from Madinah to Yanbu take?', a: 'Around 2.5 hours of driving, plus any stops. A stop at Badr on the way adds extra time.' },
    { q: 'How much is a taxi from Madinah to Yanbu?', a: 'Madinah to Yanbu is quoted per vehicle, not per person, based on your exact pickup, drop-off zone, vehicle and any stops. Send your details and we confirm the full price on WhatsApp before you book.' },
    { q: 'What is the difference between Yanbu Al Bahr and Yanbu Industrial City?', a: 'Yanbu Al Bahr is the main city with the old town, corniche and most hotels. Yanbu Industrial City (Al Sinaiyah) is the Royal Commission industrial area, a separate zone along the coast. Tell us which one you need so the quote is right.' },
    { q: 'Can I stop at Badr on the way?', a: 'Yes, on request. Choose “One way with a stop at Badr” in the form and tell us how long you would like to stay. It adds time to the journey and is included in your quote.' },
    { q: 'Can you pick me up at Madinah Airport?', a: 'Yes. Choose Madinah Airport (MED) as the pickup and add your flight number or landing time in the notes.' },
    { q: 'Is there a bus from Madinah to Yanbu?', a: 'Yes, intercity buses run between the two cities’ bus stations and are the cheapest option for one person. A private car goes door to door, leaves when you choose and suits families, groups and luggage.' },
    { q: 'Can I book a return trip to Madinah?', a: 'Yes. Choose “Return on another day” or “Same-day return” and add the details. You can also see our Yanbu to Madinah route.' },
    { q: 'Can I pay by card, and do drivers speak English?', a: 'Card payments are accepted, and English-speaking drivers are available — mention it when you book. Child seats are subject to availability.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Madinah to Yanbu private taxi',
        description: 'Private intercity transfers from Madinah hotels, Madinah Airport and the Haramain station to Yanbu Al Bahr, Yanbu Industrial City, Yanbu Airport and Red Sea resorts.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Madinah' }, { '@type': 'City', name: 'Yanbu' }],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const sea = 'text-[#0A3D62]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#0A3D62] underline decoration-brand-gold decoration-2 underline-offset-4 hover:decoration-[#0A3D62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function MadinahToYanbuPage() {
    return (
        <div className="bg-[#F5F8FA] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO — diptych: Madinah | Red Sea */}
            <section className="grid lg:grid-cols-2">
                <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[640px] bg-gray-800">
                    <Image src="/masjid-nabawi-madinah.webp" alt="Masjid an-Nabawi in Madinah at sunset" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <p className="absolute bottom-5 left-5 rounded-full bg-black/55 px-4 py-1.5 text-sm font-semibold text-white">Start: Madinah</p>
                </div>
                <div className="bg-[#0A3D62] text-white flex">
                    <div className="w-full max-w-xl px-5 sm:px-10 lg:px-14 py-8 lg:py-12 flex flex-col">
                        <nav aria-label="Breadcrumb" className="text-sm text-white/60">
                            <ol className="flex flex-wrap items-center gap-2">
                                <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                                <li aria-hidden="true">/</li>
                                <li><Link href="/routes" className="hover:text-white underline-offset-4 hover:underline">Routes</Link></li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-white font-medium">Madinah to Yanbu</li>
                            </ol>
                        </nav>
                        <div className="mt-10 lg:mt-auto">
                            <p className={`${kicker} text-brand-gold`}>Madinah → Red Sea coast</p>
                            <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.05] sm:text-5xl lg:text-[3.3rem] font-bold">
                                Madinah to Yanbu Taxi — From the Prophet’s City to the Red Sea
                            </h1>
                            <p className="mt-5 text-lg text-white/80 leading-relaxed">
                                A private car with your own driver, door to door from your Madinah hotel or Madinah Airport to Yanbu Al Bahr,
                                the industrial city, Yanbu Airport or a coastal resort. One price for the whole vehicle.
                            </p>
                            <dl className="mt-8 grid grid-cols-3 border-y border-white/20">
                                {FACTS.map(([k, v], i) => (
                                    <div key={k} className={`flex flex-col-reverse py-4 ${i ? 'pl-4 border-l border-white/20' : ''}`}>
                                        <dt className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white/55">{k}</dt>
                                        <dd className="font-serif text-xl sm:text-2xl font-bold leading-tight">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href="#quote" className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold px-7 font-bold text-gray-900 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Get a price</a>
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-white/40 px-7 font-bold text-white hover:bg-white hover:text-[#0A3D62] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">WhatsApp {PHONE_DISPLAY}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== WHICH YANBU + QUOTE */}
            <section className="py-16 md:py-20" aria-labelledby="zones">
                <div className={`${wrap} grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-start`}>
                    <div>
                        <p className={`${kicker} ${sea}`}>Before you book</p>
                        <h2 id="zones" className={`mt-3 ${h2}`}>Which part of Yanbu are you going to?</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed max-w-xl">
                            Yanbu is spread along the coast, and the main city and the industrial city are separate areas. Knowing your
                            zone helps us quote the right distance and send the driver to the right place.
                        </p>
                        <ol className="mt-8 border-t border-[#CFDCE6]">
                            {YANBU_ZONES.map((z, i) => (
                                <li key={z.name} className="border-b border-[#CFDCE6]">
                                    <a href={`#zone-${i}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        <span className="font-serif text-2xl font-bold text-[#8FB3CC] tabular-nums leading-none pt-1">{String.fromCharCode(65 + i)}</span>
                                        <span>
                                            <span className="block font-serif text-xl font-bold group-hover:text-[#0A3D62]">{z.name}</span>
                                            <span className="mt-1 block text-gray-700 leading-relaxed">{z.d}</span>
                                        </span>
                                        <span className="mt-1 text-sm font-bold text-[#0A3D62] whitespace-nowrap">Select <span aria-hidden="true">→</span></span>
                                    </a>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-5 text-sm text-gray-600">Not sure? Send a location pin on WhatsApp and we work it out for you.</p>
                    </div>

                    <div id="quote" className="scroll-mt-24 lg:sticky lg:top-24 rounded-2xl bg-white p-5 sm:p-7 border border-[#CFDCE6] shadow-[0_24px_60px_-30px_rgba(10,61,98,0.5)]">
                        <p className={`${kicker} ${sea}`}>Quote</p>
                        <h2 className="mt-1 font-serif text-2xl font-bold">Madinah → Yanbu</h2>
                        <p className="mt-1 mb-5 text-sm text-gray-600">We reply on WhatsApp with the price for your vehicle.</p>
                        <CoastQuote />
                    </div>
                </div>
            </section>

            {/* ============================== JOURNEY */}
            <section className="bg-white border-y border-[#CFDCE6] py-16 md:py-20" aria-labelledby="journey">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${sea}`}>The journey</p>
                        <h2 id="journey" className={`mt-3 ${h2}`}>From Madinah to the coast, step by step</h2>
                    </div>
                    <ol className="mt-12 grid gap-10 md:grid-cols-4 md:gap-6">
                        {JOURNEY.map((j, i) => (
                            <li key={j.h} className="relative">
                                <div className="flex items-center gap-3">
                                    <span className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-bold ${i === JOURNEY.length - 1 ? 'bg-brand-gold text-gray-900' : 'bg-[#0A3D62] text-white'}`}>{i + 1}</span>
                                    {i < JOURNEY.length - 1 && <span aria-hidden="true" className="hidden md:block h-px flex-1 bg-[repeating-linear-gradient(90deg,#0A3D62_0_8px,transparent_8px_14px)]" />}
                                </div>
                                <h3 className="mt-4 font-serif text-xl font-bold">{j.h}</h3>
                                <p className="mt-2 text-gray-700 leading-relaxed">{j.d}</p>
                            </li>
                        ))}
                    </ol>
                    <p className="mt-10 text-gray-700">
                        Visiting Badr as a separate trip? See <Link href="/routes/madinah-to-badr" className={textLink}>Madinah to Badr</Link>.
                    </p>
                </div>
            </section>

            {/* ============================== VEHICLES + PRICE */}
            <section className="py-16 md:py-20" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                        <div>
                            <p className={`${kicker} ${sea}`}>Vehicles & price</p>
                            <h2 id="vehicles" className={`mt-3 ${h2}`}>Choose your vehicle</h2>
                        </div>
                        <p className="text-gray-700 leading-relaxed">
                            Madinah to Yanbu is quoted per vehicle — not per person — based on your pickup, Yanbu zone, vehicle and
                            any stop at Badr. The price is confirmed on WhatsApp before you book.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="bg-white border border-[#CFDCE6] flex flex-col">
                                <div className="relative aspect-[4/3] bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} for the Madinah to Yanbu trip`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <p className={`text-xs font-bold uppercase tracking-[0.16em] ${sea}`}>{v.kind} · up to {v.pax}</p>
                                    <h3 className="mt-1 font-serif text-xl font-bold">{v.name}</h3>
                                    <p className="mt-2 flex-1 text-sm text-gray-600">{v.fit}</p>
                                    <Link href={v.href} className={`${textLink} text-sm`}>About the {v.name}</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== BUS OR CAR */}
            <section className="bg-[#0A3D62] text-white py-16 md:py-20" aria-labelledby="bus">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.8fr_1.2fr]`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>Your options</p>
                        <h2 id="bus" className="mt-3 font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1]">Bus or private car?</h2>
                    </div>
                    <dl className="grid gap-8 sm:grid-cols-2">
                        <div className="border-t border-white/30 pt-4">
                            <dt className="font-serif text-xl font-bold">Intercity bus</dt>
                            <dd className="mt-2 text-white/75 leading-relaxed">Cheapest for one person travelling light, between the two bus stations on a fixed timetable. Add a ride at each end.</dd>
                        </div>
                        <div className="border-t border-brand-gold pt-4">
                            <dt className="font-serif text-xl font-bold">Private car</dt>
                            <dd className="mt-2 text-white/75 leading-relaxed">Door to door from your hotel, at the time you choose, with room for luggage — and a stop at Badr if you want one. One price for the whole car.</dd>
                        </div>
                    </dl>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="py-16 md:py-20" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} ${sea}`}>FAQ</p>
                        <h2 id="faq" className={`mt-3 ${h2}`}>Madinah to Yanbu taxi questions</h2>
                        <p className="mt-4 text-gray-700">Something else? <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={textLink}>Ask on WhatsApp</a></p>
                    </div>
                    <div className="border-t border-[#CFDCE6]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group border-b border-[#CFDCE6]">
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-serif text-lg font-bold">{f.q}</h3>
                                    <span aria-hidden="true" className={`mt-1 text-xl font-bold ${sea} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed max-w-2xl">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="bg-white border-t border-[#CFDCE6] py-14" aria-labelledby="related">
                <div className={wrap}>
                    <h2 id="related" className="font-serif text-2xl font-bold">More routes around Madinah and Yanbu</h2>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            ['Yanbu to Madinah', '/routes/yanbu-to-madinah'],
                            ['Madinah Airport to Yanbu', '/routes/madinah-airport-to-yanbu'],
                            ['Jeddah to Yanbu', '/routes/jeddah-to-yanbu'],
                            ['Yanbu to Jeddah', '/routes/yanbu-to-jeddah'],
                            ['Madinah to Badr', '/routes/madinah-to-badr'],
                            ['Madinah to Makkah', '/routes/madinah-to-makkah'],
                            ['Yanbu taxi', '/locations/yanbu'],
                            ['Madinah taxi', '/locations/madinah'],
                        ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                    </ul>
                </div>
            </section>
        </div>
    );
}
