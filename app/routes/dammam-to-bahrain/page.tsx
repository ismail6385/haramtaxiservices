import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import CausewayBooking from '@/components/CausewayBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/dammam-to-bahrain';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a Dammam to Bahrain taxi via the King Fahd Causeway.');

const TITLE = 'Dammam to Bahrain Taxi via King Fahd Causeway | Private Transfer';
const DESCRIPTION =
    'Private taxi from Dammam, Khobar, Dhahran or DMM Airport to Manama and all of Bahrain via the King Fahd Causeway. Border times, documents and a WhatsApp quote.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data
   Distances: Rome2rio road estimates (Dec 2026). Toll: King Fahd Causeway
   Authority increase of 18 Feb 2026. Keep in step with lib/routesData.ts. */

const JOURNEY = [
    { place: 'Pickup in Dammam', time: '0 min', note: 'Hotel, home, office, DMM Airport or the railway station.' },
    { place: 'Drive to the causeway', time: '30–45 min', note: 'South past Al Khobar to the toll plaza at Al Aziziyah.' },
    { place: 'Saudi exit checks', time: 'Varies', note: 'Toll, Saudi passport control and customs on the island in the middle.' },
    { place: 'Bahrain entry checks', time: 'Varies', note: 'Bahrain passport control and customs, then onto Bahrain’s roads.' },
    { place: 'Drop-off in Bahrain', time: '15–30 min', note: 'From the causeway to Manama, Seef, Juffair, BAH Airport or elsewhere.' },
];

const TRIPS = [
    { from: 'Dammam city', to: 'Manama', km: 'About 70 km', drive: 'About 1 hr driving', href: '#book-to', cta: 'Get a quote' },
    { from: 'Al Khobar', to: 'Bahrain', km: 'About 60 km', drive: 'Under 1 hr driving', href: '/routes/khobar-to-bahrain', cta: 'Khobar route' },
    { from: 'Dhahran', to: 'Bahrain', km: 'About 63 km', drive: 'Under 1 hr driving', href: '/routes/dhahran-to-bahrain', cta: 'Dhahran route' },
    { from: 'DMM Airport', to: 'Bahrain', km: 'Further north', drive: 'Allow extra time', href: '/routes/dammam-airport-to-bahrain', cta: 'Airport route' },
    { from: 'Dammam railway station', to: 'Bahrain', km: 'Dammam city', drive: 'About 1 hr driving', href: '/routes/dammam-railway-station-to-bahrain', cta: 'Station route' },
    { from: 'Bahrain', to: 'Dammam', km: 'Return trip', drive: 'Same crossing', href: '/routes/bahrain-to-dammam', cta: 'Return route' },
];

const VEHICLES = [
    { name: 'Toyota Camry', type: 'Sedan', seats: 'Up to 4 passengers', img: '/toyota-camry-taxi-sedan.webp', fit: 'Business trips, couples and small families with average luggage.', href: '/fleet/toyota-camry' },
    { name: 'Hyundai Staria', type: 'Family van', seats: 'Up to 7 passengers', img: '/hyundai-staria-family-taxi.webp', fit: 'Families with children and weekend bags. Easy sliding doors at checkpoints.', href: '/fleet/hyundai-staria' },
    { name: 'GMC Yukon', type: 'SUV', seats: 'Up to 7 passengers', img: '/gmc-yukon-xl-taxi.webp', fit: 'Executives and families who want a larger, more private vehicle.', href: '/fleet/gmc-yukon' },
    { name: 'Toyota Hiace', type: 'Group van', seats: 'Up to 11 passengers', img: '/toyota-hiace-commuter-van.webp', fit: 'Groups and teams travelling together with luggage.', href: '/fleet/toyota-hiace' },
];

const FAQS = [
    { q: 'How far is Dammam from Bahrain by road?', a: 'Central Dammam to Manama is about 70 km by road, including the 25 km King Fahd Causeway. The driving itself takes roughly an hour; the total trip depends mostly on how long the border checks take.' },
    { q: 'How long does the whole trip take, including the border?', a: 'On a quiet day many trips take around 1.5–2 hours door to door. At busy times — especially Thursday evenings, Fridays and public holidays — waiting at the checkpoints can add an hour or more. We plan your pickup time around this.' },
    { q: 'Can a Saudi taxi take me all the way into Bahrain?', a: 'Yes, door-to-door trips into Bahrain are possible when the vehicle and driver are eligible for the crossing. We confirm this with your quote, so you know before you book that the same car can take you to your Bahrain address.' },
    { q: 'What documents do I need to cross the King Fahd Causeway?', a: 'Everyone needs their own passport or GCC ID. Saudi residents leaving the Kingdom need a valid exit/re-entry visa. Non-GCC visitors need a Bahrain visa or eVisa unless their nationality is exempt — check the official Bahrain eVisa site before travelling. Documents are the traveller’s responsibility.' },
    { q: 'Do GCC residents get a Bahrain visa on arrival at the causeway?', a: 'Don’t rely on it. Bahrain offers an eVisa for GCC residents, but the rules for visas on arrival at the causeway change and depend on nationality. Apply or check eligibility on evisa.gov.bh before your trip.' },
    { q: 'Is the causeway toll included in the price?', a: 'The causeway charges a toll per car for each crossing — SAR 35 for a car since February 2026. Your quote states whether the toll is included, so there are no surprises at the plaza.' },
    { q: 'What happens if the border is slow?', a: 'Your driver stays with you through both checkpoints. If you have a flight from Bahrain International Airport, tell us the departure time so we can build in extra time. Very long waits or extra stops may affect the price, which we explain in advance.' },
    { q: 'Can you pick me up from Bahrain and bring me back to Dammam?', a: 'Yes. Book the return at the same time or separately. Share your Bahrain pickup address and time, and remember you need valid Saudi entry documents for the return.' },
    { q: 'Which vehicle should I choose?', a: 'A Toyota Camry suits up to four passengers with average luggage. Families usually choose a Hyundai Staria or GMC Yukon, and groups a Toyota Hiace. All vehicles are subject to availability.' },
    { q: 'How do I pay?', a: 'Card payments are accepted. Payment details and timing are confirmed with your booking.' },
    { q: 'Do your drivers speak English?', a: 'English-speaking drivers are available. Mention it when you book and we will confirm it with your quote.' },
];

/* ---------------------------------------------------------------- schema */

const schema = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
    {
        '@context': 'https://schema.org',
        '@type': 'TaxiService',
        name: 'Dammam to Bahrain private taxi',
        description: 'Private cross-border transfers from Dammam, Al Khobar, Dhahran and King Fahd International Airport to Bahrain over the King Fahd Causeway, and return.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Dammam' }, { '@type': 'Country', name: 'Bahrain' }],
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];

/* ---------------------------------------------------------------- styles */

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const sea = 'text-[#0B4F5C]';
const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';
const h2 = 'font-serif text-3xl md:text-[2.5rem] font-bold leading-[1.1] text-gray-900';
const textLink = 'inline-flex items-center gap-1 min-h-[44px] font-semibold text-[#0B4F5C] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

/* Decorative causeway line — not a map. */
function CausewayLine() {
    return (
        <svg viewBox="0 0 600 120" className="w-full h-auto" aria-hidden="true" focusable="false">
            <path d="M0 92 Q150 86 300 92 T600 92 V120 H0Z" fill="#CFE6EA" />
            <path d="M0 100 Q150 94 300 100 T600 100" fill="none" stroke="#A8D3DA" strokeWidth="2" />
            <line x1="40" y1="70" x2="560" y2="70" stroke="#0B4F5C" strokeWidth="6" strokeLinecap="round" />
            {Array.from({ length: 14 }, (_, i) => 60 + i * 37).map(x => <line key={x} x1={x} y1="70" x2={x} y2="92" stroke="#0B4F5C" strokeWidth="3" />)}
            <rect x="282" y="44" width="36" height="26" rx="3" fill="#0B4F5C" />
            <rect x="290" y="34" width="20" height="10" rx="2" fill="#FFCC00" />
            <circle cx="40" cy="70" r="9" fill="#FFCC00" stroke="#0B4F5C" strokeWidth="3" />
            <circle cx="560" cy="70" r="9" fill="#FFCC00" stroke="#0B4F5C" strokeWidth="3" />
            <text x="40" y="30" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0B4F5C">Saudi Arabia</text>
            <text x="300" y="24" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B4F5C">Border checks</text>
            <text x="560" y="30" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0B4F5C">Bahrain</text>
            <text x="170" y="58" textAnchor="middle" fontSize="12" fill="#3B6E77">← 25 km causeway →</text>
        </svg>
    );
}

export default function DammamToBahrainPage() {
    return (
        <div className="bg-white text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== HERO */}
            <section className="bg-[#EEF6F7]">
                <div className={`${wrap} pt-6 pb-14 md:pb-20`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li><Link href="/routes" className="hover:text-gray-900 underline-offset-4 hover:underline">Routes</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Dammam to Bahrain</li>
                        </ol>
                    </nav>

                    <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
                        <div>
                            <p className={`${kicker} ${sea}`}>Eastern Province → Bahrain · King Fahd Causeway</p>
                            <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.06] sm:text-5xl lg:text-[3.4rem] font-bold">
                                Dammam to Bahrain Taxi over the King Fahd Causeway
                            </h1>
                            <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-xl">
                                A private car from your door in Dammam, Al Khobar or Dhahran to your hotel or address in Bahrain. Your driver
                                stays with you through both border checks, so there are no taxi changes at the causeway.
                            </p>

                            <dl className="mt-8 grid grid-cols-3 max-w-lg divide-x divide-[#C9E1E5] rounded-xl bg-white ring-1 ring-[#C9E1E5]">
                                {[
                                    ['Distance', 'About 70 km', 'Dammam → Manama'],
                                    ['Driving', 'About 1 hr', 'without border waits'],
                                    ['Causeway', '25 km', 'toll SAR 35 per car'],
                                ].map(([k, v, n]) => (
                                    <div key={k} className="px-3 py-4 text-center">
                                        <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">{k}</dt>
                                        <dd className={`mt-1 font-serif text-xl font-bold ${sea}`}>{v}</dd>
                                        <dd className="text-[11px] text-gray-500">{n}</dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="mt-8 max-w-lg"><CausewayLine /></div>

                            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                                    WhatsApp {PHONE_DISPLAY}
                                </a>
                                <a href="tel:+966575806733"
                                    className="inline-flex min-h-[50px] items-center justify-center rounded-lg border border-[#0B4F5C] px-6 font-semibold text-[#0B4F5C] hover:bg-[#0B4F5C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    Call us
                                </a>
                            </div>
                        </div>

                        <div id="book" className="scroll-mt-24 rounded-2xl bg-white p-5 sm:p-7 shadow-xl ring-1 ring-black/5">
                            <p className={`${kicker} ${sea}`}>Request a quote</p>
                            <h2 className="mt-2 font-serif text-2xl font-bold">Plan your crossing</h2>
                            <p className="mt-1 mb-5 text-sm text-gray-600">Prices depend on vehicle, pickup point and timing — we send yours on WhatsApp.</p>
                            <CausewayBooking />
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== JOURNEY */}
            <section className="py-16 md:py-24" aria-labelledby="journey">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${sea}`}>The journey</p>
                        <h2 id="journey" className={`${h2} mt-3`}>What happens between Dammam and Bahrain</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            The drive itself is short. The part that varies is the border, where you pass Saudi exit checks and Bahrain entry
                            checks in the middle of the causeway. Here is the trip, stop by stop.
                        </p>
                    </div>

                    <ol className="mt-12 relative grid gap-8 md:grid-cols-5 md:gap-4">
                        <span aria-hidden="true" className="hidden md:block absolute left-0 right-0 top-[18px] h-[3px] bg-[#CFE6EA]" />
                        {JOURNEY.map((s, i) => (
                            <li key={s.place} className="relative pl-12 md:pl-0">
                                <span aria-hidden="true" className="absolute left-0 top-0 md:relative flex h-9 w-9 items-center justify-center rounded-full bg-[#0B4F5C] text-sm font-bold text-white ring-4 ring-white">{i + 1}</span>
                                <h3 className="md:mt-5 font-semibold text-gray-900">{s.place}</h3>
                                <p className={`mt-0.5 text-sm font-bold ${sea}`}>{s.time}</p>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.note}</p>
                            </li>
                        ))}
                    </ol>

                    <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-start">
                        <div className="rounded-2xl bg-[#0B4F5C] text-white p-6 md:p-8">
                            <h3 className="font-serif text-2xl font-bold">How long should you allow?</h3>
                            <p className="mt-3 text-white/85 leading-relaxed">
                                On a quiet day many door-to-door trips take around <strong className="text-white">1.5–2 hours</strong>. Border queues are
                                usually longest on <strong className="text-white">Thursday evenings, Fridays and public holidays</strong>, when waiting can
                                add an hour or more. Early mornings and mid-week are normally easier.
                            </p>
                            <p className="mt-3 text-white/85 leading-relaxed">
                                Flying from Bahrain International Airport (BAH)? Tell us your departure time and we’ll suggest a pickup time with a
                                buffer for the checkpoints.
                            </p>
                        </div>
                        <div className="rounded-2xl border border-gray-200 p-6">
                            <h3 className="font-semibold text-gray-900">Good to know</h3>
                            <ul className="mt-3 space-y-3 text-sm text-gray-700">
                                <li>The causeway charges a toll for each car and each direction — <strong>SAR 35</strong> since February 2026. Your quote says whether it is included.</li>
                                <li>Your driver stays with you and the luggage through both checkpoints.</li>
                                <li>Keep passports or IDs for every passenger, including children, within reach.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== DOCUMENTS */}
            <section className="bg-[#F6F4EF] py-16 md:py-24" aria-labelledby="documents">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} text-[#8A6A00]`}>Before you travel</p>
                        <h2 id="documents" className={`${h2} mt-3`}>Documents for the King Fahd Causeway</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Border rules change and depend on nationality. Use this as a checklist, then confirm with the official sources.
                            Travel documents are each passenger’s responsibility.
                        </p>
                    </div>
                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        <div className="rounded-2xl bg-white p-6 md:p-8 ring-1 ring-[#E6E0D2]">
                            <h3 className="font-serif text-xl font-bold">Leaving Saudi Arabia</h3>
                            <ul className="mt-4 space-y-3 text-gray-700">
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>Passport, or national ID for GCC citizens.</li>
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>Saudi residents: a valid exit/re-entry visa and iqama.</li>
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>Visitors: a visa that allows you to leave and, if needed, re-enter Saudi Arabia.</li>
                            </ul>
                        </div>
                        <div className="rounded-2xl bg-white p-6 md:p-8 ring-1 ring-[#E6E0D2]">
                            <h3 className="font-serif text-xl font-bold">Entering Bahrain</h3>
                            <ul className="mt-4 space-y-3 text-gray-700">
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>GCC citizens: national ID or passport.</li>
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>GCC residents and other visitors: a Bahrain visa or eVisa, unless your nationality is exempt.</li>
                                <li className="flex gap-3"><span aria-hidden="true" className={`font-bold ${sea}`}>✓</span>
                                    <span>Check eligibility on the official site:{' '}
                                        <a href="https://www.evisa.gov.bh/" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">evisa.gov.bh</a>.
                                        Don’t rely on a visa on arrival at the causeway.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== COMMON TRIPS */}
            <section className="py-16 md:py-24" aria-labelledby="trips">
                <div className={wrap}>
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={`${kicker} ${sea}`}>Pickup points</p>
                            <h2 id="trips" className={`${h2} mt-3`}>Eastern Province to Bahrain — common trips</h2>
                        </div>
                        <a href="#book-to" className={textLink}>Request a quote →</a>
                    </div>
                    <ul className="mt-10 divide-y divide-gray-200 border-y border-gray-200">
                        {TRIPS.map(t => (
                            <li key={t.from + t.to} className="grid grid-cols-[1fr_auto] md:grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-x-6 gap-y-1 py-5">
                                <p className="font-serif text-xl font-bold">{t.from} <span aria-hidden="true" className={sea}>→</span><span className="sr-only"> to </span> {t.to}</p>
                                <p className="hidden md:block text-gray-600">{t.km}</p>
                                <p className="hidden md:block text-gray-600">{t.drive}</p>
                                {t.href.startsWith('#')
                                    ? <a href={t.href} className={`${textLink} justify-self-end`}>{t.cta} →</a>
                                    : <Link href={t.href} className={`${textLink} justify-self-end`}>{t.cta} →</Link>}
                                <p className="md:hidden col-span-2 text-sm text-gray-600">{t.km} · {t.drive}</p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-sm text-gray-500">Driving times exclude border waiting. Distances are approximate and depend on your exact pickup and drop-off.</p>
                </div>
            </section>

            {/* ============================== VEHICLES */}
            <section className="bg-[#EEF6F7] py-16 md:py-24" aria-labelledby="vehicles">
                <div className={wrap}>
                    <div className="max-w-2xl">
                        <p className={`${kicker} ${sea}`}>Vehicles</p>
                        <h2 id="vehicles" className={`${h2} mt-3`}>Choose a car for the crossing</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">All vehicles are private and subject to availability. Tell us your passengers and bags and we’ll suggest the right one.</p>
                    </div>
                    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {VEHICLES.map(v => (
                            <li key={v.name} className="overflow-hidden rounded-2xl bg-white ring-1 ring-[#C9E1E5] flex flex-col">
                                <div className="relative aspect-[4/3] bg-gray-100">
                                    <Image src={v.img} alt={`${v.name} ${v.type.toLowerCase()} for a Dammam to Bahrain transfer`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5 flex flex-1 flex-col">
                                    <p className={`text-xs font-bold uppercase tracking-[0.16em] ${sea}`}>{v.type} · {v.seats}</p>
                                    <h3 className="mt-1 font-serif text-lg font-bold">{v.name}</h3>
                                    <p className="mt-2 flex-1 text-sm text-gray-600 leading-relaxed">{v.fit}</p>
                                    <Link href={v.href} className={`${textLink} text-sm`}>Vehicle details →</Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== PRICE + WHY */}
            <section className="py-16 md:py-24" aria-labelledby="price">
                <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
                    <div>
                        <p className={`${kicker} ${sea}`}>Pricing</p>
                        <h2 id="price" className={`${h2} mt-3`}>What your quote depends on</h2>
                        <ul className="mt-6 space-y-4 text-gray-700">
                            <li><strong className="text-gray-900">Vehicle</strong> — a sedan costs less than an SUV or van.</li>
                            <li><strong className="text-gray-900">Pickup and drop-off</strong> — DMM Airport and addresses far from the causeway take longer.</li>
                            <li><strong className="text-gray-900">Day and time</strong> — peak border times mean longer trips.</li>
                            <li><strong className="text-gray-900">Causeway toll</strong> — your quote states whether it is included.</li>
                            <li><strong className="text-gray-900">Return or waiting</strong> — a same-day return or waiting in Bahrain is quoted separately.</li>
                        </ul>
                        <p className="mt-6 text-gray-700">There are no online fixed fares for this route. Send your trip and we reply with a price before you book.</p>
                    </div>
                    <div>
                        <p className={`${kicker} ${sea}`}>Why a private car</p>
                        <h2 className={`${h2} mt-3`}>Why book a private transfer?</h2>
                        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                            {[
                                ['One car, door to door', 'No changing taxis at the causeway or carrying bags between checkpoints.'],
                                ['Planned around the border', 'Pickup time chosen with the queues and your plans in mind.'],
                                ['Card payments accepted', 'Payment details are confirmed with your booking.'],
                                ['English-speaking drivers', 'Available on request — mention it when you book.'],
                            ].map(([t, d]) => (
                                <li key={t}>
                                    <h3 className="font-semibold text-gray-900">{t}</h3>
                                    <p className="mt-1 text-sm text-gray-600 leading-relaxed">{d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== FAQ */}
            <section className="bg-[#F6F4EF] py-16 md:py-24" aria-labelledby="faq">
                <div className={`${wrap} grid gap-10 lg:grid-cols-[0.7fr_1.3fr]`}>
                    <div>
                        <p className={`${kicker} text-[#8A6A00]`}>FAQ</p>
                        <h2 id="faq" className={`${h2} mt-3`}>Dammam to Bahrain taxi questions</h2>
                        <p className="mt-4 text-gray-700">
                            Still unsure? Ask us on{' '}
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">WhatsApp {PHONE_DISPLAY}</a>.
                        </p>
                    </div>
                    <div className="divide-y divide-[#E2DCCD] border-y border-[#E2DCCD]">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                    <h3 className="font-semibold text-base md:text-lg">{f.q}</h3>
                                    <span aria-hidden="true" className={`flex-none mt-1 text-xl leading-none ${sea} transition-transform group-open:rotate-45`}>+</span>
                                </summary>
                                <p className="pb-5 -mt-1 text-gray-700 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================== RELATED */}
            <section className="py-16" aria-labelledby="related">
                <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
                    <div>
                        <h2 id="related" className="font-serif text-xl font-bold">More Bahrain routes</h2>
                        <ul className="mt-4 space-y-1">
                            {[
                                ['Bahrain to Dammam', '/routes/bahrain-to-dammam'],
                                ['Qatif to Bahrain', '/routes/qatif-to-bahrain'],
                                ['Jubail to Bahrain', '/routes/jubail-to-bahrain'],
                                ['Al Ahsa to Bahrain', '/routes/al-ahsa-to-bahrain'],
                                ['Riyadh to Bahrain', '/routes/riyadh-to-bahrain'],
                            ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">Eastern Province</h2>
                        <ul className="mt-4 space-y-1">
                            {[
                                ['Dammam taxi', '/locations/dammam'],
                                ['Al Khobar taxi', '/locations/khobar'],
                                ['Dhahran taxi', '/locations/dhahran'],
                                ['Dammam Airport transfer', '/services/dammam-airport-transfer'],
                            ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                    <div>
                        <h2 className="font-serif text-xl font-bold">Services</h2>
                        <ul className="mt-4 space-y-1">
                            {[
                                ['GCC cross-border taxi', '/gcc-cross-border-taxi'],
                                ['Taxi to Bahrain', '/services/bahrain-taxi'],
                                ['Business travel', '/services/business-travel'],
                                ['Private chauffeur', '/services/chauffeur-service'],
                            ].map(([n, h]) => <li key={h}><Link href={h} className={textLink}>{n}</Link></li>)}
                        </ul>
                    </div>
                </div>
            </section>

            {/* ============================== FINAL CTA */}
            <section className="bg-[#0B4F5C] text-white">
                <div className={`${wrap} py-16 md:py-20 grid gap-8 md:grid-cols-[1fr_auto] md:items-center`}>
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight">Crossing to Bahrain soon?</h2>
                        <p className="mt-3 text-white/85 max-w-xl">Send your pickup, Bahrain address, date and passengers. We’ll reply with a price and a suggested pickup time.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            WhatsApp a quote
                        </a>
                        <a href="#book-to"
                            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold px-6 font-bold text-brand-navy hover:bg-[#f0c000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                            Plan my crossing
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
