import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import BookingForm from '@/components/BookingForm';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import ContactComposer from './ContactComposer';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/contact';
const PHONE = '+966575806733';
const PHONE_DISPLAY = '+966 57 580 6733';
const EMAIL = 'booking@haramtaxiservice.com';
const WA = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I would like a price for a private transfer.')}`;
const WA_CHANGE = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I would like to change my booking. My booking reference is: ')}`;

const TITLE = 'Contact Haram Taxi Service | WhatsApp, Phone & Email';
const DESCRIPTION =
    'Contact Haram Taxi Service on WhatsApp +966 57 580 6733 or email booking@haramtaxiservice.com for private transfers in Makkah, Madinah, Jeddah and across Saudi Arabia.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'contact Haram Taxi Service',
        'Haram Taxi WhatsApp number',
        'Makkah taxi phone number',
        'book taxi Jeddah airport to Makkah',
        'Madinah taxi contact',
        'private driver Saudi Arabia contact',
    ],
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

/* ------------------------------------------------------------------ data */

const CHANNELS = [
    {
        k: 'WhatsApp',
        v: PHONE_DISPLAY,
        href: WA,
        ext: true,
        best: 'Prices, new bookings and last-minute changes. Text, voice notes and location pins all work.',
        cta: 'Open chat',
        primary: true,
    },
    {
        k: 'Phone',
        v: PHONE_DISPLAY,
        href: `tel:${PHONE}`,
        best: 'When you would rather talk it through. If we miss the call, a WhatsApp message reaches us too.',
        cta: 'Call now',
    },
    {
        k: 'Email',
        v: EMAIL,
        href: `mailto:${EMAIL}?subject=${encodeURIComponent('Transfer request')}`,
        best: 'Company travel, group itineraries, invoices and receipts, or anything you want in writing.',
        cta: 'Write email',
    },
];

const WHICH: { need: string; use: string; why: string; href?: string; ext?: boolean }[] = [
    { need: 'A price for a trip', use: 'WhatsApp', why: 'Send pickup, drop-off, date, passengers and bags. We reply with the fare and a suitable vehicle.', href: WA, ext: true },
    { need: 'A booking with a reference number', use: 'Booking form', why: 'You get a reference and an email copy of your request straight away.', href: '#book' },
    { need: 'Change a pickup time or date', use: 'WhatsApp', why: 'Include your booking reference. Once updated, an amended confirmation can be emailed to you.', href: WA_CHANGE, ext: true },
    { need: 'Invoice, receipt or quotation PDF', use: 'Email', why: 'Ask for the document you need and we send it as a PDF.', href: `mailto:${EMAIL}?subject=${encodeURIComponent('Invoice / receipt request')}` },
    { need: 'Company or group travel', use: 'Email', why: 'Share the itinerary, dates and passenger numbers so the whole trip can be quoted in one go.', href: `mailto:${EMAIL}?subject=${encodeURIComponent('Company / group travel')}` },
];

const STEPS = [
    { t: 'You send the trip details', d: 'Pickup, drop-off, date and time, number of passengers and large bags. A hotel name or Google Maps pin is perfect.' },
    { t: 'We reply with a price', d: 'You get the fare and the vehicle we recommend for your group and luggage. On request we email a quotation PDF.' },
    { t: 'You confirm', d: 'Reply on WhatsApp, or use the accept link in the quotation email. Nothing is booked before you confirm.' },
    { t: 'Before pickup', d: 'Confirmed bookings made with an email address receive a confirmation and a reminder email before the pickup time.' },
];

const FARES: { route: string; href?: string; sedan: string; gmc: string }[] = [
    { route: 'Jeddah Airport → Makkah hotel', href: '/routes/jeddah-airport-to-makkah', sedan: '300', gmc: '450' },
    { route: 'Makkah ↔ Madinah', href: '/routes/makkah-to-madinah', sedan: '400', gmc: '1,000' },
    { route: 'Jeddah Airport → Madinah', href: '/routes/jeddah-airport-to-madinah', sedan: '400', gmc: '1,000' },
    { route: 'Makkah → Jeddah Airport', sedan: '250', gmc: '450' },
    { route: 'Madinah Airport → Madinah hotel', sedan: '150', gmc: '350' },
    { route: 'Makkah or Madinah Ziyarat', href: '/services/ziyarat-tours', sedan: '250', gmc: '450' },
    { route: 'Hourly hire with driver', href: '/services/hourly-chauffeur', sedan: '100 / hr', gmc: '130 / hr' },
];

const FAQS = [
    {
        q: 'What is the WhatsApp number for Haram Taxi Service?',
        a: `Our WhatsApp and phone number is ${PHONE_DISPLAY}. WhatsApp is the quickest way to get a price: send your pickup, drop-off, date, time, passengers and luggage in one message.`,
    },
    {
        q: 'What should I include when I ask for a price?',
        a: 'Pickup and drop-off (hotel name, airport terminal or a map pin), the date and time, how many passengers, how many large suitcases, and the vehicle you prefer if you have one in mind. With arrivals, add your flight number.',
    },
    {
        q: 'Is my booking confirmed when I send a WhatsApp message or the form?',
        a: 'No. A message or form is a request. Your trip is booked once we reply with the price and vehicle and you confirm it.',
    },
    {
        q: 'How do I change the time or date of my booking?',
        a: 'Message us on WhatsApp or email with your booking reference (the 8-character code in your confirmation email) and the new time or date. Tell us as early as you can.',
    },
    {
        q: 'How can I pay?',
        a: 'Cash, bank transfer and card are accepted. Card, online and POS payments have 15% VAT added on top of the fare; cash and bank transfer are charged at the fare quoted. Some customers pay part in advance by bank transfer and the rest later — ask when you book.',
    },
    {
        q: 'Do your drivers speak English?',
        a: 'English-speaking drivers are available. Mention it when you book so we can arrange it.',
    },
    {
        q: 'Can I request a child seat?',
        a: 'Yes, you can request one when booking. Child seats are subject to availability, so please ask in advance.',
    },
    {
        q: 'Can I get an invoice or receipt for my company?',
        a: `Yes. Email ${EMAIL} with your booking reference and the company details to show, and we send the invoice or receipt as a PDF.`,
    },
];

const AREAS = [
    { href: '/locations/makkah', t: 'Makkah' },
    { href: '/locations/madinah', t: 'Madinah' },
    { href: '/locations/jeddah', t: 'Jeddah' },
    { href: '/locations/taif', t: 'Taif' },
    { href: '/services/airport-transfers', t: 'Airport transfers' },
    { href: '/services/umrah-taxi', t: 'Umrah taxi' },
    { href: '/services/intercity-taxi', t: 'Intercity taxi' },
    { href: '/gcc-cross-border-taxi', t: 'GCC cross-border' },
    { href: '/fleet', t: 'Our vehicles' },
    { href: '/pricing', t: 'Price list' },
];

/* ---------------------------------------------------------------- schema */

const schema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'ContactPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'en',
            about: { '@id': 'https://haramtaxiservice.com/#organization' },
            mainEntity: { '@id': 'https://haramtaxiservice.com/#organization' },
        },
        {
            '@type': 'Organization',
            '@id': 'https://haramtaxiservice.com/#organization',
            name: 'Haram Taxi Service',
            url: 'https://haramtaxiservice.com',
            telephone: PHONE,
            email: EMAIL,
            contactPoint: [
                { '@type': 'ContactPoint', contactType: 'reservations', telephone: PHONE, email: EMAIL, areaServed: 'SA', availableLanguage: ['English'] },
                { '@type': 'ContactPoint', contactType: 'customer service', telephone: PHONE, email: EMAIL, areaServed: 'SA', availableLanguage: ['English'] },
            ],
        },
        {
            '@type': 'FAQPage',
            '@id': `${URL}#faq`,
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

/* ------------------------------------------------------------------ page */

export default function ContactPage() {
    return (
        <div className="bg-[#f7f5f0] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Hero: channels on the left, message builder on the right ── */}
            <section className="relative overflow-hidden bg-[#0a1428] text-white">
                <Image src="/jeddah-city-night.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-[0.18]" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0a1428]/60 via-[#0a1428]/85 to-[#0a1428]" aria-hidden="true" />

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
                    <div className="min-w-0">
                        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-white/50">
                            <Link href="/" className="hover:text-white">Home</Link>
                            <span className="mx-2">/</span>
                            <span className="text-white/80">Contact</span>
                        </nav>

                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Contact</p>
                        <h1 className="mt-3 font-display text-[2.4rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                            Contact Haram Taxi Service
                        </h1>
                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
                            Message us on WhatsApp at <a href={WA} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline decoration-brand-gold decoration-2 underline-offset-4">{PHONE_DISPLAY}</a> with
                            your pickup, drop-off, date and passengers. We reply with a price and the right vehicle for private
                            transfers in Makkah, Madinah, Jeddah and across Saudi Arabia.
                        </p>

                        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
                            {CHANNELS.map(c => (
                                <li key={c.k}>
                                    <a
                                        href={c.href}
                                        {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                        className="group grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 py-5 sm:grid-cols-[7rem_1fr_auto] sm:gap-5 focus-visible:outline-none focus-visible:bg-white/5"
                                    >
                                        <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${c.primary ? 'text-[#4ade80]' : 'text-white/50'}`}>{c.k}</span>
                                        <span className="min-w-0">
                                            <span className="block truncate text-base font-semibold sm:text-lg">{c.v}</span>
                                            <span className="mt-0.5 block text-sm leading-snug text-white/55">{c.best}</span>
                                        </span>
                                        <span className={`hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition sm:inline-block ${c.primary ? 'bg-[#1FAF54] text-white group-hover:bg-[#1a9a49]' : 'border border-white/20 text-white group-hover:border-brand-gold group-hover:text-brand-gold'}`}>
                                            {c.cta}
                                        </span>
                                        <span className="text-xl text-white/40 transition group-hover:translate-x-0.5 group-hover:text-brand-gold sm:hidden" aria-hidden="true">→</span>
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-6 text-sm text-white/50">
                            Card payments accepted · English-speaking drivers available · Sedans, SUVs and vans
                        </p>
                    </div>

                    <div className="min-w-0 lg:pt-6">
                        <ContactComposer />
                    </div>
                </div>
            </section>

            {/* ── Which channel for what ── */}
            <section aria-labelledby="which" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.6fr]">
                    <div>
                        <h2 id="which" className="font-display text-3xl leading-tight sm:text-4xl">Which way to reach us?</h2>
                        <p className="mt-4 max-w-sm text-gray-600 leading-relaxed">
                            All three reach the same team. Pick the one that suits what you need, so it gets handled in one go.
                        </p>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                        {WHICH.map((w, i) => (
                            <a
                                key={w.need}
                                href={w.href}
                                {...(w.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={`group grid grid-cols-1 gap-1 px-5 py-5 transition hover:bg-brand-gold-pale/40 sm:grid-cols-[1fr_8rem_1.4fr] sm:items-baseline sm:gap-6 sm:px-6 ${i ? 'border-t border-gray-100' : ''}`}
                            >
                                <span className="font-semibold text-gray-900">{w.need}</span>
                                <span className="text-sm font-semibold text-brand-navy">
                                    <span className="sm:hidden text-gray-400 font-normal">Use: </span>{w.use} <span aria-hidden="true" className="inline-block transition group-hover:translate-x-0.5">→</span>
                                </span>
                                <span className="text-sm leading-relaxed text-gray-600">{w.why}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── What happens next ── */}
            <section aria-labelledby="next" className="border-y border-gray-200 bg-white">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                    <h2 id="next" className="font-display text-3xl sm:text-4xl">What happens after you get in touch</h2>
                    <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
                        {STEPS.map((s, i) => (
                            <li key={s.t} className="relative border-t-2 border-gray-900 pt-5">
                                <span className="font-display text-5xl leading-none text-brand-gold">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="mt-4 text-lg font-semibold">{s.t}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-gray-600">{s.d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* ── Fares to know before you message + practical details ── */}
            <section aria-labelledby="fares" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
                    <div className="min-w-0">
                        <h2 id="fares" className="font-display text-3xl sm:text-4xl">Common fares, before you ask</h2>
                        <p className="mt-3 max-w-xl text-gray-600">
                            One-way private transfer prices in SAR for the whole vehicle, not per person. Your fare is confirmed in
                            your reply before you book.
                        </p>
                        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
                            <table className="w-full min-w-[30rem] text-left text-[15px]">
                                <caption className="sr-only">Common private transfer fares in Saudi riyals</caption>
                                <thead>
                                    <tr className="border-b border-gray-200 text-xs uppercase tracking-[0.12em] text-gray-500">
                                        <th scope="col" className="px-5 py-3 font-semibold">Trip</th>
                                        <th scope="col" className="px-4 py-3 font-semibold text-right">Toyota Camry</th>
                                        <th scope="col" className="px-5 py-3 font-semibold text-right">GMC Yukon</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {FARES.map(f => (
                                        <tr key={f.route} className="border-b border-gray-100 last:border-0">
                                            <th scope="row" className="px-5 py-3.5 font-medium">
                                                {f.href ? <Link href={f.href} className="hover:text-brand-navy hover:underline underline-offset-4">{f.route}</Link> : f.route}
                                            </th>
                                            <td className="px-4 py-3.5 text-right tabular-nums">SAR {f.sedan}</td>
                                            <td className="px-5 py-3.5 text-right tabular-nums">SAR {f.gmc}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-sm text-gray-500">
                            Other routes, vans and multi-stop trips: <Link href="/pricing" className="font-semibold text-brand-navy underline underline-offset-4">full price list</Link> or ask on WhatsApp.
                        </p>
                    </div>

                    <aside className="min-w-0 space-y-8 lg:pt-16">
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Paying</h3>
                            <p className="mt-2 leading-relaxed text-gray-700">
                                Cash, bank transfer or card. Card, online and POS payments add 15% VAT to the fare; cash and bank
                                transfer are charged at the quoted fare. Part payment in advance by bank transfer is possible.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Already booked?</h3>
                            <p className="mt-2 leading-relaxed text-gray-700">
                                Keep your 8-character booking reference from the confirmation email. Send it with any change of
                                time, date or pickup point.
                            </p>
                            <a href={WA_CHANGE} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">
                                Change a booking on WhatsApp →
                            </a>
                        </div>
                        <div>
                            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-gray-500">Good to ask for</h3>
                            <ul className="mt-2 space-y-1.5 text-gray-700">
                                <li>An English-speaking driver</li>
                                <li>A child seat (subject to availability)</li>
                                <li>A quotation, invoice or receipt as a PDF</li>
                                <li>A bigger vehicle for extra luggage</li>
                            </ul>
                        </div>
                    </aside>
                </div>
            </section>

            {/* ── Booking form ── */}
            <section id="book" aria-labelledby="book-title" className="scroll-mt-28 bg-[#0a1428] text-white">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.4fr] lg:px-8 lg:py-24">
                    <div className="min-w-0">
                        <h2 id="book-title" className="font-display text-3xl leading-tight sm:text-4xl">Prefer a form? Send a booking request</h2>
                        <p className="mt-4 leading-relaxed text-white/70">
                            Fill in your trip and contact details. You get a booking reference and an email copy of your request,
                            then we contact you with the price to confirm.
                        </p>
                        <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
                            <Image src="/jeddah-airport-pickup-service.webp" alt="Passenger getting into a black SUV at King Abdulaziz International Airport, Jeddah" fill sizes="(min-width:1024px) 35vw, 0px" className="object-cover" />
                        </div>
                    </div>
                    <div className="min-w-0 rounded-2xl bg-white p-4 text-gray-900 sm:p-8">
                        <Suspense fallback={<div className="flex h-[420px] items-center justify-center text-gray-400">Loading form…</div>}>
                            <BookingForm variant="default" />
                        </Suspense>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq-title" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
                <h2 id="faq-title" className="font-display text-3xl sm:text-4xl">Questions people ask before getting in touch</h2>
                <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                    {FAQS.map(f => (
                        <details key={f.q} className="group py-1">
                            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left text-[17px] font-semibold marker:hidden [&::-webkit-details-marker]:hidden">
                                {f.q}
                                <span className="shrink-0 text-2xl font-light text-brand-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                            </summary>
                            <p className="pb-5 pr-8 leading-relaxed text-gray-600">{f.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* ── Where we drive ── */}
            <section aria-labelledby="areas" className="border-t border-gray-200 bg-white">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:gap-12 lg:px-8">
                    <h2 id="areas" className="shrink-0 font-display text-2xl">Where we drive</h2>
                    <ul className="flex flex-wrap gap-x-6 gap-y-3">
                        {AREAS.map(a => (
                            <li key={a.href}>
                                <Link href={a.href} className="inline-flex min-h-[40px] items-center text-[15px] font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 hover:text-brand-navy hover:decoration-brand-gold">
                                    {a.t}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
