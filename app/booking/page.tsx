import BookingForm from '@/components/BookingForm';
import Image from 'next/image';
import { Suspense } from 'react';
import { Car, CreditCard, Languages, MessageCircle, BadgeCheck } from 'lucide-react';
import { Metadata } from 'next';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';

const TITLE = 'Book a Private Taxi in Saudi Arabia | Haram Taxi Service';
const DESCRIPTION =
    'Request a private taxi in Saudi Arabia and the GCC — airport pickups, Umrah transfers and intercity trips. Send your trip details and we reply with a price on WhatsApp.';

export const metadata: Metadata = {
    alternates: { canonical: 'https://haramtaxiservice.com/booking' },
    title: { absolute: TITLE },
    description: DESCRIPTION,
    openGraph: { images: DEFAULT_OG_IMAGES, title: TITLE, description: DESCRIPTION, url: 'https://haramtaxiservice.com/booking', type: 'website' },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const WA = 'https://wa.me/966575806733?text=' + encodeURIComponent('Hello Haram Taxi Service, I would like to book a taxi.');

const STEPS = [
    { t: 'Send your trip', d: 'Route, date, time, passengers and luggage.' },
    { t: 'Get your price', d: 'We check availability and send the price for your vehicle on WhatsApp.' },
    { t: 'Confirm', d: 'Your booking is confirmed once you accept. Driver and vehicle details follow once assigned.' },
];

const TRUST = [
    { icon: Car, t: 'Private car, not shared', d: 'The vehicle is for you and your group only.' },
    { icon: BadgeCheck, t: 'Price before you travel', d: 'Nothing is booked until you accept the quote.' },
    { icon: CreditCard, t: 'Card payments accepted', d: 'Payment details are confirmed with your booking.' },
    { icon: Languages, t: 'English-speaking drivers', d: 'Available on request — add it in the notes.' },
];

export default function BookingPage() {
    return (
        <div className="bg-white min-h-screen">
            <section className="bg-gradient-to-b from-brand-gold-pale/60 to-white pt-12 pb-16 md:pt-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1fr_0.75fr] items-start">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold font-display text-gray-900 leading-tight">Book your private taxi</h1>
                        <p className="mt-3 text-lg text-gray-600 max-w-xl">
                            Tell us about your trip. We check availability and send you a price on WhatsApp — no payment is taken now.
                        </p>

                        <div id="booking-form" className="mt-8 scroll-mt-28 bg-white rounded-2xl shadow-xl border border-gray-200 p-5 sm:p-7">
                            <Suspense fallback={<p className="py-12 text-center text-gray-600">Loading booking form…</p>}>
                                <BookingForm />
                            </Suspense>
                        </div>
                    </div>

                    <aside className="space-y-6 lg:sticky lg:top-28" aria-label="How booking works">
                        <div className="rounded-2xl bg-brand-navy text-white p-6">
                            <h2 className="text-lg font-bold">How it works</h2>
                            <ol className="mt-4 space-y-4">
                                {STEPS.map((s, i) => (
                                    <li key={s.t} className="flex gap-3">
                                        <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-gold text-sm font-black text-brand-navy">{i + 1}</span>
                                        <span><span className="font-semibold">{s.t}</span><span className="block text-sm text-white/75">{s.d}</span></span>
                                    </li>
                                ))}
                            </ol>
                        </div>

                        <div className="rounded-2xl border border-gray-200 p-6">
                            <h2 className="text-lg font-bold text-gray-900">Prefer to chat?</h2>
                            <p className="mt-1 text-sm text-gray-600">Send your trip straight to our team on WhatsApp.</p>
                            <a href={WA} target="_blank" rel="noopener noreferrer"
                                className="mt-4 inline-flex w-full min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 font-bold text-white hover:bg-[#1a9a49]">
                                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp +966 57 580 6733
                            </a>
                            <p className="mt-3 text-sm text-gray-600">Or email <a href="mailto:booking@haramtaxiservice.com" className="font-semibold text-brand-navy underline underline-offset-4 break-all">booking@haramtaxiservice.com</a></p>
                        </div>
                    </aside>
                </div>
            </section>

            <section className="py-14 bg-white" aria-labelledby="booking-trust">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 id="booking-trust" className="text-2xl md:text-3xl font-bold text-gray-900">What to expect</h2>
                    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {TRUST.map(({ icon: Icon, t, d }) => (
                            <li key={t} className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
                                <Icon className="h-6 w-6 text-brand-navy" aria-hidden="true" />
                                <h3 className="mt-3 font-semibold text-gray-900">{t}</h3>
                                <p className="mt-1 text-sm text-gray-600">{d}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-10 grid gap-6 md:grid-cols-2">
                        {[
                            { src: '/driver-nameboard.webp', alt: 'Driver waiting for passengers at an airport arrivals hall', t: 'Airport pickups', d: 'Share your flight number in the notes so we can plan your pickup.' },
                            { src: '/family-arrival.webp', alt: 'Family arriving with luggage for a private transfer', t: 'Families and groups', d: 'Sedans, family vans, SUVs and minibuses, subject to availability.' },
                        ].map(c => (
                            <div key={c.t} className="relative h-64 overflow-hidden rounded-2xl">
                                <Image src={c.src} alt={c.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                                <div className="absolute bottom-5 left-5 right-5 text-white">
                                    <h3 className="text-xl font-bold">{c.t}</h3>
                                    <p className="text-sm opacity-90">{c.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
