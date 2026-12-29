import type { Metadata } from 'next';
import Link from 'next/link';

export const dynamic = 'force-static';

const URL = 'https://haramtaxiservice.com/privacy';
const EMAIL = 'booking@haramtaxiservice.com';
const PHONE_DISPLAY = '+966 57 580 6733';
const UPDATED = '29 December 2026';
const UPDATED_ISO = '2026-12-29';

const TITLE = 'Privacy Policy | Haram Taxi Service';
const DESCRIPTION =
    'How Haram Taxi Service collects and uses your details when you book a private transfer in Saudi Arabia: what we collect, why, who sees it, analytics tools and your choices.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    robots: { index: true, follow: true },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website' },
};

/* ------------------------------------------------------------------ data */

const GLANCE = [
    { k: 'What we collect', v: 'The trip and contact details you give us, plus basic website usage data.' },
    { k: 'Why', v: 'To quote, arrange and run your transfer, and to keep the website working well.' },
    { k: 'Who sees it', v: 'Our team, the driver doing your trip, and the services that host our website and send our emails.' },
    { k: 'What we never do', v: 'Sell your personal information, or take card numbers through this website.' },
    { k: 'Your choice', v: `Ask us to see, correct or delete your details at ${EMAIL}.` },
];

const SECTIONS = [
    { id: 'who', t: 'Who we are' },
    { id: 'collect', t: 'What we collect' },
    { id: 'use', t: 'How we use it' },
    { id: 'share', t: 'Who we share it with' },
    { id: 'analytics', t: 'Analytics and cookies' },
    { id: 'payments', t: 'Payments' },
    { id: 'keep', t: 'How long we keep it' },
    { id: 'security', t: 'Keeping it safe' },
    { id: 'rights', t: 'Your choices and rights' },
    { id: 'children', t: 'Children' },
    { id: 'changes', t: 'Changes to this policy' },
    { id: 'contact', t: 'Contact' },
];

const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${URL}#webpage`,
    url: URL,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: 'en',
    dateModified: UPDATED_ISO,
    publisher: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com', email: EMAIL },
};

/* ---------------------------------------------------------------- helpers */

const h2 = 'scroll-mt-28 font-display text-2xl sm:text-[1.7rem] text-gray-900';
const p = 'mt-4 leading-[1.75] text-gray-700';

function Num({ n }: { n: number }) {
    return <span className="mr-3 inline-block w-8 font-sans text-sm font-semibold tabular-nums text-brand-gold">{String(n).padStart(2, '0')}</span>;
}

/* ------------------------------------------------------------------ page */

export default function PrivacyPage() {
    return (
        <div className="bg-[#fbfaf7] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ── Header ── */}
            <header className="border-b border-gray-200">
                <div className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-14 lg:pt-12">
                    <nav aria-label="Breadcrumb" className="text-xs text-gray-500">
                        <Link href="/" className="hover:text-brand-navy">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-800">Privacy</span>
                    </nav>
                    <h1 className="mt-8 font-display text-4xl sm:text-5xl">Privacy policy</h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-gray-600">
                        What happens to the details you give us when you ask for a price or book a transfer — in plain language.
                    </p>
                    <p className="mt-4 text-sm text-gray-500">Last updated <time dateTime={UPDATED_ISO}>{UPDATED}</time></p>
                </div>
            </header>

            {/* ── At a glance ── */}
            <section aria-labelledby="glance" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
                <h2 id="glance" className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">At a glance</h2>
                <dl className="mt-4 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white">
                    {GLANCE.map(g => (
                        <div key={g.k} className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-6">
                            <dt className="font-semibold">{g.k}</dt>
                            <dd className="text-gray-700">{g.v}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            {/* ── Body with sticky contents ── */}
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[14rem_1fr] lg:px-8">
                <aside className="lg:sticky lg:top-28 lg:self-start">
                    <nav aria-label="On this page">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">On this page</p>
                        <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm lg:block lg:space-y-1.5">
                            {SECTIONS.map((s, i) => (
                                <li key={s.id}>
                                    <a href={`#${s.id}`} className="inline-flex min-h-[32px] items-center text-gray-600 hover:text-brand-navy">
                                        <span className="mr-2 text-xs tabular-nums text-gray-400">{i + 1}.</span>{s.t}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </aside>

                <article className="min-w-0 max-w-3xl space-y-14">
                    <section>
                        <h2 id="who" className={h2}><Num n={1} />Who we are</h2>
                        <p className={p}>
                            Haram Taxi Service arranges private transfers with a driver in Saudi Arabia, including airport transfers, Umrah and Ziyarat
                            trips and intercity journeys. This policy covers this website (haramtaxiservice.com) and the bookings and messages we receive
                            through it, by email, by phone and on WhatsApp. &quot;We&quot; and &quot;us&quot; mean Haram Taxi Service.
                        </p>
                    </section>

                    <section>
                        <h2 id="collect" className={h2}><Num n={2} />What we collect</h2>
                        <h3 className="mt-6 font-semibold">Details you give us</h3>
                        <p className={p}>When you use the booking form, a quote form, email, phone or WhatsApp, you may give us:</p>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
                            <li>your name, phone or WhatsApp number and email address;</li>
                            <li>trip details: pickup and drop-off places, date and time, number of passengers and suitcases, preferred vehicle, return trip;</li>
                            <li>anything you add yourself, such as a flight number, hotel name or a special request;</li>
                            <li>for company bookings, the company details you want on an invoice or receipt.</li>
                        </ul>
                        <p className={p}>
                            Quote forms on our pages open WhatsApp with your message filled in. A copy of that message is also emailed to our team so
                            your request is not lost if it is never sent in WhatsApp.
                        </p>

                        <h3 className="mt-8 font-semibold">Details collected automatically</h3>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
                            <li>
                                <strong>Where a booking or enquiry came from:</strong> the page you were on, the first page of your visit, the website that
                                sent you (for example google.com) and any campaign tag in the link. We store this with website bookings and when you tap a
                                WhatsApp, call or quote button. It does not include your name or contact details.
                            </li>
                            <li><strong>Website usage data</strong> collected by the analytics tools described in section 5.</li>
                            <li><strong>Technical data</strong> such as IP address and browser type, which our hosting provider processes to deliver and protect the website.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 id="use" className={h2}><Num n={3} />How we use it</h2>
                        <ul className="mt-4 space-y-3 text-gray-700">
                            {[
                                ['To quote and arrange your trip', 'pricing the journey, choosing a vehicle and confirming the booking with you.'],
                                ['To run the trip', 'giving the driver what they need to pick you up and take you to the right place.'],
                                ['To keep you informed', 'emails such as your request copy, quotation, booking confirmation, changes, a reminder before pickup, and invoices or receipts you ask for.'],
                                ['To answer you', 'replying to questions and handling changes or problems.'],
                                ['To run our business', 'keeping booking and payment records and meeting legal and accounting obligations.'],
                                ['To improve the website', 'understanding which pages are useful and where people get stuck.'],
                            ].map(([k, v]) => (
                                <li key={k} className="grid grid-cols-1 gap-1 border-l-2 border-brand-gold/60 pl-4 sm:grid-cols-[13rem_1fr] sm:gap-4">
                                    <strong className="text-gray-900">{k}</strong>
                                    <span>{v}</span>
                                </li>
                            ))}
                        </ul>
                        <p className={p}>We do not send marketing newsletters. Emails we send are about an enquiry or booking you made.</p>
                    </section>

                    <section>
                        <h2 id="share" className={h2}><Num n={4} />Who we share it with</h2>
                        <p className={p}><strong>We do not sell your personal information.</strong> We share it only where needed:</p>
                        <ul className="mt-4 space-y-4 text-gray-700">
                            <li><strong>Your driver</strong> — your name, phone number, pickup and drop-off details and relevant notes, so the trip can happen.</li>
                            <li>
                                <strong>Services that run our website and email</strong> — Cloudflare (website hosting), Supabase (booking database), Resend
                                (sending our emails and receiving mail sent to our address) and Google (our team&apos;s email inbox). They process data on our behalf.
                            </li>
                            <li>
                                <strong>WhatsApp</strong> — if you message us on WhatsApp, that conversation is handled by WhatsApp (Meta) under its own privacy
                                policy.
                            </li>
                            <li><strong>Analytics providers</strong> — see section 5.</li>
                            <li><strong>Authorities</strong> — when Saudi law or a lawful request requires it.</li>
                        </ul>
                        <p className={p}>Some of these providers may process data outside Saudi Arabia.</p>
                    </section>

                    <section>
                        <h2 id="analytics" className={h2}><Num n={5} />Analytics and cookies</h2>
                        <p className={p}>We use these tools to understand how the website is used:</p>
                        <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white">
                            {[
                                ['Google Analytics', 'Pages visited, how long, device type and approximate location. Uses cookies.'],
                                ['Microsoft Clarity', 'How visitors scroll and click, including session recordings and heatmaps, to find design problems. Uses cookies.'],
                                ['Ahrefs Analytics', 'Page views and traffic sources.'],
                                ['Our own source tracking', 'Page and referring site for bookings and button taps (section 2). Visit details sit in your browser’s session storage until you close the tab; only the page and source are saved with a booking or button tap. No cookies.'],
                            ].map(([k, v], i) => (
                                <div key={k} className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6 ${i ? 'border-t border-gray-100' : ''}`}>
                                    <span className="font-semibold">{k}</span>
                                    <span className="text-gray-700">{v}</span>
                                </div>
                            ))}
                        </div>
                        <p className={p}>
                            You can block or delete cookies in your browser settings, and use your browser&apos;s privacy or tracking-protection features to
                            limit analytics. The website still works if you do.
                        </p>
                    </section>

                    <section>
                        <h2 id="payments" className={h2}><Num n={6} />Payments</h2>
                        <p className={p}>
                            You can pay by cash, bank transfer or card. This website does not ask for or store card numbers. When you pay by card, online or
                            on a POS machine, the card details are handled by the payment provider, not by us. We keep a record of payments we receive —
                            amount, date, method and VAT — for our accounts and for your invoice or receipt.
                        </p>
                    </section>

                    <section>
                        <h2 id="keep" className={h2}><Num n={7} />How long we keep it</h2>
                        <p className={p}>
                            We keep booking and payment records for as long as we need them to provide the service, deal with any questions about a trip,
                            and meet accounting and legal obligations. Analytics data is kept according to each provider&apos;s settings. If you ask us to
                            delete your details, we will do so unless we are required to keep them.
                        </p>
                    </section>

                    <section>
                        <h2 id="security" className={h2}><Num n={8} />Keeping it safe</h2>
                        <p className={p}>
                            The website is served over an encrypted connection (HTTPS). Booking data is stored in a database that the public cannot read, and
                            only our team can sign in to see bookings. No system is perfectly secure, so we cannot promise absolute security, but we limit
                            who can access your details to the people who need them.
                        </p>
                    </section>

                    <section>
                        <h2 id="rights" className={h2}><Num n={9} />Your choices and rights</h2>
                        <p className={p}>Subject to applicable law, including Saudi Arabia&apos;s Personal Data Protection Law, you can ask us to:</p>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
                            <li>tell you what personal information we hold about you and give you a copy;</li>
                            <li>correct details that are wrong or incomplete;</li>
                            <li>delete your details, where we are not required to keep them;</li>
                            <li>stop using your details for a particular purpose.</li>
                        </ul>
                        <p className={p}>
                            Email <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Privacy request')}`} className="font-semibold text-brand-navy underline underline-offset-4">{EMAIL}</a> with
                            &quot;Privacy request&quot; in the subject and, if you have one, your booking reference. We may ask you to confirm it is really you
                            before we act on the request.
                        </p>
                    </section>

                    <section>
                        <h2 id="children" className={h2}><Num n={10} />Children</h2>
                        <p className={p}>
                            Bookings are made by adults. Children travel with their families, and we only receive the details about them that a parent or
                            guardian chooses to give us, such as the number of passengers or a child seat request.
                        </p>
                    </section>

                    <section>
                        <h2 id="changes" className={h2}><Num n={11} />Changes to this policy</h2>
                        <p className={p}>
                            If the way we handle information changes, we will update this page and the &quot;last updated&quot; date at the top.
                        </p>
                    </section>

                    <section className="rounded-2xl bg-[#0a1428] p-6 text-white sm:p-8">
                        <h2 id="contact" className="scroll-mt-28 font-display text-2xl"><span className="mr-3 text-sm font-semibold text-brand-gold">12</span>Contact</h2>
                        <p className="mt-3 leading-relaxed text-white/75">Questions about this policy or your details:</p>
                        <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Email</dt>
                                <dd className="mt-1"><a href={`mailto:${EMAIL}`} className="font-semibold underline decoration-brand-gold underline-offset-4">{EMAIL}</a></dd>
                            </div>
                            <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">WhatsApp / phone</dt>
                                <dd className="mt-1"><a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer" className="font-semibold underline decoration-brand-gold underline-offset-4">{PHONE_DISPLAY}</a></dd>
                            </div>
                        </dl>
                    </section>

                    <nav aria-label="Related pages" className="flex flex-wrap gap-x-8 gap-y-3 border-t border-gray-200 pt-8 text-sm font-semibold">
                        <Link href="/terms" className="text-brand-navy hover:underline">Terms &amp; conditions →</Link>
                        <Link href="/contact" className="text-brand-navy hover:underline">Contact →</Link>
                        <Link href="/about" className="text-brand-navy hover:underline">About us →</Link>
                    </nav>
                </article>
            </div>
        </div>
    );
}
