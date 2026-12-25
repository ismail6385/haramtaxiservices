import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HighlandBooking from './HighlandBooking';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/routes/taif-to-al-baha';
const PHONE_DISPLAY = '+966 57 580 6733';
const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;
const WA_GENERAL = wa('Hello Haram Taxi Service, I would like a quote for a private taxi from Taif to Al Baha.');

const DIST = 'approximately 220–240 km';
const TIME = 'around 2.5–3 hours';

const TITLE = 'Taif to Al Baha Taxi | Private Transfer';
const DESCRIPTION =
    'Book a private Taif to Al Baha taxi for a comfortable 220–240 km mountain journey. Choose a sedan, SUV or MPV and request your fare today.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const VEHICLES = [
    { name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: 3, img: '/toyota-camry-taxi-sedan.webp', fit: 'Smaller groups with lighter luggage.' },
    { name: 'GMC Yukon XL', kind: 'Full-size SUV', pax: 7, bags: 6, img: '/gmc-yukon-xl-taxi.webp', fit: 'Families and passengers who want more space.' },
    { name: 'Hyundai Staria', kind: 'MPV', pax: 7, bags: 7, img: '/hyundai-staria-family-taxi.webp', fit: 'Families and small groups with the most luggage.' },
];

const PLANNING = [
    ['Weather', 'Mountain weather changes. Fog, rain and lower visibility can slow the drive, especially in the cooler months.'],
    ['Flexible arrival', 'Leave some slack in your plans at the other end rather than booking anything tight on arrival.'],
    ['Exact address', 'Al Baha is spread across the highlands. Send the exact hotel, home or resort so the driver can plan the final stretch.'],
    ['Children', 'Request a child seat in advance with the child’s age. It is subject to availability and confirmed with your quote.'],
    ['Luggage', 'With a lot of bags, choose a larger vehicle — boot space matters more than seats.'],
    ['Stops', 'Prayer, refreshment or comfort stops can be discussed before departure. They are not automatically included.'],
];

const DROPS = [
    { name: 'Al Baha city', note: 'Hotels, homes and the Raghdan forest area.' },
    { name: 'Al Mandaq', note: 'North of Al Baha city.' },
    { name: 'Baljurashi', note: 'South of Al Baha city — a little further from Taif.' },
    { name: 'Thee Ain heritage village', note: 'Below the escarpment, south-west of Al Baha city.' },
    { name: 'Al Baha Airport (ABT)', note: 'For onward flights.' },
];

const FAQS = [
    {
        q: 'How far is Taif from Al Baha by road?',
        a: `Taif to Al Baha is ${DIST} by road. The exact distance depends on your pickup address in Taif and your drop-off in Al Baha.`,
    },
    {
        q: 'How long does a private taxi from Taif to Al Baha take?',
        a: `Usually ${TIME} of driving. Traffic, weather, road conditions and any stops can make it longer, so treat it as an estimate rather than a fixed time.`,
    },
    {
        q: 'Which road connects Taif and Al Baha?',
        a: 'The usual route runs south from Taif through the highlands on Route 15. The driver follows current navigation on the day, so the exact roads can vary.',
    },
    {
        q: 'Can I book a private car for my family?',
        a: 'Yes. The vehicle is booked for your group only. For up to 7 passengers, a GMC Yukon XL or Hyundai Staria gives more room than a sedan.',
    },
    {
        q: 'Which vehicle is suitable for luggage and larger groups?',
        a: 'The Hyundai Staria takes up to 7 passengers and about 7 large bags; the GMC Yukon XL up to 7 passengers and about 6 bags. Actual fit depends on bag size. For more than 7 passengers, tell us and we will suggest an option.',
    },
    {
        q: 'Can I book a return taxi from Al Baha to Taif?',
        a: 'Yes. Choose “Return” in the form or ask on WhatsApp. The return is quoted separately and its pickup time confirmed in advance.',
    },
    {
        q: 'Do you provide pickup from Taif International Airport?',
        a: 'You can request it. Send your flight number, arrival date and time, passengers, bags and Al Baha address, and we confirm whether the pickup can be arranged.',
    },
    {
        q: 'Can I travel to Baljurashi from Taif?',
        a: 'You can request it. Baljurashi is south of Al Baha city, so it is a little further than the city itself. Availability and the fare are confirmed before booking.',
    },
    {
        q: 'Can I request a stop during the journey?',
        a: 'Yes — mention it when booking. Stops are discussed before departure and are not automatically included.',
    },
    {
        q: 'How much does a Taif to Al Baha taxi cost?',
        a: 'The fare is quoted per journey for the whole vehicle. It depends on the vehicle, passengers and luggage, exact addresses, stops and whether you need a return.',
    },
    {
        q: 'Is the journey affected by mountain weather?',
        a: 'It can be. Fog, rain and reduced visibility sometimes slow travel in the highlands. Allow some flexibility in your arrival time.',
    },
    {
        q: 'How can I confirm my booking?',
        a: 'Send your details through the form or WhatsApp. We reply with a quote, and the journey is confirmed once you accept it and the pickup is agreed.',
    },
];

const LINKS = [
    { href: '/locations/taif', label: 'Taif taxi service' },
    { href: '/locations/al-baha', label: 'Al Baha taxi service' },
    { href: '/routes/taif-to-makkah', label: 'Taif to Makkah' },
    { href: '/routes/taif-to-jeddah', label: 'Taif to Jeddah' },
    { href: '/routes/taif-to-abha', label: 'Taif to Abha' },
    { href: '/routes/jeddah-to-al-baha', label: 'Jeddah to Al Baha' },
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
        name: 'Taif to Al Baha Private Taxi',
        serviceType: 'Private intercity transfer',
        description: 'Private door-to-door transfer from Taif to Al Baha through the western highlands, approximately 220–240 km.',
        url: URL,
        provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: [{ '@type': 'City', name: 'Taif' }, { '@type': 'City', name: 'Al Baha' }],
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
];

/* -------------------------------------------------------------- helpers */

const PINE = 'bg-[#1F3A2E]';
const MIST = 'bg-[#EEF2EE]';
const eyebrow = 'text-xs font-bold uppercase tracking-[0.22em] text-[#2F5D46]';
const h2 = 'font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.1] tracking-tight';
const btnGold = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2';
const btnWa = 'inline-flex items-center justify-center min-h-[52px] px-7 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2';

/* ----------------------------------------------------------------- page */

export default function TaifToAlBahaPage() {
    return (
        <main className={`${MIST} text-brand-navy overflow-x-hidden`}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============ HERO ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 lg:pt-24 pb-16 lg:pb-20">
                <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                    <ol className="flex flex-wrap gap-2">
                        <li><Link href="/" className="hover:text-brand-navy">Home</Link></li>
                        <li aria-hidden>/</li>
                        <li><Link href="/routes" className="hover:text-brand-navy">Routes</Link></li>
                        <li aria-hidden>/</li>
                        <li aria-current="page" className="text-brand-navy">Taif to Al Baha</li>
                    </ol>
                </nav>
                <div className="mt-8 grid lg:grid-cols-[1.5fr_1fr] gap-8 lg:gap-10 items-start">
                    <div>
                        <p className={eyebrow}>Western highlands · southbound</p>
                        <h1 className="mt-4 font-serif text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem] font-bold tracking-tight">
                            Taif to Al Baha Private Taxi
                        </h1>
                        <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-2xl">
                            Travel {DIST} south from Taif to Al Baha in a private vehicle. Choose a suitable car for your passengers and
                            luggage, then confirm your pickup and drop-off details before departure.
                        </p>

                        <div className="mt-8 relative rounded-xl overflow-hidden aspect-[16/10] sm:aspect-[16/8]">
                            <Image src="/taif-al-hada.webp" alt="A road winding through green mountain terraces in the highlands around Taif"
                                fill priority sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
                            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1F3A2E]/85 via-[#1F3A2E]/10 to-transparent" />
                            <dl className="absolute inset-x-0 bottom-0 grid grid-cols-3 text-white">
                                {[
                                    ['Distance', '≈ 220–240 km'],
                                    ['Driving', '≈ 2.5–3 h'],
                                    ['Transfer', 'Private, door to door'],
                                ].map(([k, v], i) => (
                                    <div key={k} className={`px-4 sm:px-6 py-4 sm:py-5 ${i ? 'border-l border-white/20' : ''}`}>
                                        <dt className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/65">{k}</dt>
                                        <dd className="mt-0.5 font-serif text-base sm:text-2xl font-bold leading-tight">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3 lg:hidden">
                            <a href="#book" className={btnGold}>Book This Route</a>
                            <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>Get a WhatsApp Quote</a>
                        </div>
                    </div>
                    <div id="book" className="scroll-mt-24 bg-white rounded-xl border border-black/5 shadow-[0_30px_70px_-40px_rgba(31,58,46,0.6)] p-6 sm:p-8 lg:sticky lg:top-24">
                        <HighlandBooking />
                    </div>
                </div>
            </section>

            {/* ============ OVERVIEW ============ */}
            <section aria-labelledby="ov-h" className="bg-white border-y border-black/5">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-start">
                    <div>
                        <p className={eyebrow}>Route overview</p>
                        <h2 id="ov-h" className={`${h2} mt-3`}>Travel from Taif to Al Baha by Private Car</h2>
                        <div className="mt-6 space-y-4 text-gray-700 leading-relaxed text-[17px]">
                            <p>
                                The road heads south from Taif along the highland plateau, through farmland, villages and mountain country, before
                                reaching Al Baha. It is {DIST}, usually {TIME} of driving.
                            </p>
                            <p>
                                Al Baha’s hotels, homes and villages are spread across hills and valleys, so the exact drop-off address can change
                                the final distance and time noticeably. The same goes for where you start in Taif.
                            </p>
                            <p>
                                A private car means you leave when it suits your family, keep your luggage with you, and travel without other
                                passengers.
                            </p>
                        </div>
                    </div>
                    <table className="w-full text-left">
                        <caption className="sr-only">Taif to Al Baha route information</caption>
                        <tbody className="divide-y divide-black/10 border-y border-black/10">
                            {[
                                ['Starting point', 'Taif, Saudi Arabia'],
                                ['Destination', 'Al Baha, Saudi Arabia'],
                                ['Approximate distance', '220–240 km'],
                                ['Typical journey time', 'Around 2.5–3 hours'],
                                ['Route reference', 'Route 15, subject to navigation'],
                                ['Transfer type', 'Private intercity journey'],
                            ].map(([k, v]) => (
                                <tr key={k}>
                                    <th scope="row" className="py-4 pr-6 text-sm font-bold uppercase tracking-[0.1em] text-gray-500 align-top w-1/2">{k}</th>
                                    <td className="py-4 font-semibold">{v}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* ============ MOUNTAIN PLANNING ============ */}
            <section aria-labelledby="plan-h" className={`${PINE} text-white relative overflow-hidden`}>
                <svg aria-hidden viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 w-full h-40 opacity-20">
                    <path d="M0 200 L0 140 L120 80 L220 130 L340 50 L460 120 L560 70 L700 140 L820 60 L960 120 L1080 40 L1200 110 L1200 200 Z" fill="#0F2018" />
                </svg>
                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Before you go</p>
                        <h2 id="plan-h" className={`${h2} mt-3`}>What to Know Before Your Mountain Journey</h2>
                        <p className="mt-5 text-white/70 leading-relaxed">
                            The drive is through high country. Most days it is straightforward; a little planning makes it comfortable whatever
                            the weather.
                        </p>
                    </div>
                    <dl className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                        {PLANNING.map(([k, v]) => (
                            <div key={k} className="border-l-2 border-brand-gold pl-5">
                                <dt className="font-serif text-xl font-bold">{k}</dt>
                                <dd className="mt-2 text-white/70 leading-relaxed text-[15px]">{v}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ============ VEHICLES & FARE ============ */}
            <section aria-labelledby="veh-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
                <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                    <div>
                        <p className={eyebrow}>Vehicles and fare</p>
                        <h2 id="veh-h" className={`${h2} mt-3`}>Three vehicles for the highland road</h2>
                    </div>
                    <p className="text-gray-600 max-w-md text-[15px]">
                        Capacity can vary with vehicle configuration and actual bag size. A listed model or similar is assigned, subject to
                        availability.
                    </p>
                </div>
                <ul className="mt-12 space-y-4">
                    {VEHICLES.map(v => (
                        <li key={v.name} className="bg-white rounded-xl border border-black/5 overflow-hidden grid grid-cols-[7rem_1fr] sm:grid-cols-[13rem_1fr_auto] items-stretch">
                            <div className="relative min-h-[120px]">
                                <Image src={v.img} alt={`${v.name} ${v.kind.toLowerCase()} for the Taif to Al Baha transfer`} fill
                                    sizes="(min-width: 640px) 13rem, 7rem" className="object-cover" />
                            </div>
                            <div className="p-5 sm:p-6">
                                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">{v.kind}</p>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold">{v.name}</h3>
                                <p className="mt-1 text-sm font-semibold text-[#2F5D46]">{v.pax} passengers · {v.bags} large bags</p>
                                <p className="mt-1.5 text-sm text-gray-600">{v.fit}</p>
                            </div>
                            <div className="col-span-2 sm:col-span-1 px-5 pb-5 sm:p-6 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 border-t sm:border-t-0 sm:border-l border-black/5">
                                <span className="text-sm font-bold uppercase tracking-[0.12em] text-gray-500">Get quote</span>
                                <a href={wa(`Hello Haram Taxi Service, I would like the price for a ${v.name} from Taif to Al Baha.`)} target="_blank" rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-md bg-brand-navy text-white text-sm font-bold hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold whitespace-nowrap">
                                    Request Vehicle Price
                                </a>
                            </div>
                        </li>
                    ))}
                </ul>
                <p className="mt-6 text-[15px] text-gray-700 max-w-3xl">
                    Your fare depends on the selected vehicle, passenger and luggage requirements, exact addresses, and any additional stops.
                    It is for the whole vehicle, not per passenger. Confirm the final quotation before travel. Payment by cash or card.
                </p>
            </section>

            {/* ============ AIRPORT + RETURN ============ */}
            <section aria-label="Airport pickup and return journey" className="bg-white border-y border-black/5">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24 grid md:grid-cols-2 gap-px bg-black/10">
                    <div className="bg-white md:pr-12 pb-12 md:pb-0">
                        <p className={eyebrow}>Flying in</p>
                        <h2 className="mt-3 font-serif text-3xl font-bold">Taif Airport to Al Baha Transfers</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            You can request a private transfer from Taif International Airport (TIF) to your destination in Al Baha. Send us:
                        </p>
                        <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
                            {['Flight number', 'Arrival date', 'Arrival time', 'Passenger count', 'Luggage quantity', 'Exact Al Baha address'].map(x => (
                                <li key={x} className="flex gap-2.5"><span aria-hidden className="text-[#2F5D46]">—</span>{x}</li>
                            ))}
                        </ul>
                        <p className="mt-5 text-sm text-gray-500">The pickup arrangements are confirmed with you before you fly.</p>
                    </div>
                    <div className="bg-white md:pl-12 pt-12 md:pt-0">
                        <p className={eyebrow}>Coming back</p>
                        <h2 className="mt-3 font-serif text-3xl font-bold">Al Baha to Taif Return Transfer</h2>
                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Request a return quotation when you book, or later on the same WhatsApp chat. The return pickup time is confirmed in
                            advance. Driver waiting in Al Baha, or overnight arrangements, are only made if agreed.
                        </p>
                        <Link href="/routes/al-baha-to-taif" className="mt-6 inline-flex items-center gap-2 min-h-[44px] font-bold underline underline-offset-4 hover:text-[#2F5D46]">
                            Al Baha to Taif route <span aria-hidden>→</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ DROP-OFF ============ */}
            <section aria-labelledby="drop-h" className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20 items-start">
                <div>
                    <p className={eyebrow}>Arriving</p>
                    <h2 id="drop-h" className={`${h2} mt-3`}>Choose Your Drop-Off Location in Al Baha</h2>
                    <p className="mt-5 text-gray-700 leading-relaxed">
                        Give us the exact hotel, home, resort or landmark. Destinations outside Al Baha city are confirmed before booking and
                        quoted for the actual address.
                    </p>
                </div>
                <ul className="divide-y divide-black/10 border-y border-black/10">
                    {DROPS.map(d => (
                        <li key={d.name} className="py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-8">
                            <h3 className="font-serif text-xl font-bold">{d.name}</h3>
                            <p className="text-gray-600 sm:text-right">{d.note}</p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* ============ FAQ ============ */}
            <section aria-labelledby="faq-h" className="bg-white border-y border-black/5">
                <div className="max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
                    <h2 id="faq-h" className={`${h2} text-center`}>Taif to Al Baha FAQs</h2>
                    <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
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
                </div>
            </section>

            {/* ============ LINKS + CTA ============ */}
            <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
                <h2 className="font-serif text-2xl font-bold">More from Taif and Al Baha</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                    {LINKS.map(l => (
                        <li key={l.href}>
                            <Link href={l.href} className="px-4 min-h-[44px] inline-flex items-center rounded-full border border-brand-navy/20 bg-white text-sm font-semibold hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
            <section className={`${PINE} text-white`}>
                <div className="max-w-5xl mx-auto px-5 sm:px-8 py-20 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
                    <div>
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">Heading south to Al Baha?</h2>
                        <p className="mt-4 text-white/70 text-lg">Send your pickup, Al Baha address, date, passengers and bags for a vehicle quote.</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <a href="#book" className={btnGold.replace('hover:bg-brand-navy hover:text-white', 'hover:bg-white')}>Book This Route</a>
                        <a href={WA_GENERAL} target="_blank" rel="noopener noreferrer" className={btnWa}>WhatsApp {PHONE_DISPLAY}</a>
                    </div>
                </div>
            </section>
        </main>
    );
}
