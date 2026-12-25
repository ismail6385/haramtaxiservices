import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MessageCircle, Plane, Briefcase, MapPin, ShieldCheck, Clock, CreditCard, Languages, FileText, Car, CheckCircle2 } from 'lucide-react';
import NearbyCities from '@/components/NearbyCities';
import HeroBookingForm from '@/components/HeroBookingForm';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';

const URL = 'https://haramtaxiservice.com/locations/khafji';
const WA = 'https://wa.me/966575806733?text=';
const wa = (msg: string) => WA + encodeURIComponent(msg);

export const metadata: Metadata = {
    alternates: { canonical: URL },
    title: 'Khafji Taxi Service | Kuwait Border & KJO Transfers',
    description:
        'Book private taxi transfers in Khafji, Saudi Arabia. Request transportation to the Kuwait border, Kuwait City, KJO, Dammam Airport and nearby destinations. Fixed quote on WhatsApp, card or cash.',
    keywords: ['Khafji taxi service', 'Khafji to Kuwait border taxi', 'Khafji KJO transportation', 'Khafji to Dammam Airport taxi', 'private driver Khafji', 'Khafji to Kuwait City taxi'],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'Khafji Taxi Service | Kuwait Border, KJO & Airport Transfers',
        description: 'Private car and driver in Al Khafji for the Kuwait border, KJO and Dammam Airport.',
        url: URL,
        type: 'website',
    },
};

const FACTS = [
    { icon: MapPin, label: 'Kuwait City', value: '~110 km · about 1.5 h + border' },
    { icon: Plane, label: 'Dammam Airport (DMM)', value: 'about 3 hours south' },
    { icon: Clock, label: 'Availability', value: '24/7 on request' },
    { icon: CreditCard, label: 'Payment', value: 'Card or cash (SAR)' },
];

const JOURNEYS = [
    {
        no: '01',
        icon: ShieldCheck,
        title: 'Kuwait border & Kuwait City',
        lead: 'The trip most people book from Khafji.',
        points: [
            'Option A: drop-off at the Saudi departure checkpoint of the Al Khafji crossing',
            'Option B: door-to-door to your address in Kuwait via Al Khafji / Nuwaiseeb',
            'Pickup from homes, hotels and work sites in Khafji',
        ],
        msg: 'Hello, I need a taxi from Khafji to the Kuwait border / Kuwait City.',
        link: { href: '/routes/khafji-to-kuwait', label: 'Khafji to Kuwait route' },
    },
    {
        no: '02',
        icon: Briefcase,
        title: 'KJO & work-site transport',
        lead: 'For Al Khafji Joint Operations staff, contractors and visitors.',
        points: [
            'One-off rides or regular commutes, quoted on request',
            'Pickups from camps and offices (please arrange any gate pass in advance)',
            'Crew moves in a Toyota Hiace for up to 11 people',
        ],
        msg: 'Hello, I need transport to/from KJO in Khafji.',
        link: null,
    },
    {
        no: '03',
        icon: Plane,
        title: 'Dammam Airport (DMM) transfer',
        lead: 'Long-distance run to King Fahd International Airport.',
        points: [
            'About 3 hours by road; we plan pickup around your flight',
            'Drop-off at the terminal for your flight',
            'Return pickups from DMM arrivals with flight tracking',
        ],
        msg: 'Hello, I need a taxi from Khafji to Dammam Airport (DMM).',
        link: { href: '/services/dammam-airport-transfer', label: 'Dammam Airport transfers' },
    },
    {
        no: '04',
        icon: Car,
        title: 'Local Khafji & nearby cities',
        lead: 'Around town and to the rest of the Eastern Province.',
        points: [
            'Corniche, markets, shopping and appointments in Khafji',
            'Intercity to Nairyah, Jubail, Dammam, Al Khobar and Hafr Al Batin',
            'Hourly hire with a driver on request',
        ],
        msg: 'Hello, I need a taxi in Khafji.',
        link: null,
    },
];

const VEHICLES = [
    { name: 'Toyota Camry', pax: 'Up to 4', bags: '2–3 bags', best: 'Business trips, couples, airport runs' },
    { name: 'GMC Yukon XL', pax: 'Up to 7', bags: '6 bags', best: 'Families and Kuwait trips with luggage' },
    { name: 'Hyundai Staria', pax: 'Up to 7', bags: '7 bags', best: 'Families who want more legroom' },
    { name: 'Toyota Hiace', pax: 'Up to 11', bags: '10 bags', best: 'Work crews and large groups' },
];

const STEPS = [
    { title: 'Send your trip', text: 'Message us on WhatsApp or use the form: pickup point, destination, date, time, passengers and bags.' },
    { title: 'Get a fixed quote', text: 'We confirm availability, the vehicle and a fixed price for the whole car, and say where the trip starts and ends.' },
    { title: 'Meet your driver', text: 'You receive the driver’s name and contact before pickup. Pay by card or cash.' },
];

const FAQS = [
    {
        question: 'Do you drive across the border into Kuwait?',
        answer: 'You choose when booking. We can drop you at the Saudi departure checkpoint of the Al Khafji crossing, or book a door-to-door trip to your address in Kuwait through the Al Khafji / Nuwaiseeb border. We confirm which option your trip includes on WhatsApp before you travel.',
    },
    {
        question: 'How far is Kuwait City from Khafji?',
        answer: 'About 110 km, which is roughly 1.5 hours of driving. Add time for the border: it is usually busiest on weekends, holidays and holiday-season evenings, and queue times are never guaranteed.',
    },
    {
        question: 'What documents do I need to cross into Kuwait?',
        answer: 'Each passenger needs a valid passport (or GCC national ID for GCC citizens) and a Kuwait visa where required. Saudi residents also need a valid exit/re-entry visa. Visas and immigration are your responsibility; the driver cannot arrange them. Please check the latest rules with official sources before travelling.',
    },
    {
        question: 'How long does it take to get from Khafji to Dammam Airport?',
        answer: 'About 3 hours by road to King Fahd International Airport (DMM). Share your flight time and we will suggest a pickup time that leaves a buffer for check-in.',
    },
    {
        question: 'How much is a taxi in Khafji?',
        answer: 'Prices depend on the trip, the vehicle and the time of day, so we give a fixed quote for the whole car rather than a meter fare. Send your pickup, destination and group size on WhatsApp and we reply with a price before you book.',
    },
    {
        question: 'Can you pick up KJO staff from a camp or site?',
        answer: 'Yes. Share the location pin when booking. If the site needs a gate pass or prior approval, please arrange it before the pickup time.',
    },
    {
        question: 'Can I pay by card, and do the drivers speak English?',
        answer: 'Yes to both. We accept card and cash (SAR), and English-speaking drivers are available. Mention it when you book.',
    },
];

export default function KhafjiLocationPage() {
    const schema = [
        {
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            name: 'Haram Taxi Service — Khafji',
            url: URL,
            telephone: '+966575806733',
            provider: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com' },
            areaServed: [
                { '@type': 'City', name: 'Al Khafji' },
                { '@type': 'Country', name: 'Kuwait' },
            ],
            paymentAccepted: 'Cash, Credit Card',
        },
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        },
        {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://haramtaxiservice.com' },
                { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://haramtaxiservice.com/locations' },
                { '@type': 'ListItem', position: 3, name: 'Al Khafji', item: URL },
            ],
        },
    ];

    return (
        <div className="bg-white min-h-screen text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* 01 — Hero */}
            <section className="relative bg-brand-navy text-white overflow-hidden">
                <Image
                    src="/khafji-corniche.webp"
                    alt="Al Khafji corniche, gateway to the Kuwait border"
                    fill
                    sizes="100vw"
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/40" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
                    <nav aria-label="Breadcrumb" className="text-sm text-white/60 mb-10">
                        <Link href="/" className="hover:text-brand-gold">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/locations" className="hover:text-brand-gold">Locations</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Al Khafji</span>
                    </nav>
                    <div className="grid lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-7">
                            <p className="inline-block border border-brand-gold/60 text-brand-gold text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full mb-6">
                                Gateway to Kuwait
                            </p>
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight font-serif mb-6">
                                Khafji Taxi Service for <span className="text-brand-gold">Kuwait Border, KJO</span> & Airport Transfers
                            </h1>
                            <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-8">
                                Private car and driver from Al Khafji to the Kuwait border, Kuwait City, Al Khafji Joint Operations and
                                King Fahd International Airport. Fixed quote before you travel, no meter, no sharing.
                            </p>
                            <a href={wa('Hello, I would like to book a taxi in Khafji.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-brand-gold text-brand-navy font-bold px-7 py-4 rounded-xl hover:opacity-90">
                                <MessageCircle className="w-5 h-5" /> Get a quote on WhatsApp
                            </a>
                        </div>
                        <div className="lg:col-span-5">
                            <HeroBookingForm defaultPickup="Khafji" />
                        </div>
                    </div>

                    <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
                        {FACTS.map(f => (
                            <div key={f.label} className="bg-brand-navy/80 p-5">
                                <dt className="flex items-center gap-2 text-xs uppercase tracking-wider text-white/60">
                                    <f.icon className="w-4 h-4 text-brand-gold" /> {f.label}
                                </dt>
                                <dd className="mt-1 font-semibold">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* 02 — Popular journeys */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl mb-12">
                        <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Popular journeys</p>
                        <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2">Where people go from Khafji</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {JOURNEYS.map((j, i) => (
                            <article key={j.no}
                                className={`relative rounded-3xl p-8 border ${i === 0 ? 'bg-brand-navy text-white border-brand-navy md:row-span-1' : 'bg-white border-gray-200'}`}>
                                <span className={`absolute top-6 right-8 text-5xl font-bold font-serif ${i === 0 ? 'text-brand-gold/30' : 'text-gray-100'}`}>{j.no}</span>
                                <j.icon className={`w-8 h-8 mb-5 ${i === 0 ? 'text-brand-gold' : 'text-brand-navy'}`} />
                                <h3 className="text-2xl font-bold mb-1">{j.title}</h3>
                                <p className={`mb-5 ${i === 0 ? 'text-white/70' : 'text-gray-500'}`}>{j.lead}</p>
                                <ul className="space-y-2 mb-6">
                                    {j.points.map(p => (
                                        <li key={p} className="flex gap-2 text-sm">
                                            <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${i === 0 ? 'text-brand-gold' : 'text-green-600'}`} />
                                            <span className={i === 0 ? 'text-white/90' : 'text-gray-700'}>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                                <div className="flex flex-wrap items-center gap-4">
                                    <a href={wa(j.msg)} target="_blank" rel="noopener noreferrer"
                                        className={`inline-flex items-center gap-2 font-semibold text-sm px-4 py-2.5 rounded-lg ${i === 0 ? 'bg-brand-gold text-brand-navy' : 'bg-brand-navy text-white'}`}>
                                        <MessageCircle className="w-4 h-4" /> Ask for a quote
                                    </a>
                                    {j.link && (
                                        <Link href={j.link.href} className={`inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline ${i === 0 ? 'text-white' : 'text-brand-navy'}`}>
                                            {j.link.label} <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    )}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* 03 — Border guide */}
            <section className="py-20 bg-gray-50 border-y border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mb-12">
                        <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Border guide</p>
                        <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2">Khafji to Kuwait: what to expect at the border</h2>
                        <p className="text-gray-600 mt-4">
                            The Al Khafji crossing (Nuwaiseeb on the Kuwaiti side) is the coastal land border between Saudi Arabia and Kuwait.
                            Before you book, decide which of these two trips you need. They are different services.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-white rounded-2xl border border-gray-200 p-7">
                            <h3 className="text-xl font-bold mb-1">Border drop-off</h3>
                            <p className="text-sm text-gray-500 mb-4">Trip ends on the Saudi side</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li>• We take you to the Saudi departure checkpoint.</li>
                                <li>• You complete exit formalities yourself.</li>
                                <li>• Transport on the Kuwaiti side is arranged by you.</li>
                            </ul>
                        </div>
                        <div className="bg-white rounded-2xl border-2 border-brand-gold p-7">
                            <h3 className="text-xl font-bold mb-1">Door-to-door to Kuwait</h3>
                            <p className="text-sm text-gray-500 mb-4">Same car and driver to your address in Kuwait</p>
                            <ul className="space-y-2 text-gray-700 text-sm">
                                <li>• The driver goes through both checkpoints with you.</li>
                                <li>• Passengers still clear immigration individually.</li>
                                <li>• Ends at your hotel, home or office in Kuwait.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div>
                            <FileText className="w-6 h-6 text-brand-navy mb-3" />
                            <h3 className="font-bold mb-2">Documents</h3>
                            <p className="text-sm text-gray-600">Passport or GCC ID for every passenger, a Kuwait visa where required, and a valid Saudi exit/re-entry visa for residents. Visas are each traveller’s responsibility.</p>
                        </div>
                        <div>
                            <Clock className="w-6 h-6 text-brand-navy mb-3" />
                            <h3 className="font-bold mb-2">Timing</h3>
                            <p className="text-sm text-gray-600">The border is usually busiest on weekends, public holidays and holiday-season evenings. Queue times are never guaranteed, so we add a buffer, especially before flights.</p>
                        </div>
                        <div>
                            <ShieldCheck className="w-6 h-6 text-brand-navy mb-3" />
                            <h3 className="font-bold mb-2">Know your booking</h3>
                            <p className="text-sm text-gray-600">Your WhatsApp confirmation states where the trip starts and ends and the fixed price, so nothing is decided at the border. Avoid accepting rides from strangers at the gates.</p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-10">Border rules vary by nationality and can change. Check the latest requirements with official Saudi and Kuwaiti sources before you travel.</p>
                </div>
            </section>

            {/* 04 — Choosing your vehicle */}
            <section className="py-20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Choosing your vehicle</p>
                    <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2 mb-4">Pick a car that fits your group and bags</h2>
                    <p className="text-gray-600 mb-8">Tell us the number of passengers and large suitcases when you book. If you are unsure, choose the bigger vehicle — luggage space runs out first on border trips.</p>
                    <div className="overflow-x-auto rounded-2xl border border-gray-200">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-left">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">Vehicle</th>
                                    <th className="px-5 py-3 font-semibold">Passengers</th>
                                    <th className="px-5 py-3 font-semibold">Luggage</th>
                                    <th className="px-5 py-3 font-semibold">Best for</th>
                                </tr>
                            </thead>
                            <tbody>
                                {VEHICLES.map(v => (
                                    <tr key={v.name} className="border-t border-gray-100">
                                        <td className="px-5 py-3 font-semibold">{v.name}</td>
                                        <td className="px-5 py-3 text-gray-700">{v.pax}</td>
                                        <td className="px-5 py-3 text-gray-700">{v.bags}</td>
                                        <td className="px-5 py-3 text-gray-700">{v.best}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* 05 — Dammam Airport + 06 Local */}
            <section className="pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6">
                    <div className="rounded-3xl bg-brand-gold-pale border border-brand-gold/40 p-8">
                        <Plane className="w-8 h-8 text-brand-navy mb-4" />
                        <h2 className="text-2xl md:text-3xl font-bold font-serif mb-3">Khafji to Dammam Airport (DMM)</h2>
                        <p className="text-gray-700 mb-5">
                            King Fahd International Airport is about 3 hours south of Khafji by road. For a morning flight, many
                            travellers leave Khafji very early or the night before. Send your flight number and departure time and we
                            will suggest a pickup time with room for check-in.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-700 mb-6">
                            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600 shrink-0" /> Drop-off at the terminal for your airline</li>
                            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600 shrink-0" /> Arrivals pickup with flight tracking on the way back</li>
                            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 text-green-600 shrink-0" /> Rest stop on request</li>
                        </ul>
                        <a href={wa('Hello, I need a taxi from Khafji to Dammam Airport. My flight is at: ')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-brand-navy text-white font-semibold px-5 py-3 rounded-lg">
                            <MessageCircle className="w-4 h-4" /> Plan my airport transfer
                        </a>
                    </div>
                    <div className="rounded-3xl border border-gray-200 p-8">
                        <MapPin className="w-8 h-8 text-brand-navy mb-4" />
                        <h2 className="text-2xl md:text-3xl font-bold font-serif mb-3">Getting around Khafji</h2>
                        <p className="text-gray-700 mb-5">
                            Al Khafji sits on the Gulf coast at Saudi Arabia’s northeastern tip, right next to the Kuwait border.
                            Its economy is built around oil and gas, with Al Khafji Joint Operations among the main employers.
                        </p>
                        <dl className="space-y-4 text-sm">
                            <div><dt className="font-semibold">Khafji Corniche</dt><dd className="text-gray-600">The seafront promenade, popular for evening walks and family outings.</dd></div>
                            <div><dt className="font-semibold">Al Khafji Joint Operations (KJO)</dt><dd className="text-gray-600">Offices and sites for oil sector staff, contractors and visitors.</dd></div>
                            <div><dt className="font-semibold">Al Khafji border crossing</dt><dd className="text-gray-600">Just north of the city; Nuwaiseeb is the Kuwaiti side.</dd></div>
                            <div><dt className="font-semibold">Onward in Saudi Arabia</dt><dd className="text-gray-600">Nairyah, Jubail, Dammam and Al Khobar to the south; Hafr Al Batin to the west.</dd></div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* 07 — Booking process & FAQs */}
            <section className="py-20 bg-gray-50 border-t border-gray-200">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-sm font-bold uppercase tracking-widest text-gray-500">How booking works</p>
                    <h2 className="text-3xl md:text-4xl font-bold font-serif mt-2 mb-8">Three steps, no surprises</h2>
                    <ol className="grid md:grid-cols-3 gap-6 mb-16">
                        {STEPS.map((s, i) => (
                            <li key={s.title} className="bg-white rounded-2xl border border-gray-200 p-6">
                                <span className="w-9 h-9 rounded-full bg-brand-gold text-brand-navy font-bold flex items-center justify-center mb-4">{i + 1}</span>
                                <h3 className="font-bold mb-1">{s.title}</h3>
                                <p className="text-sm text-gray-600">{s.text}</p>
                            </li>
                        ))}
                    </ol>

                    <h2 className="text-3xl font-bold font-serif mb-6">Khafji taxi FAQs</h2>
                    <div className="space-y-4">
                        {FAQS.map(f => (
                            <div key={f.question} className="bg-white p-6 rounded-2xl border border-gray-200">
                                <h3 className="font-bold mb-2">{f.question}</h3>
                                <p className="text-gray-600">{f.answer}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-8">
                        Related: <Link href="/routes/khafji-to-kuwait" className="underline">Khafji to Kuwait</Link> ·{' '}
                        <Link href="/routes/kuwait-to-khafji" className="underline">Kuwait to Khafji</Link> ·{' '}
                        <Link href="/locations/hafr-al-batin" className="underline">Hafr Al Batin (Al Raqai border)</Link> ·{' '}
                        <Link href="/gcc-cross-border-taxi" className="underline">All GCC cross-border routes</Link>
                    </p>
                </div>
            </section>

            <NearbyCities currentCity="Khafji" />

            {/* Contextual CTA */}
            <section className="py-16 bg-brand-navy text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">Heading to Kuwait or the airport?</h2>
                    <p className="text-white/70 mb-8">Send your pickup, destination and travel time. We reply with a fixed price and confirm whether your trip ends at the border or at your door.</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={wa('Hello, I need a taxi from Khafji to Kuwait.')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 bg-brand-gold text-brand-navy font-bold px-6 py-4 rounded-xl">
                            <MessageCircle className="w-5 h-5" /> Khafji → Kuwait quote
                        </a>
                        <a href={wa('Hello, I need a taxi from Khafji to Dammam Airport.')} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-4 rounded-xl hover:bg-white/10">
                            <Plane className="w-5 h-5" /> Khafji → Dammam Airport quote
                        </a>
                    </div>
                    <p className="flex items-center justify-center gap-2 text-sm text-white/50 mt-6">
                        <Languages className="w-4 h-4" /> English-speaking drivers available · Card or cash
                    </p>
                </div>
            </section>
        </div>
    );
}
