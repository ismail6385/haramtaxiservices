import { Metadata } from 'next';
import Link from 'next/link';
import { routesData, RouteData } from '@/lib/routesData';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HeroBookingForm from '@/components/HeroBookingForm';

const URL = 'https://haramtaxiservice.com/gcc-cross-border-taxi';

export const metadata: Metadata = {
    alternates: { canonical: URL },
    title: 'GCC Cross-Border Taxi from Saudi Arabia | Bahrain, Qatar, UAE, Kuwait & Oman Prices',
    description:
        'Private cross-border taxi from Riyadh, Dammam, Khobar and Al Ahsa to Bahrain, Qatar, the UAE, Kuwait and Oman. Distances, drive times, border crossings, starting prices per car, and a document checklist.',
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'GCC Cross-Border Taxi from Saudi Arabia',
        description: 'Routes, border crossings, drive times and starting prices for private taxis from Saudi Arabia to every GCC country.',
        url: URL,
        type: 'article',
    },
};

type Group = { country: string; border: string; slugs: string[] };

// Route tables. Distances, times and prices are read from lib/routesData.ts,
// so this page stays in sync when a route page is updated.
const GROUPS: Group[] = [
    {
        country: 'Bahrain',
        border: 'King Fahd Causeway',
        slugs: ['riyadh-to-bahrain', 'riyadh-airport-to-bahrain', 'dammam-to-bahrain', 'khobar-to-bahrain', 'dhahran-to-bahrain', 'dammam-airport-to-bahrain', 'qatif-to-bahrain', 'jubail-to-bahrain', 'al-ahsa-to-bahrain', 'jeddah-to-bahrain'],
    },
    {
        country: 'Qatar',
        border: 'Salwa (Saudi) / Abu Samra (Qatar)',
        slugs: ['riyadh-to-doha', 'riyadh-airport-to-doha', 'dammam-to-doha', 'khobar-to-doha', 'al-ahsa-to-qatar', 'makkah-to-doha'],
    },
    {
        country: 'United Arab Emirates',
        border: 'Al Batha (Saudi) / Ghuwaifat (UAE)',
        slugs: ['riyadh-to-dubai', 'riyadh-to-abu-dhabi', 'riyadh-to-sharjah', 'riyadh-to-al-ain', 'dammam-to-dubai', 'khobar-to-dubai', 'dammam-to-abu-dhabi', 'makkah-to-dubai'],
    },
    {
        country: 'Kuwait',
        border: 'Al Khafji / Nuwaiseeb or Al Raqai / Al Salmi',
        slugs: ['riyadh-to-kuwait-city', 'riyadh-airport-to-kuwait', 'dammam-to-kuwait', 'khobar-to-kuwait', 'jubail-to-kuwait', 'khafji-to-kuwait', 'madinah-to-kuwait', 'makkah-to-kuwait'],
    },
    {
        country: 'Oman',
        border: 'Empty Quarter crossing (Ramlat Khaila)',
        slugs: ['riyadh-to-muscat', 'riyadh-to-ibri', 'riyadh-to-sohar'],
    },
];

const bySlug = new Map(routesData.map(r => [r.slug, r]));

function fromPrice(r: RouteData): string {
    const nums = r.pricing
        .map(p => Number(p.price.replace(/[^0-9]/g, '')))
        .filter(n => n > 0);
    return nums.length ? `From ${Math.min(...nums).toLocaleString('en-US')} SAR` : 'Get Quote';
}

function clean(s: string) {
    return s.replace(/^About /, '~');
}

const BORDERS = [
    { pair: 'Saudi Arabia ↔ Bahrain', crossing: 'King Fahd Causeway (25 km bridge from Al Khobar)', note: 'Busiest on Thursday and Friday evenings and public holidays.' },
    { pair: 'Saudi Arabia ↔ Qatar', crossing: 'Salwa (Saudi side) / Abu Samra (Qatar side)', note: 'The only land border with Qatar, reached via Al Ahsa.' },
    { pair: 'Saudi Arabia ↔ UAE', crossing: 'Al Batha (Saudi side) / Ghuwaifat (UAE side)', note: 'Long desert stretch; we plan fuel, meal and prayer stops.' },
    { pair: 'Saudi Arabia ↔ Kuwait', crossing: 'Al Khafji / Nuwaiseeb (coast) or Al Raqai / Al Salmi (via Hafr Al Batin)', note: 'The driver picks the faster crossing on the day.' },
    { pair: 'Saudi Arabia ↔ Oman', crossing: 'Empty Quarter crossing (Ramlat Khaila)', note: 'Very long route; two drivers recommended.' },
];

const LUGGAGE = [
    { vehicle: 'Toyota Camry / sedan', pax: 'Up to 4', bags: '2–3 large bags' },
    { vehicle: 'Mid-size SUV', pax: 'Up to 4', bags: '3 large bags' },
    { vehicle: 'GMC Yukon XL / Chevrolet Tahoe', pax: 'Up to 7', bags: '6 large bags' },
    { vehicle: 'Hyundai Staria', pax: 'Up to 7', bags: '7 large bags' },
    { vehicle: 'Toyota Hiace', pax: 'Up to 11', bags: '10 large bags' },
];

const FAQS = [
    {
        q: 'Can I take a taxi from Saudi Arabia to Bahrain, Qatar, the UAE or Kuwait?',
        a: 'Yes. We run private cross-border taxis from Riyadh, Dammam, Al Khobar, Al Ahsa and other Saudi cities to Bahrain, Qatar, the UAE, Kuwait and Oman. You get your own car and driver, door to door, with no sharing.',
    },
    {
        q: 'How much is a taxi from Riyadh to Bahrain, Doha or Dubai?',
        a: 'Riyadh to Bahrain starts from 1,250 SAR, Riyadh to Doha from 1,500 SAR, Riyadh to Abu Dhabi from 3,500 SAR and Riyadh to Dubai from 4,000 SAR. Prices are for the whole vehicle, not per person. Routes without a listed price are quoted on WhatsApp.',
    },
    {
        q: 'Do you handle visas and immigration?',
        a: 'No. Each passenger is responsible for their own passport, visa and, for Saudi residents, a valid exit/re-entry visa. Your driver knows the border procedure and guides you through each checkpoint, but cannot get you a visa.',
    },
    {
        q: 'How long does the border crossing take?',
        a: 'Usually 30 to 60 minutes, and longer on weekends, holidays and during big events. Border times are never guaranteed, so we build a buffer into the pickup time, especially for flights.',
    },
    {
        q: 'Is the quote fixed?',
        a: 'Yes. We agree the price on WhatsApp before you travel. Ask us to confirm in the same message whether waiting time, border or causeway charges and a return trip are included, so there are no surprises.',
    },
    {
        q: 'Can I pay by card, and do the drivers speak English?',
        a: 'Yes to both. We accept card and cash (SAR), and English-speaking drivers are available on cross-border routes.',
    },
];

export default function GccCrossBorderPage() {
    const groups = GROUPS.map(g => ({
        ...g,
        rows: g.slugs.map(s => bySlug.get(s)).filter((r): r is RouteData => Boolean(r)),
    }));

    const faqSchema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };
    const serviceSchema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'GCC Cross-Border Private Taxi',
        serviceType: 'Cross-border private taxi and chauffeur',
        url: URL,
        provider: { '@type': 'LocalBusiness', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', telephone: '+966575806733' },
        areaServed: ['Saudi Arabia', 'Bahrain', 'Qatar', 'United Arab Emirates', 'Kuwait', 'Oman'].map(name => ({ '@type': 'Country', name })),
        hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Cross-border routes',
            itemListElement: groups.flatMap(g => g.rows).map(r => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: r.h1, url: `https://haramtaxiservice.com/routes/${r.slug}` },
                ...(fromPrice(r) !== 'Get Quote' ? { price: fromPrice(r).replace(/[^0-9]/g, ''), priceCurrency: 'SAR' } : {}),
            })),
        },
    };

    return (
        <div className="bg-white min-h-screen text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

            <section className="bg-brand-navy text-white pt-12 pb-16">
                <div className="max-w-5xl mx-auto px-4 text-center">
                    <p className="text-brand-gold font-semibold uppercase tracking-wider text-sm mb-3">Saudi Arabia → GCC</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-5 font-serif">
                        GCC Cross-Border Taxi from Saudi Arabia
                    </h1>
                    <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                        Private taxi from Riyadh, Dammam, Al Khobar and Al Ahsa to Bahrain, Qatar, the UAE, Kuwait and Oman.
                        Your own car and driver, a fixed price for the whole vehicle, card or cash, and English-speaking drivers.
                    </p>
                    <HeroBookingForm className="mt-8" />
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 py-12">
                <h2 className="text-2xl font-bold mb-4">Quick answer</h2>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                    <li><strong>Riyadh → Bahrain:</strong> ~470 km, 4.5–5 hours via the King Fahd Causeway, from 1,250 SAR per car.</li>
                    <li><strong>Riyadh → Doha:</strong> ~570 km, 6–7 hours via Salwa / Abu Samra, from 1,500 SAR per car.</li>
                    <li><strong>Riyadh → Abu Dhabi:</strong> ~850 km, 9–10 hours via Al Batha / Ghuwaifat, from 3,500 SAR per car.</li>
                    <li><strong>Riyadh → Dubai:</strong> ~1,000 km, 10–11 hours via Al Batha / Ghuwaifat, from 4,000 SAR per car.</li>
                    <li><strong>Dammam / Khobar → Bahrain:</strong> 55–75 km, about 1–1.5 hours including the causeway.</li>
                </ul>
                <p className="text-sm text-gray-500 mt-4">
                    Times include a typical border crossing. Border queues are never guaranteed, and fares depend on the vehicle, season and one-way or return.
                </p>
            </section>

            <section className="max-w-5xl mx-auto px-4 pb-12">
                <h2 className="text-2xl font-bold mb-6">All cross-border routes, distances and prices</h2>
                <div className="space-y-10">
                    {groups.map(g => (
                        <div key={g.country}>
                            <h3 className="text-xl font-bold mb-1">Saudi Arabia to {g.country}</h3>
                            <p className="text-sm text-gray-500 mb-3">Border: {g.border}</p>
                            <div className="overflow-x-auto rounded-xl border border-gray-200">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-left">
                                        <tr>
                                            <th className="px-4 py-3 font-semibold">Route</th>
                                            <th className="px-4 py-3 font-semibold">Distance</th>
                                            <th className="px-4 py-3 font-semibold">Drive time</th>
                                            <th className="px-4 py-3 font-semibold">Price (whole car)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {g.rows.map(r => (
                                            <tr key={r.slug} className="border-t border-gray-100">
                                                <td className="px-4 py-3">
                                                    <Link href={`/routes/${r.slug}`} className="font-medium text-brand-navy underline-offset-2 hover:underline">
                                                        {r.h1.replace(/ Taxi( Service)?$/, '')}
                                                    </Link>
                                                </td>
                                                <td className="px-4 py-3 text-gray-700">{clean(r.distance)}</td>
                                                <td className="px-4 py-3 text-gray-700">{r.duration}</td>
                                                <td className="px-4 py-3 font-semibold">{fromPrice(r)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-gray-50 py-12">
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-6">Saudi land border crossings</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {BORDERS.map(b => (
                            <div key={b.pair} className="bg-white rounded-xl border border-gray-200 p-5">
                                <h3 className="font-bold">{b.pair}</h3>
                                <p className="text-gray-700 mt-1">{b.crossing}</p>
                                <p className="text-sm text-gray-500 mt-2">{b.note}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-5xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-10">
                <div>
                    <h2 className="text-2xl font-bold mb-4">Checklist before you book</h2>
                    <ol className="list-decimal pl-6 space-y-3 text-gray-700">
                        <li><strong>Documents:</strong> every passenger needs a valid passport and a visa for the destination country (GCC nationals can use their national ID). Saudi residents also need a valid exit/re-entry visa.</li>
                        <li><strong>Who handles immigration:</strong> you do. Your driver guides you through the checkpoints but cannot arrange visas.</li>
                        <li><strong>Get the quote in writing:</strong> confirm the price on WhatsApp, and ask whether waiting time, border or causeway charges and the return trip are included.</li>
                        <li><strong>Match the car to your luggage:</strong> see the table on the right. If you are unsure, choose the bigger vehicle.</li>
                        <li><strong>Flights:</strong> share your flight time so we can plan the departure with a buffer for the border.</li>
                    </ol>
                </div>
                <div>
                    <h2 className="text-2xl font-bold mb-4">Luggage guide</h2>
                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-left">
                                <tr>
                                    <th className="px-4 py-3 font-semibold">Vehicle</th>
                                    <th className="px-4 py-3 font-semibold">Passengers</th>
                                    <th className="px-4 py-3 font-semibold">Luggage</th>
                                </tr>
                            </thead>
                            <tbody>
                                {LUGGAGE.map(l => (
                                    <tr key={l.vehicle} className="border-t border-gray-100">
                                        <td className="px-4 py-3 font-medium">{l.vehicle}</td>
                                        <td className="px-4 py-3 text-gray-700">{l.pax}</td>
                                        <td className="px-4 py-3 text-gray-700">{l.bags}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="bg-gray-50 py-12">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-6">Frequently asked questions</h2>
                    <div className="space-y-5">
                        {FAQS.map(f => (
                            <div key={f.q} className="bg-white rounded-xl border border-gray-200 p-5">
                                <h3 className="font-semibold">{f.q}</h3>
                                <p className="text-gray-700 mt-2">{f.a}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <a
                            href="https://wa.me/966575806733?text=Hello%2C%20I%20need%20a%20quote%20for%20a%20cross-border%20taxi%20from%20Saudi%20Arabia."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-brand-gold text-brand-navy font-bold px-8 py-4 rounded-xl hover:opacity-90"
                        >
                            Get a cross-border quote on WhatsApp
                        </a>
                        <p className="text-sm text-gray-500 mt-4">
                            See also: <Link href="/services/category/intercity-gcc-border" className="underline">Intercity & GCC border services</Link> ·{' '}
                            <Link href="/routes" className="underline">All routes</Link>
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
