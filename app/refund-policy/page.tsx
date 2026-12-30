import type { Metadata } from 'next';
import Link from 'next/link';
import RefundScenarios, { type Scenario } from './RefundScenarios';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/refund-policy';
const EMAIL = 'booking@haramtaxiservice.com';
const PHONE_DISPLAY = '+966 57 580 6733';
const UPDATED = '29 December 2026';
const UPDATED_ISO = '2026-12-29';
const WA_REFUND = `https://wa.me/966575806733?text=${encodeURIComponent('Assalamu alaikum, I would like to ask about a refund.\nBooking reference: \nAmount paid: \nPaid by (bank transfer / card / cash): \nReason: ')}`;

const TITLE = 'Refund Policy | Haram Taxi Service';
const DESCRIPTION =
    'When Haram Taxi Service refunds an advance payment: if we cancel you get the full advance back; if you cancel, your quotation terms apply. How to request a refund and how it is paid.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: { index: true, follow: true },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
};

/* ------------------------------------------------------------------ data
 * Owner decisions (29 Dec 2026): if we cancel, full advance back; if the
 * customer cancels, the terms in their quotation/confirmation apply; refunds go
 * back the same way they were paid, with timing given per case (no fixed days).
 */

const SCENARIOS: Scenario[] = [
    {
        id: 'we-cancel',
        q: 'We cancelled, or could not do your trip',
        verdict: 'Full refund of your advance',
        tone: 'yes',
        body: [
            'If we cancel your confirmed booking — for example because no suitable vehicle or driver is available, or we are unable to carry out the trip — you get back the full amount you paid in advance.',
        ],
    },
    {
        id: 'you-cancel',
        q: 'You cancelled your booking',
        verdict: 'Depends on your quotation terms',
        tone: 'depends',
        body: [
            'The cancellation terms for each trip — including whether an advance payment is refundable — are written in your quotation or booking confirmation. Those terms decide what is refunded.',
            'If you have not paid anything yet, there is nothing to refund. If your quotation does not mention cancellation terms, ask us before you confirm the booking.',
            'Tell us as early as you can, with your booking reference. The sooner we know, the easier it is to help.',
        ],
    },
    {
        id: 'changed',
        q: 'You want to change the date, time or route',
        verdict: 'Agreed with you before the change',
        tone: 'info',
        body: [
            'Ask for the change on WhatsApp or by email with your booking reference. If we can make the change, we tell you how any advance you paid is handled for the updated trip.',
            'If the new trip costs a different amount — for example a longer route or a bigger vehicle — we tell you the difference before anything changes.',
        ],
    },
    {
        id: 'overpaid',
        q: 'You paid more than the fare, or paid twice',
        verdict: 'Extra amount returned or credited',
        tone: 'yes',
        body: [
            'Send us the payment details and your booking reference. Once we have matched the payment, we return the extra amount, or keep it against another booking if you ask us to.',
        ],
    },
    {
        id: 'problem',
        q: 'Something went wrong on the trip',
        verdict: 'Looked at case by case',
        tone: 'info',
        body: [
            'Tell us what happened as soon as possible — on WhatsApp or by email — with your booking reference and, if you have them, photos or messages that help explain it.',
            'We look into every report with the driver and reply to you. Whether any refund applies depends on what happened.',
        ],
    },
];

const FAQS = [
    { q: 'Do I get my advance back if you cancel my booking?', a: 'Yes. If we cancel your confirmed booking or cannot carry out the trip, you get back the full advance you paid.' },
    { q: 'Can I get a refund if I cancel?', a: 'It depends on the cancellation terms in your quotation or booking confirmation, which say whether an advance is refundable. If nothing has been paid, there is nothing to refund.' },
    { q: 'How is a refund paid?', a: 'Refunds are paid back the same way you paid — to your bank account for a bank transfer, or to your card for a card payment. We tell you the expected timing when we process it.' },
    { q: 'How long does a refund take?', a: 'It depends on the payment method and the bank. We give you the expected timing for your case when we confirm the refund.' },
    { q: 'How do I ask for a refund?', a: `Message us on WhatsApp ${PHONE_DISPLAY} or email ${EMAIL} with your booking reference, the amount you paid, how you paid, and the reason.` },
];

const schema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${URL}#webpage`,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'en',
            dateModified: UPDATED_ISO,
            publisher: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', email: EMAIL },
        },
        {
            '@type': 'FAQPage',
            '@id': `${URL}#faq`,
            mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
    ],
};

/* ------------------------------------------------------------------ page */

export default function RefundPolicyPage() {
    return (
        <div className="bg-[#f7f6f2] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Header: the two rules that matter most ── */}
            <header className="border-b border-gray-200 bg-white">
                <div className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pb-16 lg:pt-12">
                    <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
                        <Link href="/" className="hover:text-brand-navy">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-800">Refund policy</span>
                    </nav>
                    <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                        <h1 className="font-display text-4xl sm:text-5xl">Refund policy</h1>
                        <p className="text-sm text-gray-500">Last updated <time dateTime={UPDATED_ISO}>{UPDATED}</time></p>
                    </div>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
                        If you have not paid anything in advance, there is nothing to refund. When you have paid an advance, this is how it works.
                    </p>

                    <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 md:grid-cols-2">
                        <div className="bg-[#0a1428] p-6 text-white sm:p-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">If we cancel</p>
                            <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">You get your full advance back.</p>
                            <p className="mt-3 text-white/70">No vehicle, no driver, or we cannot do the trip — the whole amount you paid in advance is returned.</p>
                        </div>
                        <div className="bg-brand-gold-pale p-6 sm:p-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7a5a17]">If you cancel</p>
                            <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Your quotation terms apply.</p>
                            <p className="mt-3 text-gray-700">Each quotation or confirmation states its cancellation terms, including whether an advance is refundable. Read them before you confirm.</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* ── What happened? ── */}
            <section aria-labelledby="what" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <h2 id="what" className="font-display text-3xl sm:text-4xl">What happened?</h2>
                <p className="mt-2 text-gray-600">Choose the situation closest to yours.</p>
                <div className="mt-8">
                    <RefundScenarios items={SCENARIOS} />
                </div>
            </section>

            {/* ── How refunds are paid ── */}
            <section aria-labelledby="how" className="border-y border-gray-200 bg-white">
                <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                    <h2 id="how" className="font-display text-3xl sm:text-4xl">How a refund is paid</h2>
                    <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-3">
                        {[
                            ['Paid by bank transfer', 'Refunded by bank transfer. We ask for the account name and IBAN to send it to.'],
                            ['Paid by card, online or POS', 'Refunded to the same card or payment method where possible.'],
                            ['Timing', 'Depends on the payment method and the bank. We tell you the expected timing when we confirm your refund.'],
                        ].map(([t, d]) => (
                            <div key={t} className="border-t-2 border-gray-900 pt-4">
                                <h3 className="text-lg font-semibold">{t}</h3>
                                <p className="mt-2 leading-relaxed text-gray-600">{d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── How to ask ── */}
            <section aria-labelledby="ask" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
                    <div>
                        <h2 id="ask" className="font-display text-3xl sm:text-4xl">How to ask for a refund</h2>
                        <p className="mt-3 text-gray-600">Send one message with these details and we can look at it straight away:</p>
                        <ol className="mt-6 space-y-3">
                            {[
                                'Your booking reference (the 8-character code in your confirmation email)',
                                'The amount you paid and the date',
                                'How you paid: bank transfer, card, online or POS',
                                'Why you are asking for a refund',
                            ].map((x, i) => (
                                <li key={x} className="grid grid-cols-[2rem_1fr] gap-3 text-gray-800">
                                    <span className="font-display text-xl leading-none text-brand-gold tabular-nums">{i + 1}</span>
                                    <span>{x}</span>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="rounded-2xl bg-[#0a1428] p-6 text-white sm:p-8">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Contact</p>
                        <a href={WA_REFUND} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold transition-colors hover:bg-[#1a9a49]">
                            Ask on WhatsApp — form ready to fill
                        </a>
                        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Refund request')}`} className="mt-3 flex min-h-[52px] items-center justify-center rounded-xl border border-white/25 px-6 font-semibold transition hover:border-brand-gold hover:text-brand-gold">
                            Email {EMAIL}
                        </a>
                        <p className="mt-4 text-sm text-white/55">WhatsApp and phone: {PHONE_DISPLAY}</p>
                    </div>
                </div>
            </section>

            {/* ── FAQ ── */}
            <section aria-labelledby="faq" className="border-t border-gray-200 bg-white">
                <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
                    <h2 id="faq" className="font-display text-3xl sm:text-4xl">Refund questions</h2>
                    <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
                        {FAQS.map(f => (
                            <details key={f.q} className="group">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span className="shrink-0 text-2xl font-light text-brand-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                                </summary>
                                <p className="pb-5 pr-8 leading-relaxed text-gray-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                    <p className="mt-8 text-sm text-gray-500">
                        This policy is part of our <Link href="/terms" className="font-semibold text-brand-navy underline underline-offset-4">terms &amp; conditions</Link>.
                        How we handle your details is in our <Link href="/privacy" className="font-semibold text-brand-navy underline underline-offset-4">privacy policy</Link>.
                    </p>
                </div>
            </section>
        </div>
    );
}
