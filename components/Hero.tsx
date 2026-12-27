import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, Languages, Car, MessageCircle } from 'lucide-react';
import HomeHeroForm from './HomeHeroForm';

// "From" prices are the lowest approved per-route prices in lib/routesData.ts.
const ROUTES = [
    { label: 'Jeddah Airport → Makkah', href: '/routes/jeddah-airport-to-makkah', from: 'From SAR 300' },
    { label: 'Makkah → Madinah', href: '/routes/makkah-to-madinah', from: 'From SAR 400' },
    { label: 'Madinah → Makkah', href: '/routes/madinah-to-makkah', from: 'From SAR 400' },
    { label: 'Jeddah Airport → Madinah', href: '/routes/jeddah-airport-to-madinah', from: 'From SAR 400' },
    { label: 'Riyadh → Jeddah', href: '/routes/riyadh-to-jeddah', from: 'From SAR 1,500' },
    { label: 'Makkah → Taif', href: '/routes/makkah-to-taif', from: 'Return from SAR 500' },
];

const TRUST = [
    { icon: Car, text: 'Private car — never shared' },
    { icon: CreditCard, text: 'Card payments accepted' },
    { icon: Languages, text: 'English-speaking drivers available' },
];

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-brand-navy-dark text-white">
            {/* Background photo with a dark wash on the text side for legibility */}
            <div className="absolute inset-0" aria-hidden="true">
                <Image
                    src="/hero-slide-3.webp"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[70%_center] opacity-60 lg:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-navy-dark/80 via-brand-navy-dark/85 to-brand-navy-dark lg:bg-gradient-to-r lg:from-brand-navy-dark lg:via-brand-navy-dark/85 lg:to-brand-navy-dark/30" />
            </div>

            <div className="container relative px-4 pt-10 pb-28 md:pt-16 lg:pt-20 lg:pb-32">
                <div className="grid lg:grid-cols-[1fr_minmax(0,560px)] gap-8 lg:gap-12 items-center">
                    {/* Copy */}
                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">
                            Saudi Arabia · Bahrain · Qatar · UAE · Oman
                        </p>
                        <h1 className="mt-4 text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-display font-black tracking-tight">
                            Private Taxi &amp; Chauffeur Service{' '}
                            <span className="text-brand-gold">Across Saudi Arabia &amp; the GCC</span>
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
                            Umrah transfers, airport pickups and intercity rides in a private car, door to door. Get a quote for your
                            route and vehicle before you travel.
                        </p>

                        <ul className="mt-6 hidden lg:flex flex-col gap-3">
                            {TRUST.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-center gap-3 text-[15px] font-semibold text-white">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"><Icon className="h-4 w-4 text-brand-gold" aria-hidden="true" /></span>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        <a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer"
                            className="mt-6 hidden lg:inline-flex items-center gap-2 min-h-[44px] font-bold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                            <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                            WhatsApp +966 57 580 6733
                        </a>
                    </div>

                    {/* Booking card */}
                    <div id="quote" className="scroll-mt-24 rounded-3xl bg-white text-gray-900 p-4 sm:p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)]">
                        <h2 className="text-lg sm:text-xl font-black text-brand-navy">Where are you going?</h2>
                        <p className="mt-0.5 mb-4 text-sm text-gray-500">Tell us the trip. We reply with a price for your vehicle.</p>
                        <HomeHeroForm />
                    </div>
                </div>

                {/* Mobile / tablet trust row (desktop shows it beside the heading) */}
                <ul className="mt-6 lg:hidden grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm font-semibold">
                    {TRUST.map(({ icon: Icon, text }) => (
                        <li key={text} className="flex items-center gap-2 text-white">
                            <Icon className="h-4 w-4 text-brand-gold flex-none" aria-hidden="true" />{text}
                        </li>
                    ))}
                    <li>
                        <a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[36px] text-white underline underline-offset-4">
                            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />WhatsApp +966 57 580 6733
                        </a>
                    </li>
                </ul>

                {/* Popular routes with starting prices */}
                <div className="mt-8 lg:mt-12">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-300">Popular routes</h2>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
                        {ROUTES.map(r => (
                            <li key={r.href}>
                                <Link href={r.href}
                                    className="flex lg:flex-col items-center lg:items-start justify-between gap-1 h-full min-h-[52px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="text-sm font-bold text-white">{r.label}</span>
                                    <span className="text-xs font-semibold text-brand-gold whitespace-nowrap">{r.from}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 text-xs text-gray-400">Starting prices are for a Toyota Camry sedan. The final price depends on the vehicle, date and stops.</p>
                </div>
            </div>
        </section>
    );
}
