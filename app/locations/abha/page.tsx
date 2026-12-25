import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import AbhaBooking from './AbhaBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/abha';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for private transport in Abha.');

const TITLE = 'Abha Taxi Service | Airport & Private Mountain Transfers';
const DESCRIPTION =
    'Book private transportation in Abha for airport pickups, Al-Soudah, Habala, Rijal Almaa, Khamis Mushait and intercity travel. Request a quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   Distances are rounded ranges reconciled from mapping and tourism sources
   (Dec 2026). Keep these in step with lib/routesData.ts. */

const LOCAL = [
    { dest: 'Abha International Airport (AHB)', km: '16–20 km', time: '20–30 min', note: 'Between Abha and Khamis Mushait', href: '/locations/abha/abha-airport' },
    { dest: 'Al-Soudah', km: '20–30 km', time: '30–45 min', note: 'Depends on the park or viewpoint you choose', href: '/routes/abha-to-al-soudah' },
    { dest: 'Khamis Mushait', km: '25–30 km', time: '30–40 min', note: 'Depends on district and traffic', href: '/routes/abha-to-khamis' },
    { dest: 'Rijal Almaa', km: '45–50 km', time: '1–1.5 hrs', note: 'Steep, winding descent from the highlands', href: '/routes/abha-to-rijal-almaa' },
    { dest: 'Habala (cable car area)', km: '55–60 km', time: 'About 1 hr', note: 'To the upper park — the village is reached by cable car', href: '/routes/abha-to-habala' },
];

const LONG = [
    { dest: 'Jizan', km: 'About 200 km', time: '2.5–3.5 hrs', note: 'Descends the escarpment to the coast', href: '/routes/abha-to-jazan' },
    { dest: 'Najran', km: '255–265 km', time: '3–3.5 hrs', note: 'East through Khamis Mushait', href: '/routes/abha-to-najran' },
    { dest: 'Al-Baha', km: 'About 320 km', time: '4.5–5 hrs', note: 'Mountain road north through the Sarawat', href: '/locations/al-baha' },
    { dest: 'Taif', km: '530–560 km', time: '6–7 hrs', note: 'Long mountain drive — plan breaks', href: '/routes/abha-to-taif' },
    { dest: 'Makkah', km: '600–620 km', time: '7–8 hrs', note: 'Plan prayer and rest stops', href: '/routes/abha-to-makkah' },
    { dest: 'Jeddah', km: '610–650 km', time: '7–8.5 hrs', note: 'Varies with the road chosen', href: '/routes/abha-to-jeddah' },
    { dest: 'Riyadh', km: '950–970 km', time: '10–12 hrs', note: 'A full day — consider flying or splitting it', href: '/routes/abha-to-riyadh' },
];

const GLANCE = [
    {
        group: 'Arriving & getting around',
        items: [
            { t: 'Abha Airport transfers', d: 'Pickups from AHB to hotels and homes in Abha or Khamis Mushait, and drop-offs for departing flights.', href: '#book-airport' },
            { t: 'City & hotel transfers', d: 'Point-to-point rides within Abha — hotel moves, appointments, restaurants and markets.', href: '#book-city' },
            { t: 'Khamis Mushait', d: 'The neighbouring city, about half an hour away — for business, family visits and onward travel.', href: '#book-khamis' },
        ],
    },
    {
        group: 'Into the mountains',
        items: [
            { t: 'Al-Soudah', d: 'The high, forested plateau west of Abha — viewpoints, parks and cooler air.', href: '#book-soudah' },
            { t: 'Habala', d: 'A drive to the cliff-top park; the old village below is reached by cable car.', href: '#book-habala' },
            { t: 'Rijal Almaa', d: 'A heritage village of stone tower houses below the escarpment, west of Abha.', href: '#book-rijal' },
        ],
    },
    {
        group: 'Further afield',
        items: [
            { t: 'Asir regional trips', d: 'Najran, Jizan and Al-Baha — half-day to full-day drives across the south-west.', href: '#book-intercity' },
            { t: 'Long-distance journeys', d: 'Jeddah, Makkah, Taif and Riyadh in a private car, sedan to minibus.', href: '#book-intercity' },
        ],
    },
];

const VEHICLES = [
    { name: 'Toyota Camry', type: 'Sedan', img: '/toyota-camry-taxi-sedan.webp', fit: 'Individuals, couples and business travellers with average luggage.', href: '/fleet/toyota-camry' },
    { name: 'GMC Yukon', type: 'SUV', img: '/gmc-yukon-xl-taxi.webp', fit: 'Families who want more room and a larger vehicle for longer drives.', href: '/fleet/gmc-yukon' },
    { name: 'Hyundai Staria', type: 'Family van', img: '/hyundai-staria-family-taxi.webp', fit: 'Larger families, easy boarding with children and more luggage.', href: '/fleet/hyundai-staria' },
    { name: 'Toyota Hiace', type: 'Group van', img: '/toyota-hiace-commuter-van.webp', fit: 'Extended families and small groups travelling together.', href: '/fleet/toyota-hiace' },
    { name: 'Toyota Coaster', type: 'Minibus', img: '/toyota-coaster-minibus.webp', fit: 'Larger groups, events and organised tours.', href: '/fleet/toyota-coaster' },
];

const AREA_PAGES = [
    { name: 'Abha Airport (AHB)', href: '/locations/abha/abha-airport' },
    { name: 'Al-Soudah', href: '/locations/abha/al-soudah' },
    { name: 'Habala Village', href: '/locations/abha/habala-village' },
    { name: 'Rijal Almaa', href: '/locations/abha/rijal-almaa' },
    { name: 'Asir National Park', href: '/locations/abha/asir-national-park' },
    { name: 'Khamis Mushait (Abha area)', href: '/locations/abha/khamis-mushait' },
];

const NEIGHBOURS = [
    { name: 'Khamis Mushait', href: '/locations/khamis-mushait', d: 'Neighbouring city' },
    { name: 'Asir Region', href: '/locations/asir-region', d: 'Wider region' },
    { name: 'Jazan', href: '/locations/jazan', d: 'Red Sea coast' },
    { name: 'Najran', href: '/locations/najran', d: 'East of Asir' },
    { name: 'Al-Baha', href: '/locations/al-baha', d: 'North on the Sarawat' },
    { name: 'Taif', href: '/locations/taif', d: 'Northern highlands' },
];

const SERVICES = [
    { name: 'Abha Airport Transfer', href: '/services/abha-airport-transfer' },
    { name: 'Abha & Asir Mountain Trips', href: '/services/abha-asir-mountain-tour' },
    { name: 'Private Chauffeur Service', href: '/services/chauffeur-service' },
    { name: 'Group Transportation', href: '/services/group-transport' },
    { name: 'Intercity Taxi Service', href: '/services/intercity-taxi' },
    { name: 'Ziyarat Transportation', href: '/services/ziyarat-tours' },
    { name: 'Umrah Taxi Service', href: '/services/umrah-taxi' },
];

const FAQS = [
    { q: 'How can I book a taxi from Abha Airport?', a: 'Send your flight number, arrival date and time, destination, passenger count and luggage through the form on this page or on WhatsApp. We check availability, confirm the vehicle and quote before the trip, and share pickup instructions once the booking is confirmed.' },
    { q: 'How far is Abha Airport from the city?', a: 'Abha International Airport (AHB) sits between Abha and Khamis Mushait, roughly 16–20 km from central Abha. The drive is usually 20–30 minutes, depending on where you are staying and on traffic.' },
    { q: 'Is Uber available in Abha?', a: 'Ride-hailing apps do operate in Abha, but availability varies, particularly early in the morning, late at night and for pickups from mountain attractions. If you need a fixed pickup time, a larger vehicle or a return trip from Al-Soudah, Habala or Rijal Almaa, a pre-arranged private transfer is easier to plan.' },
    { q: 'Can I book a private taxi from Abha to Al-Soudah?', a: 'Yes. Tell us the exact park, viewpoint or hotel you want to reach, your pickup point and whether you need the driver to wait or come back for you later. Waiting and return trips are quoted when you book.' },
    { q: 'How far is Al-Soudah from Abha?', a: 'Roughly 20–30 km, or about 30–45 minutes, depending on your pickup point and which part of Al-Soudah you are visiting. The road climbs and winds, and fog can slow traffic.' },
    { q: 'Can a taxi take me to Habala Village?', a: 'A taxi can take you to the upper Habala park and cable car area. The historic village sits below the cliff and is visited by cable car, not by road. The cable car is run separately, and its operating days, hours and tickets are not part of the taxi booking.' },
    { q: 'Does a taxi take passengers directly to the Habala cable car area?', a: 'Yes, drop-off is normally at the public parking or entrance near the upper cable car station. Confirm the exact drop-off point when you book. Check the cable car’s current hours with the operator before travelling, as they can change by season.' },
    { q: 'How do I arrange transportation to Rijal Almaa?', a: 'Choose Rijal Almaa in the form, add your pickup point and say whether you want a one-way drop-off or a return trip. The village is about 45–50 km from Abha, and the drive takes roughly 1–1.5 hours on a steep, winding road.' },
    { q: 'Can I book a return taxi from Rijal Almaa?', a: 'Yes. Either book the return at the same time, with the driver waiting for an agreed period, or book a separate pickup time. Arranging the return in advance is safer than looking for a ride on the spot.' },
    { q: 'How far is Khamis Mushait from Abha?', a: 'About 25–30 km between the two city centres, usually 30–40 minutes by car. The exact time depends on the districts you travel between and on traffic.' },
    { q: 'Can I book a full-day mountain excursion?', a: 'Yes, you can request a vehicle with driver for a full day. Share the places you want to visit and your preferred start and finish times. The driver provides transport; guiding, activities and entry tickets are not included.' },
    { q: 'Can I combine Al-Soudah and Rijal Almaa in one itinerary?', a: 'Yes, they are often combined because Rijal Almaa lies west of Abha beyond the Al-Soudah highlands. Allow a full day, and tell us the order you prefer and how long you want at each stop so the quote reflects the waiting time.' },
    { q: 'Can I travel from Abha to Jeddah by private taxi?', a: 'Yes. The drive is about 610–650 km and usually takes 7–8.5 hours plus stops, depending on the road chosen. Early departures are common. Tell us the pickup time, number of passengers and luggage for a quote.' },
    { q: 'How long does the Abha to Riyadh journey take?', a: 'Allow roughly 10–12 hours for about 950–970 km, excluding long breaks. For many travellers a flight is quicker; if you prefer to drive, plan regular rest stops and ask us about the timing.' },
    { q: 'Which vehicle should I choose for my family?', a: 'A sedan suits up to about four passengers with average luggage. Families with more people or bags usually choose an SUV or a family van. Tell us the passenger count, children’s ages and luggage and we will suggest a suitable option, subject to availability.' },
    { q: 'Can I book a van for a large group?', a: 'Yes. Group vans and minibuses can be requested for larger parties, subject to availability. Share the group size and luggage so we can recommend the right vehicle or a combination of vehicles.' },
    { q: 'Are waiting time and additional stops included?', a: 'Only if agreed in your quote. Tell us in advance about any waiting at attractions or extra stops on the way, so they can be planned and priced clearly. Unplanned waiting or stops may change the fare.' },
    { q: 'How do I get a quote for an Abha taxi?', a: `Use the form on this page or send your trip details on WhatsApp at ${PHONE_DISPLAY}. Include pickup, destination, date, time, passengers, luggage and vehicle preference. We reply with a quote after checking the route and availability.` },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: TITLE,
        description: DESCRIPTION,
        inLanguage: 'en',
    },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Private transport in Abha',
        description: 'Private transfers in and from Abha: Abha International Airport, city transfers, Al-Soudah, Habala, Rijal Almaa, Khamis Mushait and intercity journeys.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: { '@type': 'City', name: 'Abha' },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.1] text-[#1E2B26]';
const mist = 'bg-[#EEF2EF]';
const ink = 'text-[#1E2B26]';
const btnGold = 'inline-flex items-center justify-center min-h-[50px] px-6 rounded-lg bg-brand-gold text-brand-navy font-bold hover:bg-[#f0c000] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E2B26]';
const btnPine = 'inline-flex items-center justify-center min-h-[50px] px-6 rounded-lg bg-[#2E4A3F] text-white font-semibold hover:bg-[#1E2B26] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[50px] px-6 rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#2E4A3F] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

/* Layered ridgelines — decorative, not a map. */
function Ridges({ className = '' }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path d="M0 210 L120 150 L210 185 L330 95 L450 160 L560 120 L690 175 L820 80 L940 150 L1060 110 L1180 170 L1300 120 L1440 160 L1440 360 L0 360Z" fill="#3E5D50" opacity=".55" />
            <path d="M0 250 L140 200 L260 230 L380 170 L520 225 L640 190 L760 240 L900 175 L1030 225 L1160 190 L1290 235 L1440 200 L1440 360 L0 360Z" fill="#2E4A3F" opacity=".8" />
            <path d="M0 300 L160 260 L300 285 L450 245 L600 290 L760 255 L910 295 L1070 260 L1230 292 L1440 262 L1440 360 L0 360Z" fill="#EEF2EF" opacity=".25" />
            <path d="M0 330 L200 300 L380 322 L560 296 L760 326 L960 300 L1160 324 L1440 298 L1440 360 L0 360Z" fill="#EEF2EF" />
        </svg>
    );
}

function Arrow() {
    return <span aria-hidden="true">→</span>;
}

export default function AbhaPage() {
    return (
        <div className={`bg-white ${ink}`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO */}
            <section className="relative overflow-hidden bg-[#1E2B26] text-white">
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_0%,rgba(255,204,0,0.16),transparent_55%)]" />
                <Ridges className="absolute bottom-0 left-0 w-full h-[46%] md:h-[52%]" />

                <div className={`${wrap} relative pt-6 pb-16 md:pb-24`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-white/70">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-white underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/locations" className="hover:text-white underline-offset-4 hover:underline">Locations</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-white">Abha</li>
                        </ol>
                    </nav>

                    <div className="mt-10 md:mt-14 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-start">
                        <div className="lg:pt-6">
                            <p className={`${kicker} text-brand-gold`}>Abha · Asir highlands · about 2,200 m above sea level</p>
                            <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem] font-bold">
                                Abha Taxi Service — Airport Transfers &amp; Private Mountain Trips
                            </h1>
                            <p className="mt-6 text-lg text-white/85 leading-relaxed max-w-xl">
                                Arrange private transportation in Abha for airport pickups, hotel transfers, Al-Soudah, Habala, Rijal Almaa,
                                Khamis Mushait and intercity journeys across Saudi Arabia. Request a quote based on your route, passengers
                                and vehicle requirements.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href="#book" className={btnGold}>Book Your Abha Taxi</a>
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Get a WhatsApp Quote</a>
                            </div>
                            <dl className="mt-10 grid grid-cols-3 max-w-lg gap-px rounded-xl overflow-hidden bg-white/15 text-center">
                                {[
                                    ['Airport', '20–30 min', 'AHB to central Abha'],
                                    ['Al-Soudah', '30–45 min', 'up to the plateau'],
                                    ['Jeddah', '7–8.5 hrs', 'long-distance'],
                                ].map(([k, v, n]) => (
                                    <div key={k} className="bg-[#1E2B26]/80 px-2 py-4">
                                        <dt className="text-[11px] uppercase tracking-[0.18em] text-white/60">{k}</dt>
                                        <dd className="mt-1 font-serif text-xl font-bold">{v}</dd>
                                        <dd className="text-[11px] text-white/60">{n}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div id="book" className="scroll-mt-24 rounded-2xl bg-white text-[#1E2B26] shadow-2xl shadow-black/30 p-5 sm:p-7 ring-1 ring-black/5">
                            <p className={`${kicker} text-[#2E4A3F]`}>Request a quote</p>
                            <h2 className="mt-2 font-serif text-2xl font-bold">Plan your Abha trip</h2>
                            <p className="mt-1 text-sm text-gray-600">No fixed fares online — we quote your exact route and vehicle.</p>
                            <div className="mt-5"><AbhaBooking /></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== AT A GLANCE */}
            <section className={`${mist} py-16 md:py-20`} aria-labelledby="glance">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#2E4A3F]`}>At a glance</p>
                        <h2 id="glance" className={`${h2} mt-3`}>Three kinds of trip from Abha</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Most journeys here fall into one of three groups. Each needs slightly different details when you book, so pick the
                            one closest to your plan.
                        </p>
                    </div>
                    <div className="mt-10 grid gap-6 lg:grid-cols-3">
                        {GLANCE.map((g, gi) => (
                            <div key={g.group} className={gi === 1 ? 'rounded-2xl bg-[#2E4A3F] text-white p-6 md:p-7' : 'rounded-2xl bg-white p-6 md:p-7 ring-1 ring-[#DDE3E0]'}>
                                <h3 className={`font-serif text-xl font-bold ${gi === 1 ? 'text-brand-gold' : ''}`}>{g.group}</h3>
                                <ul className="mt-4">
                                    {g.items.map(it => (
                                        <li key={it.t} className={`py-4 border-t first:border-t-0 ${gi === 1 ? 'border-white/15' : 'border-[#E4E9E6]'}`}>
                                            <a href={it.href} className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                                <span className="font-semibold group-hover:underline underline-offset-4">{it.t}</span>
                                                <span className={`mt-1 block text-sm leading-relaxed ${gi === 1 ? 'text-white/80' : 'text-gray-600'}`}>{it.d}</span>
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== AIRPORT */}
            <section className="py-16 md:py-24" aria-labelledby="airport">
                <div className={`${wrap} grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start`}>
                    <div>
                        <p className={`${kicker} text-[#2E4A3F]`}>Airport transfers</p>
                        <h2 id="airport" className={`${h2} mt-3`}>Abha Airport Taxi Service</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                <strong className={ink}>Abha International Airport (AHB)</strong> sits on the plateau between Abha and Khamis Mushait,
                                roughly 16–20 km from central Abha. The drive into the city usually takes 20–30 minutes, depending on where you are
                                staying and on traffic.
                            </p>
                            <p>
                                We arrange private pickups from AHB to hotels, apartments and homes in Abha, Khamis Mushait and the surrounding
                                area, and drop-offs for departing flights. Choose a sedan for one to three travellers, or an SUV, family van or
                                group van when there are more people or more luggage.
                            </p>
                            <p>
                                Share your flight number so we can plan the pickup time. Once your booking is confirmed, we send pickup instructions
                                and the contact details for your trip. Waiting time for long flight delays is agreed in your quote rather than assumed.
                            </p>
                        </div>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book-airport" className={btnPine}>Book an airport pickup</a>
                            <Link href="/locations/abha/abha-airport" className={textLink}>Abha Airport guide <Arrow /></Link>
                        </div>
                    </div>
                    <aside className="rounded-2xl border border-[#DDE3E0] p-6 md:p-8" aria-label="Airport booking checklist">
                        <h3 className="font-serif text-xl font-bold">What to send for an airport pickup</h3>
                        <ol className="mt-5 space-y-4">
                            {[
                                ['Flight number and arrival time', 'So the pickup is planned around your landing.'],
                                ['Exact destination', 'Hotel name or a map pin — Abha and Khamis Mushait addresses can be far apart.'],
                                ['Passengers and children', 'Including children’s ages if you need a child seat (subject to availability).'],
                                ['Number and size of bags', 'Large suitcases decide the vehicle more often than passengers do.'],
                                ['Return flight, if any', 'Book both legs together and we plan the drop-off time with you.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="flex gap-4">
                                    <span className="flex-none w-8 h-8 rounded-full bg-[#EEF2EF] text-[#2E4A3F] font-bold text-sm flex items-center justify-center">{i + 1}</span>
                                    <span><span className="font-semibold">{t}</span><span className="block text-sm text-gray-600">{d}</span></span>
                                </li>
                            ))}
                        </ol>
                    </aside>
                </div>
            </section>

            {/* ============================== AL-SOUDAH (feature) */}
            <section className="relative overflow-hidden bg-[#2E4A3F] text-white" aria-labelledby="soudah">
                <Ridges className="absolute top-0 left-0 w-full h-40 rotate-180 opacity-30" />
                <div className={`${wrap} relative py-16 md:py-24 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-center`}>
                    <div>
                        <p className={`${kicker} text-brand-gold`}>The high plateau</p>
                        <p className="mt-6 font-serif text-[5rem] md:text-[7rem] leading-none font-bold text-white/95">20–30<span className="text-3xl md:text-4xl align-top ml-2">km</span></p>
                        <p className="mt-3 text-white/75">from Abha · about 30–45 minutes, depending on your destination</p>
                    </div>
                    <div>
                        <h2 id="soudah" className="font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.1]">Abha to Al-Soudah Private Taxi</h2>
                        <p className="mt-5 text-white/85 leading-relaxed">
                            Al-Soudah is the forested highland area west of Abha, around Jabal Sawda — often cited as one of the highest points in
                            Saudi Arabia, at roughly 3,000 metres. Visitors come for the viewpoints, juniper woodland, parks and the noticeably cooler air.
                        </p>
                        <p className="mt-4 text-white/85 leading-relaxed">
                            Al-Soudah covers a wide area, so tell us the exact park, viewpoint, resort or hotel you want. A drop-off at one
                            viewpoint and a return pickup from another can both be arranged, as long as they are agreed in advance.
                        </p>
                        <ul className="mt-7 grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                            {[
                                ['Weather', 'Fog, low cloud and rain can roll in quickly, especially in summer. Journey times may be longer.'],
                                ['Return trip', 'Book the return or agree a waiting period up front. Waiting isn’t assumed.'],
                                ['Families', 'Mention children and pushchairs so we pick a vehicle with enough space.'],
                                ['Vehicle', 'The main roads are paved. Any vehicle works for most visits, but larger groups need a van.'],
                            ].map(([t, d]) => (
                                <li key={t} className="border-l-2 border-brand-gold pl-4">
                                    <span className="font-semibold text-white">{t}</span>
                                    <span className="block text-white/75 leading-relaxed">{d}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book-soudah" className={btnGold}>Request an Al-Soudah Transfer</a>
                            <Link href="/routes/abha-to-al-soudah" className="inline-flex items-center gap-1 min-h-[44px] font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                Abha to Al-Soudah route <Arrow />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== HABALA */}
            <section className="py-16 md:py-24" aria-labelledby="habala">
                <div className={wrap}>
                    <div className="max-w-3xl">
                        <p className={`${kicker} text-[#2E4A3F]`}>Cliff-top park &amp; cable car</p>
                        <h2 id="habala" className={`${h2} mt-3`}>Private Taxi from Abha to Habala Village</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed">
                            Habala is an old village set on ledges below a sheer cliff, about 55–60 km from Abha. Visiting it happens in two
                            separate stages — and only the first one is a taxi journey.
                        </p>
                    </div>

                    <ol className="mt-10 grid md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-0 items-stretch">
                        <li className="rounded-2xl bg-[#EEF2EF] p-6 md:p-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2E4A3F]">Stage 1 · By road</p>
                            <h3 className="mt-2 font-serif text-xl font-bold">Abha → upper Habala park</h3>
                            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                                Your driver takes you to the parking or entrance near the upper cable car station — about an hour from Abha.
                                Confirm the exact drop-off point when you book.
                            </p>
                        </li>
                        <li aria-hidden="true" className="hidden md:flex items-center px-4 text-3xl text-[#2E4A3F]">→</li>
                        <li className="rounded-2xl border-2 border-dashed border-[#C9D3CE] p-6 md:p-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">Stage 2 · Not part of the taxi</p>
                            <h3 className="mt-2 font-serif text-xl font-bold">Cable car down to the village</h3>
                            <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                                The cable car is run separately. Its operating days, hours and ticket prices are set by the operator and can
                                change by season — check before you travel. Vehicles can’t drive into the cliffside village.
                            </p>
                        </li>
                    </ol>

                    <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                        <a href="#book-habala" className={btnPine}>Request a Habala transfer</a>
                        <Link href="/routes/abha-to-habala" className={textLink}>Abha to Habala route <Arrow /></Link>
                        <Link href="/locations/abha/habala-village" className={textLink}>Habala Village page <Arrow /></Link>
                    </div>
                </div>
            </section>

            {/* ============================== RIJAL ALMAA */}
            <section className="bg-[#F4F0E8] py-16 md:py-24" aria-labelledby="rijal">
                <div className={`${wrap} grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-start`}>
                    <div>
                        <p className={`${kicker} text-[#8A5A2B]`}>Heritage village · west of Abha</p>
                        <h2 id="rijal" className={`${h2} mt-3`}>Abha to Rijal Almaa Private Transfer</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                Rijal Almaa is a village of multi-storey stone tower houses in a valley below the Asir escarpment. Many of the
                                buildings are trimmed with white quartz stones and have painted interiors. The village has been on UNESCO’s
                                <em> Tentative List</em> since 2015. It is a candidate site, not an inscribed World Heritage Site.
                            </p>
                            <p>
                                The village is about 45–50 km from Abha. The road down from the highlands is steep and winding, so allow roughly
                                1–1.5 hours each way. Choose a one-way drop-off or a return trip with an agreed waiting time. Small groups can
                                travel in a family van or group van.
                            </p>
                            <p>
                                Entry to the village museum, tickets and guiding are not part of the transport booking. If you are moving on
                                afterwards, for example down to Jizan or the coast, tell us so we can plan the luggage space.
                            </p>
                        </div>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#book-rijal" className={btnPine}>Request a Rijal Almaa transfer</a>
                            <Link href="/routes/abha-to-rijal-almaa" className={textLink}>Abha to Rijal Almaa route <Arrow /></Link>
                        </div>
                    </div>
                    <aside className="rounded-2xl bg-white p-6 md:p-8 ring-1 ring-[#E6DDCF]" aria-label="Combining Rijal Almaa with Al-Soudah">
                        <h3 className="font-serif text-xl font-bold">Combining it with Al-Soudah</h3>
                        <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                            Rijal Almaa lies beyond the Al-Soudah highlands, so the two are often visited on the same day. A typical plan:
                        </p>
                        <ol className="mt-5 relative border-l-2 border-[#D8C7AE] ml-2 space-y-5">
                            {[
                                ['Morning', 'Pickup in Abha, up to an Al-Soudah viewpoint while the air is clearer.'],
                                ['Midday', 'Down the escarpment to Rijal Almaa.'],
                                ['Afternoon', 'Return to Abha, or onward to your next stop.'],
                            ].map(([t, d]) => (
                                <li key={t} className="pl-5 relative">
                                    <span aria-hidden="true" className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-[#8A5A2B]" />
                                    <span className="font-semibold">{t}</span>
                                    <span className="block text-sm text-gray-600">{d}</span>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-5 text-xs text-gray-500">Timings depend on weather, traffic and how long you stay at each place.</p>
                    </aside>
                </div>
            </section>

            {/* ============================== NATIONAL PARK & EXCURSIONS */}
            <section className="py-16 md:py-24" aria-labelledby="parks">
                <div className={wrap}>
                    <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12">
                        <div>
                            <p className={`${kicker} text-[#2E4A3F]`}>Day trips</p>
                            <h2 id="parks" className={`${h2} mt-3`}>Asir National Park &amp; mountain excursions</h2>
                            <p className="mt-5 text-gray-700 leading-relaxed">
                                Asir National Park covers a large stretch of highland and escarpment around Abha and Al-Soudah, with picnic
                                areas, woodland and viewpoints spread across different sites. Because the sites are far apart, a vehicle with
                                driver is often the easiest way to see several in one day.
                            </p>
                            <p className="mt-4 text-gray-700 leading-relaxed">
                                We provide the transport. Hiking guides, paragliding, ziplines and attraction tickets are not part of our
                                service, so book those directly with the operators.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row gap-3">
                                <a href="#book-park" className={btnPine}>Plan a mountain day trip</a>
                                <Link href="/locations/abha/asir-national-park" className={textLink}>Asir National Park page <Arrow /></Link>
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-px rounded-2xl overflow-hidden bg-[#DDE3E0] ring-1 ring-[#DDE3E0] self-start">
                            {[
                                ['Pickup', 'Hotel, home or airport. One pickup point keeps the plan simple.'],
                                ['Exact visitor point', 'Name the park, gate or car park, not just the area.'],
                                ['Return plan', 'A set return time, or the driver waits for an agreed period.'],
                                ['Waiting time', 'Quoted in advance. Unplanned waiting may change the fare.'],
                                ['Weather', 'Fog and rain can close viewpoints or slow roads. Have a backup stop in mind.'],
                                ['Vehicle', 'Based on group size and luggage. Not every site is suited to every vehicle.'],
                            ].map(([t, d]) => (
                                <div key={t} className="bg-white p-5">
                                    <h3 className="font-semibold">{t}</h3>
                                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{d}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== KHAMIS MUSHAIT */}
            <section className={`${mist} py-14 md:py-16`} aria-labelledby="khamis">
                <div className={`${wrap} grid md:grid-cols-[auto_1fr] gap-8 md:gap-14 items-center`}>
                    <div className="font-serif text-[#2E4A3F]">
                        <p className="text-6xl font-bold leading-none">25–30 km</p>
                        <p className="mt-2 text-sm font-sans text-gray-600">about 30–40 minutes between centres</p>
                    </div>
                    <div>
                        <h2 id="khamis" className="font-serif text-2xl md:text-3xl font-bold">Khamis Mushait Taxi Service</h2>
                        <p className="mt-3 text-gray-700 leading-relaxed">
                            Khamis Mushait is Abha’s larger neighbour to the east, and the airport lies between the two. We cover hotel and
                            residential pickups, business trips, family visits and onward intercity journeys starting in either city. Give
                            the exact district, because travel times differ across the two cities.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-x-6">
                            <a href="#book-khamis" className={textLink}>Request a Khamis Mushait transfer <Arrow /></a>
                            <Link href="/routes/abha-to-khamis" className={textLink}>Abha to Khamis route <Arrow /></Link>
                            <Link href="/locations/khamis-mushait" className={textLink}>Khamis Mushait taxi <Arrow /></Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== TIMES TABLE */}
            <section className="py-16 md:py-24" aria-labelledby="times">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#2E4A3F]`}>Planning</p>
                        <h2 id="times" className={`${h2} mt-3`}>Travel times and distances from Abha</h2>
                    </div>

                    {[{ title: 'Around Abha', rows: LOCAL }, { title: 'Across Saudi Arabia', rows: LONG }].map(block => (
                        <div key={block.title} className="mt-10">
                            <h3 className="font-serif text-xl font-bold">{block.title}</h3>
                            {/* Desktop table */}
                            <div className="mt-4 hidden md:block rounded-xl overflow-hidden ring-1 ring-[#DDE3E0]">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-[#EEF2EF] text-[#1E2B26]">
                                        <tr>
                                            <th scope="col" className="px-5 py-3 font-semibold">Destination</th>
                                            <th scope="col" className="px-5 py-3 font-semibold">Approx. distance</th>
                                            <th scope="col" className="px-5 py-3 font-semibold">Estimated time</th>
                                            <th scope="col" className="px-5 py-3 font-semibold">Travel information</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#E4E9E6]">
                                        {block.rows.map(r => (
                                            <tr key={r.dest}>
                                                <th scope="row" className="px-5 py-4 font-semibold">
                                                    <Link href={r.href} className="underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">{r.dest}</Link>
                                                </th>
                                                <td className="px-5 py-4 tabular-nums">{r.km}</td>
                                                <td className="px-5 py-4 tabular-nums">{r.time}</td>
                                                <td className="px-5 py-4 text-gray-600">{r.note}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            {/* Mobile list */}
                            <ul className="mt-4 md:hidden divide-y divide-[#E4E9E6] rounded-xl ring-1 ring-[#DDE3E0]">
                                {block.rows.map(r => (
                                    <li key={r.dest} className="p-4">
                                        <Link href={r.href} className="font-semibold underline-offset-4 hover:underline">{r.dest}</Link>
                                        <p className="mt-1 text-sm tabular-nums">{r.km} · {r.time}</p>
                                        <p className="text-sm text-gray-600">{r.note}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <p className="mt-6 text-sm text-gray-600 max-w-3xl">
                        Distances and journey times are estimates. Actual travel times depend on your exact pickup point, destination,
                        traffic, road conditions, weather, and stops.
                    </p>
                </div>
            </section>

            {/* ============================== INTERCITY */}
            <section className="bg-[#1E2B26] text-white py-16 md:py-24" aria-labelledby="intercity">
                <div className={wrap}>
                    <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
                        <div>
                            <p className={`${kicker} text-brand-gold`}>Long distance</p>
                            <h2 id="intercity" className="font-serif text-3xl md:text-[2.6rem] font-bold leading-[1.1] mt-3">Intercity taxi services from Abha</h2>
                            <p className="mt-5 text-white/80 leading-relaxed">
                                A private car takes you door to door, at your own pace, with your luggage in one place. Every vehicle category
                                is available for one-way or return trips, subject to availability.
                            </p>
                            <p className="mt-4 text-white/80 leading-relaxed">
                                Drives over about five hours need planned breaks for rest and prayer. Tell us if you want an early departure,
                                or if you would rather split a very long journey and arrange your own overnight stop.
                            </p>
                            <a href="#book-intercity" className={`${btnGold} mt-8`}>Request an intercity quote</a>
                        </div>
                        <ul className="divide-y divide-white/10 border-y border-white/10">
                            {[
                                { to: 'Jeddah', href: '/routes/abha-to-jeddah', km: '610–650 km', t: '7–8.5 hrs', v: 'Sedan for small parties; SUV or van for families with luggage.' },
                                { to: 'Makkah', href: '/routes/abha-to-makkah', km: '600–620 km', t: '7–8 hrs', v: 'Popular for Umrah. Family vans suit groups travelling together.' },
                                { to: 'Taif', href: '/routes/abha-to-taif', km: '530–560 km', t: '6–7 hrs', v: 'A long mountain drive. Plan the stops before you set off.' },
                                { to: 'Riyadh', href: '/routes/abha-to-riyadh', km: '950–970 km', t: '10–12 hrs', v: 'A full day on the road. Many travellers compare it with flying.' },
                                { to: 'Najran', href: '/routes/abha-to-najran', km: '255–265 km', t: '3–3.5 hrs', v: 'Half-day transfer east via Khamis Mushait.' },
                                { to: 'Jizan', href: '/routes/abha-to-jazan', km: 'About 200 km', t: '2.5–3.5 hrs', v: 'Descends the escarpment to the Red Sea coast.' },
                            ].map(r => (
                                <li key={r.to}>
                                    <Link href={r.href} className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                        <span className="font-serif text-2xl font-bold group-hover:text-brand-gold">Abha to {r.to}</span>
                                        <span className="text-right text-sm tabular-nums text-white/80 self-center">{r.km} · {r.t}</span>
                                        <span className="col-span-2 text-sm text-white/65">{r.v}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== VEHICLES */}
            <section className="py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#2E4A3F]`}>Vehicles</p>
                        <h2 id="vehicles" className={`${h2} mt-3`}>Choose the right vehicle</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            The right choice depends on your route, passengers and luggage, and on which vehicles are available on your date.
                            A larger vehicle isn’t automatically better on mountain roads, so tell us the full plan and we’ll suggest one.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="rounded-2xl ring-1 ring-[#DDE3E0] overflow-hidden flex flex-col">
                                <div className="relative aspect-[4/3] bg-[#EEF2EF]">
                                    <Image src={v.img} alt={`${v.name} ${v.type.toLowerCase()} for private transfers in Abha`} fill sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5 flex flex-col flex-1">
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2E4A3F]">{v.type}</p>
                                    <h3 className="mt-1 font-serif text-lg font-bold">{v.name}</h3>
                                    <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">{v.fit}</p>
                                    <Link href={v.href} className={`${textLink} text-sm mt-2`}>Vehicle details <Arrow /></Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== HOW BOOKING WORKS + WHY */}
            <section className={`${mist} py-16 md:py-24`} aria-labelledby="how">
                <div className={`${wrap} grid lg:grid-cols-2 gap-14`}>
                    <div>
                        <p className={`${kicker} text-[#2E4A3F]`}>Booking</p>
                        <h2 id="how" className={`${h2} mt-3`}>How booking works</h2>
                        <ol className="mt-8 space-y-6">
                            {[
                                ['Share your travel details', 'Pickup, destination, date, time, passengers, luggage and vehicle preference. For mountain trips, add the exact attraction or visitor point.'],
                                ['Receive a route-specific quote', 'We check the route, vehicle suitability and availability before quoting.'],
                                ['Confirm your booking', 'Once you accept the quote and arrangements, the booking is confirmed. Driver and vehicle details are shared once they are assigned.'],
                            ].map(([t, d], i) => (
                                <li key={t} className="flex gap-5">
                                    <span className="flex-none font-serif text-4xl font-bold text-[#2E4A3F]/40 leading-none w-8">{i + 1}</span>
                                    <span><span className="font-semibold text-lg">{t}</span><span className="mt-1 block text-gray-700 leading-relaxed">{d}</span></span>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <p className={`${kicker} text-[#2E4A3F]`}>Why book with us</p>
                        <h2 className={`${h2} mt-3`}>Why choose Haram Taxi Service in Abha?</h2>
                        <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-5">
                            {[
                                ['Private transport only', 'Your vehicle is not shared with other passengers.'],
                                ['Airport and hotel pickups', 'From AHB, hotels, homes and attractions.'],
                                ['Quotes for your exact route', 'Based on your stops, waiting time and vehicle.'],
                                ['Sedans to minibuses', 'Several vehicle categories, subject to availability.'],
                                ['Excursions planned ahead', 'Drop-off points, waiting and returns agreed before the day.'],
                                ['Clear communication', 'Contact on WhatsApp before your journey. English-speaking drivers are available.'],
                                ['Card payments accepted', 'Payment arrangements are confirmed when you book.'],
                                ['Families and groups', 'Space for children, luggage and larger parties.'],
                            ].map(([t, d]) => (
                                <li key={t}>
                                    <h3 className="font-semibold">{t}</h3>
                                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== DESTINATIONS & SERVICES */}
            <section className="py-16 md:py-24" aria-labelledby="destinations">
                <div className={wrap}>
                    <p className={`${kicker} text-[#2E4A3F]`}>Explore</p>
                    <h2 id="destinations" className={`${h2} mt-3`}>Popular routes and destinations</h2>

                    <div className="mt-10 grid lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2">
                            <h3 className="font-serif text-xl font-bold">Abha area guides</h3>
                            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                                {AREA_PAGES.map((p, i) => (
                                    <li key={p.href}>
                                        <Link href={p.href}
                                            className={`flex items-center justify-between min-h-[64px] px-5 rounded-xl font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${i === 0 ? 'bg-[#2E4A3F] text-white hover:bg-[#1E2B26]' : 'bg-[#EEF2EF] hover:bg-[#E2E9E5]'}`}>
                                            {p.name} <Arrow />
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <h3 className="mt-10 font-serif text-xl font-bold">Nearby cities and regions</h3>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {NEIGHBOURS.map(n => (
                                    <li key={n.href}>
                                        <Link href={n.href} className="inline-flex flex-col justify-center min-h-[56px] px-4 rounded-lg border border-[#DDE3E0] hover:border-[#2E4A3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                            <span className="font-semibold text-sm">{n.name}</span>
                                            <span className="text-xs text-gray-500">{n.d}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-serif text-xl font-bold">Related transportation services</h3>
                            <ul className="mt-4 divide-y divide-[#E4E9E6] border-y border-[#E4E9E6]">
                                {SERVICES.map(s => (
                                    <li key={s.href}>
                                        <Link href={s.href} className="flex items-center justify-between min-h-[52px] font-medium hover:text-[#2E4A3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                            {s.name} <Arrow />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className={`${mist} py-16 md:py-24`} aria-labelledby="faq">
                <div className={`${wrap} grid lg:grid-cols-[0.7fr_1.3fr] gap-10`}>
                    <div>
                        <p className={`${kicker} text-[#2E4A3F]`}>FAQ</p>
                        <h2 id="faq" className={`${h2} mt-3`}>Abha taxi FAQ</h2>
                        <p className="mt-4 text-gray-700">
                            Can’t find your answer? Message us on{' '}
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                        </p>
                    </div>
                    <div className="divide-y divide-[#DDE3E0] border-y border-[#DDE3E0]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className="flex-none mt-1 text-xl leading-none text-[#2E4A3F] transition-transform group-open:rotate-45">+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="relative overflow-hidden bg-[#1E2B26] text-white" aria-labelledby="final">
                <Ridges className="absolute bottom-0 left-0 w-full h-1/2 opacity-60" />
                <div className={`${wrap} relative py-20 md:py-28 text-center`}>
                    <h2 id="final" className="font-serif text-3xl md:text-5xl font-bold leading-tight max-w-3xl mx-auto">
                        Explore Abha and the Asir Highlands with Private Transportation
                    </h2>
                    <p className="mt-6 text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
                        Whether you need an airport pickup, a family trip to Al-Soudah, transportation to Rijal Almaa, or a longer journey
                        from Abha, share your travel details and request a route-specific quote.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Book Your Abha Taxi on WhatsApp</a>
                        <a href="#book" className={btnGold}>Request a Private Transfer Quote</a>
                    </div>
                    <p className="mt-6 text-sm text-white/70">WhatsApp {PHONE_DISPLAY} · booking@haramtaxiservice.com</p>
                </div>
            </section>
        </div>
    );
}
