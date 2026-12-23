import { Metadata } from 'next';
import { getPrayerTimes } from '@/lib/prayer-times';
import PrayerTimesWidget from '@/components/PrayerTimes';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar } from 'lucide-react';
import HeroBookingForm from '@/components/HeroBookingForm';

// Today's prayer times: always render per request (see app/tools/prayer-times/page.tsx).
export const dynamic = 'force-dynamic';

type Props = {
    params: Promise<{ city: string }>
};

const MOSQUE: Record<string, string> = {
    makkah: 'Masjid al-Haram',
    madinah: 'Masjid an-Nabawi',
};

function capitalize(s: string) {
    if (!s) return '';
    return s.charAt(0).toUpperCase() + s.slice(1);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { city: citySlug } = await params;
    const city = capitalize(citySlug);
    const mosque = MOSQUE[citySlug];
    return {
        alternates: { canonical: `/tools/prayer-times/${citySlug}` },
        title: mosque
            ? `${city} Prayer Times Today | ${mosque} Fajr, Asr, Maghrib & Jummah`
            : `Prayer Times ${city} | Today's Salah Time`,
        description: mosque
            ? `Today's prayer times in ${city} for ${mosque}: Fajr, Dhuhr, Asr, Maghrib and Isha, plus Jummah (Friday) timing and tips for reaching the ${citySlug === 'makkah' ? 'Haram' : 'Prophet\'s Mosque'} on time.`
            : `Get accurate prayer times (Salah time) for ${city} today. Fajr, Dhuhr, Asr, Maghrib, and Isha timings provided by Haram Taxi Service.`,
    };
}

export default async function CityPrayerPage({ params }: Props) {
    const { city: citySlug } = await params;
    const cityName = capitalize(citySlug);

    const times = await getPrayerTimes(cityName);
    const mosque = MOSQUE[citySlug];
    const faqs = [
        {
            q: `What time is Jummah in ${cityName}?`,
            a: `Jummah (Friday prayer) is held at Dhuhr time${times?.Dhuhr ? `, which is ${times.Dhuhr} today` : ''}. The khutbah starts at the Dhuhr adhan, so arrive well before it.${mosque ? ` ${mosque} fills up early on Fridays: aim to be inside 60 to 90 minutes before Dhuhr.` : ''}`,
        },
        {
            q: `What time is Asr${mosque ? ` at ${mosque}` : ` in ${cityName}`} today?`,
            a: times?.Asr
                ? `Asr is at ${times.Asr} today. Times change by a minute or two each day, so check this page on the day.`
                : 'Asr time changes by a minute or two each day. Check this page on the day for the latest time.',
        },
        {
            q: `How early should I leave my hotel for prayer${mosque ? ` at ${mosque}` : ''}?`,
            a: `Roads and gates near the mosque get busy before every prayer, especially Fajr, Maghrib and Friday. Leave at least 45 minutes early, or book a taxi that drops you at the nearest gate.`,
        },
    ];
    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    };

    // Fallback or Error handling logic
    // AlAdhan API is robust for major cities.

    return (
        <div className="bg-gray-50 min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb / Back */}
                <div className="mb-8">
                    <Link href="/tools/prayer-times">
                        <Button variant="ghost" className="pl-0 hover:bg-transparent hover:text-slate-600">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to All Cities
                        </Button>
                    </Link>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-6 lg:col-start-4">
                        <div className="text-center mb-8">
                            <span className="inline-block px-3 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                                Daily Schedule
                            </span>
                            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                Prayer Times for <span className="text-slate-600">{cityName}</span>
                                {mosque && <span className="block text-lg md:text-xl font-semibold text-gray-500 mt-2">{mosque} (Haram) Salah Times Today</span>}
                            </h1>
                            <p className="text-gray-500 flex items-center justify-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Updated for today
                            </p>
                            <HeroBookingForm className="mt-8" />
                        </div>

                        <PrayerTimesWidget initialData={times} initialCity={cityName} />

                        <section className="mt-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
                            <h2 className="text-xl font-bold text-gray-900 mb-4">
                                {mosque ? `${mosque} Prayer Times: Common Questions` : `${cityName} Prayer Times: Common Questions`}
                            </h2>
                            <div className="space-y-4">
                                {faqs.map(f => (
                                    <div key={f.q}>
                                        <h3 className="font-semibold text-gray-900">{f.q}</h3>
                                        <p className="text-sm text-gray-600 mt-1">{f.a}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <div className="mt-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                            <h3 className="font-semibold text-gray-900 mb-2">Need a ride to the Masjid?</h3>
                            <p className="text-sm text-gray-600 mb-4">
                                We provide reliable taxi services in {cityName} for all prayer times.
                            </p>
                            <Link href={`/locations/${['makkah','madinah','jeddah','taif','riyadh','dammam','khobar','abha','tabuk','hail','yanbu','madinah','al-ula','alula','neom'].includes(citySlug) ? citySlug : 'makkah'}`}>
                                <Button className="bg-slate-600 hover:bg-slate-700 w-full">
                                    Book Taxi in {cityName}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
