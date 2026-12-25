import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import LongHaulPlanner from './LongHaulPlanner';
import TimeEstimator from './TimeEstimator';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/taif-to-khobar';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Taif to Al Khobar.');

const TITLE = 'Taif to Al Khobar Taxi | Private Long-Distance Transfer';
const DESCRIPTION =
    'Book a private taxi from Taif to Al Khobar. Compare vehicle options, share your travel details and request a quote for your long-distance Saudi Arabia transfer.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const VEHICLES = [
    {
        name: 'Toyota Camry',
        kind: 'Sedan',
        pax: 4,
        bags: 3,
        img: '/toyota-camry-taxi-sedan.webp',
        text: 'Best for one to three travellers with moderate luggage. Four adults is possible, but for a drive this long most people prefer the extra room of a larger vehicle.',
    },
    {
        name: 'GMC Yukon XL',
        kind: 'Full-size SUV',
        pax: 7,
        bags: 6,
        img: '/gmc-yukon-xl-taxi.webp',
        text: 'A large SUV for families and small groups who want space to stretch out over a full day on the road.',
    },
    {
        name: 'Hyundai Staria',
        kind: 'MPV',
        pax: 7,
        bags: 7,
        img: '/hyundai-staria-family-taxi.webp',
        text: 'The most luggage space of the three, with sliding doors — a good fit for families moving with lots of bags.',
    },
];

const COMFORT = [
    {
        h: 'Rest and prayer breaks',
        p: 'Discuss your preferred rest and prayer breaks when arranging the booking so the journey can be planned around your requirements.',
    },
    {
        h: 'Meals and refreshments',
        p: 'Tell us whether you want a proper meal stop or would rather keep going with short breaks. Bring water and snacks for the stretches between towns.',
    },
    {
        h: 'Departure time',
        p: 'An early-morning start usually means arriving in the evening rather than late at night. Choose a time that suits the youngest and oldest passengers.',
    },
    {
        h: 'Luggage',
        p: 'Count every large case before choosing a vehicle. Bags that do not fit in the boot end up in the cabin — uncomfortable over eleven hours.',
    },
    {
        h: 'Passenger comfort',
        p: 'Children, elderly passengers or anyone prone to travel sickness may need more frequent stops. Mention it and the plan is adjusted.',
    },
    {
        h: 'Realistic timing',
        p: 'The driving time alone is around 11–12 hours. With breaks, a full day on the road is normal, so avoid booking anything tight at the other end.',
    },
];

const PICKUP_PLACES = ['Homes and addresses in Taif', 'Hotels and accommodation in Taif and Al Hada', 'Taif International Airport, if the pickup can be arranged'];
const DROP_PLACES = [
    { name: 'Al Khobar', note: 'City centre, hotels and residential addresses' },
    { name: 'Dhahran', note: 'Next to Al Khobar' },
    { name: 'Dammam', note: 'A short drive further north' },
    { name: 'Jubail', note: 'Further up the coast — a separately confirmed destination and fare' },
];

const STEPS = [
    ['Share your journey details', 'Pickup address, destination, travel date, passengers and luggage.'],
    ['Receive a vehicle-specific quote', 'We confirm the suitable vehicle and the fare.'],
    ['Confirm pickup arrangements', 'The pickup time, place and any requested stops are agreed before travel.'],
    ['Begin your private journey', 'Meet the assigned driver and travel to the confirmed destination.'],
];

const FAQS = [
    {
        q: 'How far is Taif from Al Khobar by road?',
        a: 'About 1,200 km (roughly 750 miles). The exact distance depends on your pickup address in Taif and drop-off address in the Eastern Province.',
    },
    {
        q: 'How long does a private taxi take from Taif to Al Khobar?',
        a: 'Around 11–12 hours of driving, before stops. With prayer, meal and rest breaks, most passengers should expect a full day on the road. Traffic, roadworks and weather can add more.',
    },
    {
        q: 'Is this a direct private transfer?',
        a: 'Yes. The vehicle is booked for you and your group only, from your pickup address in Taif to your destination, with no other passengers.',
    },
    {
        q: 'Which vehicles can I request for this journey?',
        a: 'A Toyota Camry, a GMC Yukon XL or a Hyundai Staria, or a similar vehicle. Availability is confirmed with your quote.',
    },
    {
        q: 'How many passengers can travel in a Camry, Yukon XL or Staria?',
        a: 'Up to 4 in the Toyota Camry, and up to 7 in either the GMC Yukon XL or the Hyundai Staria. For a journey this long, we recommend not filling every seat if you can avoid it.',
    },
    {
        q: 'How much luggage can each vehicle accommodate?',
        a: 'About 3 large bags in the Camry, 6 in the GMC Yukon XL and 7 in the Hyundai Staria. Tell us your exact bag count so we can confirm the right vehicle.',
    },
    {
        q: 'Can we stop for prayer and refreshments during the journey?',
        a: 'Yes. Tell us which breaks you want when you book — prayer times, a meal stop, or extra rest — so the journey is planned around them.',
    },
    {
        q: 'Are rest stops included in the journey?',
        a: 'Stops agreed when you book are planned into the trip. Whether longer stops or extra waiting change the fare is confirmed with your quote.',
    },
    {
        q: 'Is the quoted fare per vehicle or per passenger?',
        a: 'Per vehicle. The quote is for the whole car or MPV, not for each passenger.',
    },
    {
        q: 'Are fuel and road tolls included in the fare?',
        a: 'Please confirm what is included when you request your quote. The quote should state clearly what it covers before you accept it.',
    },
    {
        q: 'Can I book a pickup from Taif International Airport?',
        a: 'You can request it. Send your flight number and landing time, and we will confirm whether the airport pickup can be arranged for your date.',
    },
    {
        q: 'Can the driver drop me in Dhahran or Dammam instead?',
        a: 'Yes. Dhahran and Dammam are next to Al Khobar. Give us the exact address; the fare is quoted for your actual destination. Jubail is further and is quoted separately.',
    },
    {
        q: 'Can I request a pickup or drop-off at an Aramco residential compound?',
        a: 'Residential compounds control their own access. If your address is inside one, tell us when you book: access must be arranged and confirmed in advance, otherwise the pickup or drop-off happens at the gate.',
    },
    {
        q: 'Can I book a return journey from Al Khobar to Taif?',
        a: 'Yes. Ask for the return when you book, or request it later on the same WhatsApp chat. See the Al Khobar to Taif route for details.',
    },
    {
        q: 'How can I confirm my booking?',
        a: 'Send your details through the quote form, the booking form or WhatsApp. We reply with a quote, and the trip is confirmed once you accept it and the pickup is arranged.',
    },
    {
        q: 'Is pre-payment required?',
        a: 'Payment terms, including any deposit, are confirmed with your quote. Payment is by cash or card.',
    },
];

const RELATED = [
    { href: '/routes/riyadh-to-khobar', label: 'Riyadh to Al Khobar', note: 'The final stretch on its own' },
    { href: '/routes/dammam-airport-to-khobar', label: 'Dammam Airport to Al Khobar', note: 'Flying into the Eastern Province' },
    { href: '/routes/bahrain-to-khobar', label: 'Bahrain to Al Khobar', note: 'Across the King Fahd Causeway' },
    { href: '/routes/kuwait-to-khobar', label: 'Kuwait to Al Khobar', note: 'Cross-border transfer' },
    { href: '/routes/taif-airport-to-makkah', label: 'Taif Airport to Makkah', note: 'From Taif towards Makkah' },
    { href: '/services/chauffeur-service', label: 'Private chauffeur service', note: 'Car and driver by arrangement' },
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
        about: { '@id': `${URL}#service` },
    },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        '@id': `${URL}#service`,
        name: 'Taif to Al Khobar Private Taxi',
        serviceType: 'Private long-distance transfer',
        description: 'Private door-to-door transfer from Taif to Al Khobar, Dhahran and Dammam in the Eastern Province of Saudi Arabia. About 1,200 km.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Taif' }, { '@type': 'City', name: 'Al Khobar' }, { '@type': 'City', name: 'Dhahran' }, { '@type': 'City', name: 'Dammam' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const eyebrow = 'text-xs font-bold uppercase tracking-[0.22em] text-brand-navy/55';
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.7rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy';
const btnGoldLight = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

/* ----------------------------------------------------------------- page */

export default function TaifToKhobarPage() {
    return (
        <main className="bg-[#F7F7F5] text-brand-navy overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO (split) ============ */}
            <section className="bg-brand-navy text-white">
                <div className="grid lg:grid-cols-[1.15fr_1fr] min-h-[600px]">
                    <div className="px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-14 pt-24 pb-14 lg:py-28 flex flex-col justify-center">
                        <nav aria-label="Breadcrumb" className="text-sm text-white/55">
                            <ol className="flex flex-wrap gap-2">
                                <li><Link href="/" className="hover:text-white">Home</Link></li>
                                <li aria-hidden>/</li>
                                <li><Link href="/routes" className="hover:text-white">Routes</Link></li>
                                <li aria-hidden>/</li>
                                <li aria-current="page" className="text-white">Taif to Al Khobar</li>
                            </ol>
                        </nav>
                        <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">West to east · Hejaz to the Gulf</p>
                        <h1 className="mt-4 font-serif text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-[4.2rem] font-bold tracking-tight">
                            Taif to Al Khobar Private Taxi Service
                        </h1>
                        <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
                            Planning a long-distance journey from Taif to the Eastern Province? Arrange a private transfer to Al Khobar
                            with a vehicle suited to your passengers, luggage and travel plans.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-3">
                            <a href="#quote" className={btnGold}>Request a Quote</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Book on WhatsApp</a>
                        </div>
                    </div>
                    <div className="relative min-h-[300px] sm:min-h-[380px] lg:min-h-0">
                        <Image src="/taif-al-hada.webp" alt="A mountain road winding through the green highlands around Taif"
                            fill priority sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
                        <div aria-hidden className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-navy/60 via-transparent to-transparent" />
                    </div>
                </div>

                {/* Cross-country scale */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">
                        <div className="grid grid-cols-3 gap-4 text-center sm:text-left">
                            {[
                                ['Distance', '≈ 1,200 km', '≈ 750 miles'],
                                ['Driving time', '11–12 h', 'before stops'],
                                ['Service', 'Private', 'door to door'],
                            ].map(([k, v, s]) => (
                                <div key={k}>
                                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/45">{k}</p>
                                    <p className="mt-1 font-serif text-xl sm:text-3xl font-bold">{v}</p>
                                    <p className="text-xs sm:text-sm text-white/50">{s}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-10 relative" aria-hidden>
                            <div className="h-[3px] bg-white/15 rounded-full" />
                            <div className="absolute inset-y-0 left-0 w-full h-[3px] bg-gradient-to-r from-brand-gold via-brand-gold to-brand-gold/40 rounded-full" />
                            {[
                                { pos: '0%', name: 'Taif', sub: 'km 0', align: 'left-0 items-start' },
                                { pos: '65%', name: 'Riyadh', sub: 'about two-thirds of the way', align: '-translate-x-1/2 items-center' },
                                { pos: '100%', name: 'Al Khobar', sub: '≈ 1,200 km', align: '-translate-x-full items-end' },
                            ].map(s => (
                                <div key={s.name} className={`absolute top-[-7px] flex flex-col ${s.align}`} style={{ left: s.pos }}>
                                    <span className={`w-[17px] h-[17px] rounded-full border-[3px] ${s.name === 'Riyadh' ? 'bg-brand-navy border-white/70' : 'bg-brand-gold border-brand-gold'}`} />
                                    <span className="mt-3 font-semibold text-sm sm:text-base whitespace-nowrap">{s.name}</span>
                                    <span className="text-[11px] text-white/45 whitespace-nowrap hidden sm:block">{s.sub}</span>
                                </div>
                            ))}
                            <div className="h-16" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ QUOTE ============ */}
            <section id="quote" aria-label="Request a quote" className="scroll-mt-24">
                <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
                    <div className="bg-white rounded-lg border border-black/5 shadow-[0_30px_80px_-40px_rgba(26,26,26,0.45)] p-6 sm:p-10">
                        <LongHaulPlanner />
                    </div>
                </div>
            </section>

            {/* ============ UNDERSTANDING THE JOURNEY ============ */}
            <section aria-labelledby="journey-h" className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 lg:pb-28">
                <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className={eyebrow}>Understanding the journey</p>
                        <h2 id="journey-h" className={`${h2} mt-3`}>A full day across the Kingdom</h2>
                        <div className="mt-6 space-y-5 text-gray-700 leading-relaxed text-[17px]">
                            <p>
                                Taif sits in the mountains of the west; Al Khobar is on the Gulf coast in the east. Between them lies about
                                1,200 km of highway across the centre of Saudi Arabia, and the usual road route passes Riyadh roughly two-thirds
                                of the way. The driver confirms the exact route on the day.
                            </p>
                            <p>
                                <strong>Driving time</strong> is around 11–12 hours. <strong>Total travel time</strong> is longer: add every prayer,
                                meal and rest stop, plus any traffic — especially around Riyadh — or roadworks along the way.
                            </p>
                            <p>
                                Share your exact pickup address in Taif and drop-off address in the Eastern Province. Both change the distance,
                                the time and the quote.
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-serif text-xl font-bold mb-4">Estimate your day on the road</h3>
                        <TimeEstimator />
                    </div>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section aria-labelledby="veh-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div className="max-w-2xl">
                            <p className={eyebrow}>Vehicle options</p>
                            <h2 id="veh-h" className={`${h2} mt-3`}>Choose for comfort, not just seat count</h2>
                        </div>
                        <p className="text-gray-600 max-w-md text-[15px]">
                            Over eleven hours, legroom and boot space matter as much as seats. The right vehicle depends on your actual
                            passengers and bags; a listed model or similar is assigned.
                        </p>
                    </div>

                    <div className="mt-14 space-y-6">
                        {VEHICLES.map((v, i) => (
                            <article key={v.name} className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] border border-brand-navy/10 rounded-lg overflow-hidden bg-[#F7F7F5]">
                                <div className={`relative aspect-[16/10] md:aspect-auto md:min-h-[260px] ${i % 2 ? 'md:order-2' : ''}`}>
                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for the Taif to Al Khobar journey`} fill
                                        sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-6 sm:p-9 flex flex-col justify-center">
                                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">{v.kind}</p>
                                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-bold">{v.name}</h3>
                                    <dl className="mt-5 flex gap-10">
                                        <div>
                                            <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Passengers</dt>
                                            <dd className="font-serif text-4xl font-bold">{v.pax}</dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Large bags</dt>
                                            <dd className="font-serif text-4xl font-bold">{v.bags}</dd>
                                        </div>
                                    </dl>
                                    <p className="mt-5 text-gray-600 leading-relaxed max-w-lg">{v.text}</p>
                                    <a href={wa(`Hello Haram Taxi Service, I would like a quote for a ${v.name} from Taif to Al Khobar.`)} target="_blank" rel="noopener noreferrer"
                                        className={`${btnGoldLight} mt-6 self-start`}>
                                        Request Quote
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ COMFORT ============ */}
            <section aria-labelledby="comfort-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[0.8fr_1.6fr] gap-12 lg:gap-20">
                    <div className="lg:sticky lg:top-28 self-start">
                        <p className={eyebrow}>Plan your journey comfortably</p>
                        <h2 id="comfort-h" className={`${h2} mt-3`}>Eleven hours goes better with a plan</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            Nothing here is fixed in advance — tell us how you like to travel and the trip is arranged around it.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
                        {COMFORT.map((c, i) => (
                            <article key={c.h} className="border-t-2 border-brand-navy pt-5">
                                <p className="text-sm font-bold text-brand-navy/35">{String(i + 1).padStart(2, '0')}</p>
                                <h3 className="mt-2 font-serif text-xl font-bold">{c.h}</h3>
                                <p className="mt-2.5 text-gray-600 leading-relaxed text-[15px]">{c.p}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============ PICKUP / DROP-OFF ============ */}
            <section aria-labelledby="places-h" className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Pickup and drop-off</p>
                    <h2 id="places-h" className={`${h2} mt-3 max-w-3xl`}>From your door in Taif to your address in the Eastern Province</h2>
                    <div className="mt-14 grid md:grid-cols-[1fr_auto_1.2fr] gap-10 md:gap-12 items-start">
                        <div>
                            <h3 className="font-serif text-2xl font-bold">Taif</h3>
                            <ul className="mt-5 space-y-3 text-white/75">
                                {PICKUP_PLACES.map(p => <li key={p} className="border-l-2 border-brand-gold/60 pl-4">{p}</li>)}
                            </ul>
                        </div>
                        <div aria-hidden className="hidden md:flex flex-col items-center pt-2 text-brand-gold">
                            <span className="text-3xl">→</span>
                            <span className="mt-2 text-xs uppercase tracking-[0.18em] text-white/40 [writing-mode:vertical-rl]">≈ 1,200 km</span>
                        </div>
                        <div>
                            <h3 className="font-serif text-2xl font-bold">Eastern Province</h3>
                            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                                {DROP_PLACES.map(d => (
                                    <li key={d.name} className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                                        <span className="font-semibold">{d.name}</span>
                                        <span className="text-white/55 text-sm sm:text-right">{d.note}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <p className="mt-12 max-w-3xl text-white/60 text-[15px] leading-relaxed border-t border-white/10 pt-6">
                        Every pickup and destination is subject to booking confirmation, and each destination is quoted separately. If your
                        address is inside a gated or residential compound, access must be arranged and confirmed in advance; otherwise the
                        pickup or drop-off takes place at the gate.
                    </p>
                </div>
            </section>

            {/* ============ FARE ============ */}
            <section aria-labelledby="fare-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                    <div>
                        <p className={eyebrow}>Pricing</p>
                        <h2 id="fare-h" className={`${h2} mt-3`}>Taif to Al Khobar Taxi Fare</h2>
                        <p className="mt-5 text-gray-700 leading-relaxed text-lg">
                            This is a long-distance private journey, so it is priced per trip rather than from a fixed table. Your quote
                            depends on:
                        </p>
                        <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[16px]">
                            {['The vehicle you choose', 'Number of passengers', 'Luggage quantity', 'Exact pickup location', 'Exact drop-off location', 'Your travel date', 'Any additional requirements'].map(x => (
                                <li key={x} className="flex gap-3"><span aria-hidden className="text-brand-navy/40">—</span>{x}</li>
                            ))}
                        </ul>
                        <p className="mt-6 text-gray-700">You receive and confirm the fare before anything is booked. Payment by cash or card.</p>
                    </div>
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg border border-brand-navy/10 divide-y divide-brand-navy/10">
                            {VEHICLES.map(v => (
                                <div key={v.name} className="flex items-center justify-between gap-4 px-6 py-5">
                                    <div>
                                        <p className="font-semibold">{v.name}</p>
                                        <p className="text-sm text-gray-500">{v.pax} passengers · {v.bags} large bags</p>
                                    </div>
                                    <span className="text-sm font-bold uppercase tracking-[0.12em] text-brand-navy/60">Quote</span>
                                </div>
                            ))}
                        </div>
                        <div className="bg-brand-gold-pale/60 border-l-4 border-brand-gold rounded-r-lg p-6">
                            <p className="font-semibold">Worth confirming with your quote</p>
                            <ul className="mt-3 space-y-1.5 text-[15px] text-gray-700 list-disc pl-5">
                                <li>That the price is for the whole vehicle</li>
                                <li>Whether fuel and any road tolls are included</li>
                                <li>Whether your requested stops are included</li>
                                <li>Whether extra waiting time is charged</li>
                                <li>Cancellation and rescheduling terms</li>
                            </ul>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <a href="#quote" className={btnGoldLight}>Request a Quote</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Ask on WhatsApp</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============ HOW BOOKING WORKS ============ */}
            <section aria-labelledby="steps-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <p className={eyebrow}>How the booking works</p>
                    <h2 id="steps-h" className={`${h2} mt-3`}>Four steps, confirmed before you travel</h2>
                    <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
                        {STEPS.map(([t, d], i) => (
                            <li key={t}>
                                <p className="font-serif text-5xl font-bold text-brand-gold leading-none">{i + 1}</p>
                                <h3 className="mt-4 font-semibold text-lg">{t}</h3>
                                <p className="mt-1.5 text-gray-600 text-[15px]">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <p className={`${eyebrow} text-center`}>Questions</p>
                <h2 id="faq-h" className={`${h2} mt-3 text-center`}>Taif to Al Khobar FAQs</h2>
                <div className="mt-12 divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                    {FAQS.map(f => (
                        <details key={f.q} className="group">
                            <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold [&::-webkit-details-marker]:hidden">
                                <h3 className="font-semibold text-lg">{f.q}</h3>
                                <span aria-hidden className="mt-1 shrink-0 w-6 h-6 rounded-full border border-brand-navy/30 flex items-center justify-center text-sm motion-safe:transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="pb-6 pr-10 text-gray-600 leading-relaxed">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ============ RETURN + RELATED ============ */}
            <section aria-labelledby="rel-h" className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 lg:pb-24">
                <Link href="/routes/khobar-to-taif"
                    className="group block bg-brand-navy text-white rounded-lg p-8 sm:p-10 hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Return journey</p>
                    <p className="mt-3 flex items-center justify-between gap-6">
                        <span className="font-serif text-3xl sm:text-4xl font-bold">Al Khobar to Taif</span>
                        <span aria-hidden className="text-3xl text-brand-gold motion-safe:transition-transform group-hover:translate-x-1">→</span>
                    </p>
                    <p className="mt-2 text-white/60">The same journey in reverse, east to west.</p>
                </Link>
                <h2 id="rel-h" className="mt-14 font-serif text-2xl sm:text-3xl font-bold">Related routes</h2>
                <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-navy/10 border border-brand-navy/10 rounded-lg overflow-hidden">
                    {RELATED.map(r => (
                        <li key={r.href} className="bg-[#F7F7F5]">
                            <Link href={r.href} className="group flex items-center justify-between gap-4 h-full p-6 hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                <span>
                                    <span className="block font-semibold">{r.label}</span>
                                    <span className="block mt-0.5 text-sm text-gray-500">{r.note}</span>
                                </span>
                                <span aria-hidden className="text-brand-navy/40 group-hover:text-brand-navy">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ FINAL CTA ============ */}
            <section className="bg-brand-gold">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 text-center">
                    <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">Planning Your Journey from Taif to Al Khobar?</h2>
                    <p className="mt-5 text-brand-navy/80 text-lg max-w-2xl mx-auto">
                        Share your travel date, passenger count, luggage and exact destination to request a private vehicle quote for your
                        journey.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
                        <a href="#quote" className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-navy text-white font-bold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 focus-visible:ring-offset-brand-gold">
                            Request a Quote
                        </a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp Us · {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
