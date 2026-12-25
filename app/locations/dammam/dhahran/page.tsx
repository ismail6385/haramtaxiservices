import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import DhahranBooking from './DhahranBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/locations/dammam/dhahran';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

const TITLE = 'Dhahran Taxi | Aramco, ITHRA & Corporate Transfers';
const DESCRIPTION =
    'Book private Dhahran taxi transfers for Aramco-area visits, ITHRA, KFUPM, corporate travel and Dammam Airport pickups. Request a quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const JOURNEYS = [
    ['Airport transfers', 'To and from King Fahd International Airport (DMM).'],
    ['Corporate and business visits', 'Offices, meetings and site visits across the area.'],
    ['Aramco-area pickup and drop-off', 'At authorized points or approved external meeting points.'],
    ['ITHRA visits', 'Exhibitions, the museum, cinema, theatre and events.'],
    ['KFUPM journeys', 'Visitors, students, faculty and families.'],
    ['Hotels and residences', 'Across Dhahran, Al Khobar and Dammam.'],
    ['Dammam and Al Khobar', 'Short connections across the metro area.'],
    ['Groups and executives', 'SUVs and vans for teams and delegations.'],
];

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 4, img: '/toyota-camry-taxi-sedan.webp', use: 'Standard private transfers for one to three people with light luggage.' },
    { name: 'GMC Yukon', kind: 'Full-size SUV', pax: 7, img: '/gmc-yukon-xl-taxi.webp', use: 'Executive journeys and families who want more space.' },
    { name: 'Hyundai Staria', kind: 'MPV', pax: 7, img: '/hyundai-staria-family-taxi.webp', use: 'Families and small groups, with generous luggage room.' },
    { name: 'Toyota Hiace', kind: 'Van', pax: 11, img: '/toyota-hiace-commuter-van.webp', use: 'Larger business groups and delegations travelling together.' },
];

const CONNECTIONS = [
    { to: 'Al Khobar', note: 'Next door — hotels, offices, the Corniche.', href: '/locations/dammam/khobar' },
    { to: 'Dammam', note: 'City centre, hotels and the railway station.', href: '/locations/dammam' },
    { to: 'King Fahd International Airport (DMM)', note: 'About 50 km — roughly 45–60 minutes, depending on traffic and the exact address.', href: '/locations/dammam/kfac-airport' },
    { to: 'Jubail', note: 'Further up the coast; quoted for your exact address.', href: '/locations/jubail' },
    { to: 'Bahrain', note: 'Via the King Fahd Causeway — subject to documents, vehicle eligibility and border requirements.', href: '/routes/dhahran-to-bahrain' },
];

const CHECKLIST = [
    'Exact pickup location',
    'Exact destination',
    'Date and pickup time',
    'Number of passengers',
    'Luggage quantity',
    'Vehicle preference',
    'Any restricted-gate or visitor authorization needs',
    'Whether you need waiting time or multiple stops',
];

const FAQS = [
    {
        q: 'Can I book a taxi to Saudi Aramco Headquarters in Dhahran?',
        a: 'Yes, you can book a private transfer to the Aramco area. Tell us your exact destination and whether you have visitor authorization; drop-off is at an authorized point or the approved external meeting point your host gives you.',
    },
    {
        q: 'Can a private taxi enter the Aramco residential compound?',
        a: 'Not automatically. Entry to the residential camp and other restricted facilities depends on Aramco’s own access rules, usually through a resident or host. A pre-booked taxi has no special permission. Confirm the arrangement with your host before booking.',
    },
    {
        q: 'What if my driver cannot enter the Aramco gate?',
        a: 'Pickup or drop-off then takes place at the authorized entrance or an agreed external meeting point. Confirming this meeting point before the journey avoids delays at the gate.',
    },
    {
        q: 'Can I book a Dammam Airport transfer to Dhahran?',
        a: 'Yes. King Fahd International Airport (DMM) is about 50 km from Dhahran — roughly 45–60 minutes depending on traffic and the exact address. Send your flight number and landing time with your request.',
    },
    {
        q: 'Do you provide private transfers to ITHRA?',
        a: 'Yes — from hotels, homes or the airport to ITHRA (King Abdulaziz Center for World Culture), and back again. We are not affiliated with ITHRA; check its own website for opening times and tickets.',
    },
    {
        q: 'Can I arrange an ITHRA return pickup after an evening event?',
        a: 'Yes. Request the return pickup when you book and tell us the expected finish time. The time is confirmed with you in advance.',
    },
    {
        q: 'Do you offer corporate and executive transportation?',
        a: 'Yes. You can request transport for meetings, visitors, contractors and multi-stop schedules. For recurring or multi-stop needs, ask for a tailored quote; billing arrangements are discussed case by case.',
    },
    {
        q: 'Can I book transportation to KFUPM?',
        a: 'Yes. We drive visitors, students, faculty and families to and from KFUPM. Campus vehicle access is controlled by the university, so confirm with your host where you can be picked up or dropped off.',
    },
    {
        q: 'Are SUVs and vans available for business groups?',
        a: 'You can request a GMC Yukon or Hyundai Staria (up to 7 passengers) or a Toyota Hiace (up to 11), subject to availability for your date.',
    },
    {
        q: 'Can I book a Dhahran-to-Bahrain transfer?',
        a: 'You can request one. Cross-border travel depends on every passenger’s documents, the vehicle’s eligibility to cross, border requirements and driver arrangements, all confirmed before booking.',
    },
    {
        q: 'Are waiting time, causeway tolls and border charges included?',
        a: 'Only if your quote says so. Ask for waiting time, causeway tolls and any border charges to be listed in the quote before you accept it.',
    },
    {
        q: 'How can I receive a Dhahran taxi quote?',
        a: `Use the booking panel on this page or WhatsApp us at ${PHONE_DISPLAY} with your pickup, destination, date, passengers and bags.`,
    },
];

const LINKS = [
    { href: '/locations/dammam', label: 'Dammam taxi' },
    { href: '/locations/dammam/khobar', label: 'Al Khobar taxi' },
    { href: '/locations/jubail', label: 'Jubail taxi' },
    { href: '/services/dammam-airport-transfer', label: 'Dammam Airport transfer' },
    { href: '/routes/dhahran-to-bahrain', label: 'Dhahran to Bahrain' },
    { href: '/services/business-travel', label: 'Business travel' },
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
        name: 'Dhahran Private Taxi and Corporate Transfers',
        serviceType: 'Private taxi and corporate transfers',
        description: 'Pre-booked private transfers in Dhahran: airport journeys, Aramco-area and corporate visits, ITHRA and KFUPM trips, and connections to Al Khobar and Dammam.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Dhahran' }, { '@type': 'City', name: 'Al Khobar' }, { '@type': 'City', name: 'Dammam' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const eyebrow = 'text-xs font-bold uppercase tracking-[0.22em] text-brand-navy/55';
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy';
const btnNavy = 'inline-flex items-center justify-center min-h-[48px] px-6 rounded-md bg-brand-navy text-white font-bold hover:bg-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';
const btnLine = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md border border-white/40 text-white font-semibold hover:bg-white hover:text-brand-navy transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold';

/* ----------------------------------------------------------------- page */

export default function DhahranPage() {
    return (
        <main className="bg-[#F4F5F6] text-brand-navy overflow-x-hidden">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO + BOOKING ============ */}
            <section className="relative bg-[#111315] text-white">
                <div aria-hidden className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-16 lg:pt-28 lg:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-start">
                    <div>
                        <nav aria-label="Breadcrumb" className="text-sm text-white/50">
                            <ol className="flex flex-wrap gap-2">
                                <li><Link href="/" className="hover:text-white">Home</Link></li>
                                <li aria-hidden>/</li>
                                <li><Link href="/locations" className="hover:text-white">Locations</Link></li>
                                <li aria-hidden>/</li>
                                <li><Link href="/locations/dammam" className="hover:text-white">Dammam</Link></li>
                                <li aria-hidden>/</li>
                                <li aria-current="page" className="text-white">Dhahran</li>
                            </ol>
                        </nav>
                        <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-brand-gold">Eastern Province · Corporate travel</p>
                        <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.04] sm:text-6xl lg:text-[3.9rem] font-bold tracking-tight">
                            Dhahran Taxi — Aramco, ITHRA &amp; Corporate Transfers
                        </h1>
                        <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-xl">
                            Book a private ride for Dammam Airport transfers, Saudi Aramco-area visits, ITHRA trips, KFUPM journeys and
                            corporate travel across Dhahran and the Eastern Province.
                        </p>
                        <div className="mt-9 flex flex-col sm:flex-row gap-3">
                            <a href="#booking" className={btnGold}>Book Dhahran Taxi</a>
                            <a href="#booking-corporate" className={btnLine}>Get a Corporate Quote</a>
                        </div>
                        <ul className="mt-12 grid sm:grid-cols-3 gap-6 border-t border-white/10 pt-8 text-sm">
                            {[
                                ['Pre-arranged', 'Private vehicle booked for you'],
                                ['Coordinated', 'Meeting points agreed in advance'],
                                ['Sized to fit', 'Sedan, SUV, MPV or van'],
                            ].map(([k, v]) => (
                                <li key={k}>
                                    <p className="font-semibold text-white">{k}</p>
                                    <p className="mt-1 text-white/55">{v}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div id="booking" className="scroll-mt-24 bg-white text-brand-navy rounded-lg shadow-2xl p-6 sm:p-8">
                        <DhahranBooking />
                    </div>
                </div>
            </section>

            {/* ============ JOURNEYS ============ */}
            <section aria-labelledby="journeys-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="grid lg:grid-cols-[0.8fr_1.6fr] gap-12 lg:gap-20">
                    <div>
                        <p className={eyebrow}>Transportation around Dhahran</p>
                        <h2 id="journeys-h" className={`${h2} mt-3`}>Every kind of journey, arranged in advance</h2>
                        <p className="mt-5 text-gray-600 leading-relaxed">
                            Dhahran, Al Khobar and Dammam run into each other, so most trips cross between them. Tell us where you are going and
                            we plan the pickup around it.
                        </p>
                    </div>
                    <dl className="grid sm:grid-cols-2 border-t border-l border-brand-navy/10">
                        {JOURNEYS.map(([k, v], i) => (
                            <div key={k} className="border-r border-b border-brand-navy/10 p-6 bg-white">
                                <dt className="flex items-baseline gap-3">
                                    <span className="text-xs font-bold text-brand-navy/35 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="font-semibold text-lg">{k}</span>
                                </dt>
                                <dd className="mt-1.5 pl-8 text-gray-600 text-[15px]">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ ARAMCO ============ */}
            <section aria-labelledby="aramco-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    <div>
                        <p className={eyebrow}>Saudi Aramco area</p>
                        <h2 id="aramco-h" className={`${h2} mt-3`}>Private Transfers for Saudi Aramco Visits</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed">
                            <p>
                                Visitors, contractors, employees and business guests often arrive at DMM or a Khobar hotel and need to reach the
                                Aramco area at a set time. A pre-arranged car removes the uncertainty: the pickup, the route and the meeting point
                                are agreed before the day.
                            </p>
                            <p>
                                Share your host’s instructions with us when you book — the gate or building you have been told to use, and your
                                expected arrival time — and the transfer is planned around them.
                            </p>
                        </div>
                        <a href="#booking-aramco" className={`${btnNavy} mt-8`}>Request Aramco-Area Transfer</a>
                        <p className="mt-4 text-sm text-gray-500">Haram Taxi Service is an independent transport provider and is not affiliated with Saudi Aramco.</p>
                    </div>

                    <aside aria-labelledby="access-h" className="rounded-lg border-2 border-brand-navy overflow-hidden">
                        <div className="bg-brand-navy text-white px-6 sm:px-8 py-5">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">Access notice</p>
                            <h3 id="access-h" className="mt-1 font-serif text-2xl font-bold">Restricted areas need your own authorization</h3>
                        </div>
                        <ol className="divide-y divide-brand-navy/10">
                            {[
                                'Saudi Aramco restricted facilities and residential compounds may require valid ID, visitor authorization or host approval.',
                                'A pre-booked taxi does not automatically receive permission to enter restricted areas.',
                                'Confirm your approved meeting point with your Aramco host before the journey.',
                                'If the driver cannot enter, pickup or drop-off takes place at the authorized entrance or an agreed external meeting point.',
                            ].map((t, i) => (
                                <li key={i} className="px-6 sm:px-8 py-4 grid grid-cols-[1.75rem_1fr] gap-3 text-[15px] text-gray-700">
                                    <span className="font-serif font-bold text-brand-navy">{i + 1}</span>
                                    <span>{t}</span>
                                </li>
                            ))}
                        </ol>
                    </aside>
                </div>
            </section>

            {/* ============ ITHRA ============ */}
            <section aria-labelledby="ithra-h" className="relative overflow-hidden bg-[#1C1A17] text-white">
                {/* Abstract stacked-forms motif, not a depiction of the building */}
                <svg aria-hidden viewBox="0 0 400 400" className="absolute -right-24 -bottom-24 w-[520px] h-[520px] opacity-[0.12]">
                    <g fill="none" stroke="#FFCC00" strokeWidth="2">
                        <ellipse cx="200" cy="330" rx="150" ry="40" />
                        <ellipse cx="200" cy="250" rx="120" ry="34" />
                        <ellipse cx="200" cy="175" rx="95" ry="28" />
                        <ellipse cx="200" cy="105" rx="70" ry="22" />
                        <ellipse cx="200" cy="45" rx="45" ry="15" />
                    </g>
                </svg>
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Culture</p>
                        <h2 id="ithra-h" className={`${h2} mt-3`}>ITHRA — King Abdulaziz Center for World Culture</h2>
                        <p className="mt-6 text-white/70 leading-relaxed text-lg">
                            Request a private car for exhibitions, the museum, the cinema, theatre performances and events at ITHRA in Dhahran —
                            and a pickup for when it is over.
                        </p>
                        <p className="mt-4 text-sm text-white/45">
                            We are not affiliated with ITHRA. For opening hours, tickets and event times, check ITHRA’s official channels.
                        </p>
                    </div>
                    <div>
                        <ul className="divide-y divide-white/10 border-y border-white/10">
                            {[
                                ['Hotel to ITHRA', 'From Dhahran, Al Khobar or Dammam.'],
                                ['Airport to ITHRA', 'Straight from DMM, with luggage.'],
                                ['ITHRA to hotel', 'A return trip at the time you choose.'],
                                ['Event pickup', 'Pre-arranged for when an evening show ends.'],
                            ].map(([k, v]) => (
                                <li key={k} className="py-5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-6">
                                    <h3 className="font-semibold text-lg">{k}</h3>
                                    <p className="text-white/55 sm:text-right">{v}</p>
                                </li>
                            ))}
                        </ul>
                        <a href="#booking-ithra" className={`${btnGold} mt-8`}>Arrange ITHRA Pickup</a>
                    </div>
                </div>
            </section>

            {/* ============ CORPORATE + KFUPM ============ */}
            <section aria-label="Corporate and university transfers" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-20">
                <div>
                    <p className={eyebrow}>Corporate & executive</p>
                    <h2 className={`${h2} mt-3`}>Transport that fits a business schedule</h2>
                    <p className="mt-5 text-gray-600 leading-relaxed">
                        For visitors arriving for meetings, contractors moving between sites, or a small team on a packed day. Share the
                        schedule and we quote the whole thing.
                    </p>
                    <ul className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px]">
                        {['Business meetings', 'Corporate visitors', 'Contractors', 'Airport to office', 'Hotel to meeting', 'Multi-stop schedules', 'Small business groups'].map(x => (
                            <li key={x} className="flex gap-3 border-b border-brand-navy/10 pb-3"><span aria-hidden className="text-brand-navy/40">—</span>{x}</li>
                        ))}
                    </ul>
                    <p className="mt-6 text-sm text-gray-600">
                        Recurring or multi-stop requirements get a tailored quote. Ask about billing arrangements when you request it.
                    </p>
                    <a href="#booking-corporate" className={`${btnNavy} mt-7`}>Request Corporate Transportation</a>
                </div>
                <div className="bg-white rounded-lg border border-brand-navy/10 p-7 sm:p-9 self-start">
                    <p className={eyebrow}>University</p>
                    <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold">KFUPM and Dhahran destinations</h2>
                    <p className="mt-4 text-gray-600 leading-relaxed">
                        Private transfers for visitors, students, faculty and families travelling to or from King Fahd University of Petroleum
                        and Minerals — from the airport, a hotel or home.
                    </p>
                    <p className="mt-4 text-sm text-gray-600">
                        Campus vehicle access is set by the university. Confirm with your host or department where pickups and drop-offs
                        are allowed. We are not affiliated with KFUPM.
                    </p>
                    <a href="#booking-kfupm" className="mt-6 inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 hover:text-brand-navy/70">Book a KFUPM transfer →</a>
                </div>
            </section>

            {/* ============ VEHICLES ============ */}
            <section aria-labelledby="veh-h" className="bg-white border-y border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                        <div>
                            <p className={eyebrow}>Vehicle options</p>
                            <h2 id="veh-h" className={`${h2} mt-3`}>Four vehicles, one for every brief</h2>
                        </div>
                        <p className="text-gray-600 max-w-md text-[15px]">Subject to availability. A listed model or similar is assigned. Fares are quoted per journey.</p>
                    </div>
                    <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-brand-navy/10 border border-brand-navy/10 rounded-lg overflow-hidden">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="bg-white flex flex-col">
                                <div className="relative aspect-[4/3] bg-[#F4F5F6]">
                                    <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for Dhahran transfers`} fill
                                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-baseline justify-between gap-3">
                                        <h3 className="font-serif text-xl font-bold">{v.name}</h3>
                                        <span className="text-sm font-bold tabular-nums">{v.pax} pax</span>
                                    </div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500 mt-0.5">{v.kind}</p>
                                    <p className="mt-3 text-sm text-gray-600 leading-relaxed flex-1">{v.use}</p>
                                    <a href={wa(`Hello Haram Taxi Service, I would like a quote for a ${v.name} in Dhahran.`)} target="_blank" rel="noopener noreferrer"
                                        className="mt-5 text-sm font-bold underline underline-offset-4 hover:text-[#1a9a49]">Request a quote</a>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============ CONNECTIONS (map) ============ */}
            <section aria-labelledby="conn-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <p className={eyebrow}>Travel connections</p>
                <h2 id="conn-h" className={`${h2} mt-3 max-w-2xl`}>From Dhahran across the Eastern Province</h2>
                <div className="mt-12 grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
                    <figure>
                        <svg viewBox="0 0 420 380" className="w-full h-auto" role="img" aria-labelledby="ep-map-t ep-map-d">
                            <title id="ep-map-t">Simplified map of Dhahran and nearby destinations</title>
                            <desc id="ep-map-d">Jubail to the north, the airport north-west of Dammam, Dammam and Al Khobar beside Dhahran on the coast, and Bahrain across the causeway to the east. Not to scale.</desc>
                            <path d="M300 0 C 280 80, 300 140, 270 210 S 250 330, 290 380 L 420 380 L 420 0 Z" fill="#E3EAF0" />
                            <text x="356" y="40" fontSize="12" fill="#6B7A88" fontStyle="italic">Arabian Gulf</text>
                            <path d="M360 250 l28 10 l-6 50 l-22 -8 Z" fill="#CBD5DD" />
                            <line x1="262" y1="262" x2="360" y2="270" stroke="#1A1A1A" strokeWidth="2" strokeDasharray="5 5" />
                            {[
                                { x: 232, y: 262, label: 'Dhahran', main: true },
                                { x: 262, y: 252, label: 'Al Khobar' },
                                { x: 250, y: 210, label: 'Dammam' },
                                { x: 150, y: 150, label: 'DMM Airport' },
                                { x: 205, y: 40, label: 'Jubail' },
                                { x: 375, y: 285, label: 'Bahrain' },
                            ].map(p => (
                                <g key={p.label}>
                                    <circle cx={p.x} cy={p.y} r={p.main ? 9 : 5} fill={p.main ? '#FFCC00' : '#1A1A1A'} stroke="#1A1A1A" strokeWidth={p.main ? 3 : 0} />
                                    <text x={p.label === 'Al Khobar' ? p.x + 10 : p.label === 'Bahrain' ? p.x - 20 : p.x + 12} y={p.label === 'Bahrain' ? p.y + 30 : p.label === 'Dhahran' ? p.y + 26 : p.y + 4}
                                        fontSize={p.main ? 16 : 13} fontWeight={p.main ? 700 : 600} fill="#1A1A1A" textAnchor={p.label === 'Dhahran' ? 'middle' : 'start'}>{p.label}</text>
                                </g>
                            ))}
                        </svg>
                        <figcaption className="mt-2 text-xs text-gray-500">Simplified, not to scale.</figcaption>
                    </figure>
                    <ul className="divide-y divide-brand-navy/10 border-y border-brand-navy/10">
                        {CONNECTIONS.map(c => (
                            <li key={c.to}>
                                <Link href={c.href} className="group grid grid-cols-[1fr_auto] gap-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                    <span>
                                        <span className="block font-semibold text-lg group-hover:underline underline-offset-4">Dhahran to {c.to}</span>
                                        <span className="block mt-1 text-gray-600 text-[15px]">{c.note}</span>
                                    </span>
                                    <span aria-hidden className="self-center text-brand-navy/40 group-hover:text-brand-navy">→</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className="mt-8 text-sm text-gray-600 max-w-3xl">
                    For Bahrain, every passenger needs valid travel documents, and the vehicle and driver must be eligible to cross. Causeway
                    tolls, insurance and border fees are included only if your quote says so.
                </p>
            </section>

            {/* ============ BOOKING GUIDANCE ============ */}
            <section aria-labelledby="guide-h" className="bg-brand-navy text-white">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Before you book</p>
                        <h2 id="guide-h" className={`${h2} mt-3`}>What to send us</h2>
                        <p className="mt-5 text-white/65 leading-relaxed">
                            Confirming the exact meeting point in advance prevents delays — especially at restricted entrances, where an
                            unplanned stop can mean waiting at the gate.
                        </p>
                        <a href="#booking" className={`${btnGold} mt-8`}>Book Dhahran Taxi</a>
                    </div>
                    <ol className="grid sm:grid-cols-2 gap-x-10">
                        {CHECKLIST.map((x, i) => (
                            <li key={x} className="flex gap-4 py-4 border-b border-white/10">
                                <span className="font-serif text-brand-gold font-bold w-5 tabular-nums">{i + 1}</span>
                                <span className="text-white/85">{x}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ============ PRICING NOTE ============ */}
            <section aria-labelledby="price-h" className="max-w-4xl mx-auto px-5 sm:px-8 pt-20 lg:pt-24 text-center">
                <p className={eyebrow}>Pricing</p>
                <h2 id="price-h" className="mt-3 font-serif text-3xl sm:text-4xl font-bold">Quoted for your journey</h2>
                <p className="mt-5 text-gray-600 leading-relaxed">
                    Dhahran fares depend on the pickup point, destination, vehicle, passenger count, waiting time and any access
                    requirements, so every trip is quoted individually and confirmed before you book. Payment by cash or card.
                </p>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                <h2 id="faq-h" className={`${h2} text-center`}>Dhahran taxi FAQs</h2>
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

            {/* ============ LINKS + FINAL CTA ============ */}
            <section className="bg-white border-t border-brand-navy/10">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
                    <h2 className="font-serif text-2xl font-bold">Around the Eastern Province</h2>
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {LINKS.map(l => (
                            <li key={l.href}>
                                <Link href={l.href} className="px-4 min-h-[44px] inline-flex items-center rounded-full border border-brand-navy/20 text-sm font-semibold hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="bg-[#111315] text-white">
                    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
                        <div>
                            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Travelling in Dhahran soon?</h2>
                            <p className="mt-4 text-white/65 text-lg">Send your pickup, destination and time — including any gate instructions — and we reply with a quote.</p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <a href="#booking" className={btnGold}>Book Dhahran Taxi</a>
                            <a href={wa('Hello Haram Taxi Service, I would like a quote for a transfer in Dhahran.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                WhatsApp {PHONE_DISPLAY}
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
