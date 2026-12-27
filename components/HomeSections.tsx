import Image from 'next/image';
import Link from 'next/link';
import { Plane, Route, Moon, Clock, Globe2, CreditCard, Languages, Car, MessageCircle, BadgeCheck } from 'lucide-react';

/* Prices: lowest approved per-route prices (lib/routesData.ts, commit 8796cae).
   Anything not approved stays "Get a quote". */

const WA = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

const SERVICES = [
    { icon: Plane, title: 'Airport transfers', text: 'Pickups and drop-offs at Jeddah, Madinah, Riyadh, Dammam and other Saudi airports.', href: '/services/airport-transfers' },
    { icon: Route, title: 'City to city', text: 'Makkah ↔ Madinah, Jeddah, Taif, Riyadh and long-distance trips in a private car.', href: '/services/intercity-taxi' },
    { icon: Moon, title: 'Umrah & Ziyarat', text: 'Transfers between Jeddah, Makkah and Madinah, plus Ziyarat visits in both cities.', href: '/services/umrah-taxi' },
    { icon: Clock, title: 'By the hour', text: 'A car and driver for several hours — meetings, shopping or a day of visits.', href: '/services/hourly-chauffeur' },
    { icon: Globe2, title: 'GCC cross-border', text: 'Trips to Bahrain, Qatar, the UAE and beyond, subject to route and vehicle permissions.', href: '/gcc-cross-border-taxi' },
];

const ROUTES = [
    { from: 'Jeddah Airport', to: 'Makkah', meta: 'About 1–1.5 hrs', price: 'SAR 300', note: 'Camry · GMC from SAR 450', href: '/routes/jeddah-airport-to-makkah', featured: true },
    { from: 'Makkah', to: 'Madinah', meta: 'About 435–450 km · 4–5 hrs', price: 'SAR 400', note: 'Camry · Staria 550 · GMC 1,000', href: '/routes/makkah-to-madinah', featured: true },
    { from: 'Madinah', to: 'Makkah', meta: 'About 435–450 km · 4–5 hrs', price: 'SAR 400', note: 'Camry · Staria 550 · GMC 1,000', href: '/routes/madinah-to-makkah' },
    { from: 'Jeddah Airport', to: 'Madinah', meta: 'Long-distance transfer', price: 'SAR 400', note: 'Camry · GMC from SAR 1,000', href: '/routes/jeddah-airport-to-madinah' },
    { from: 'Makkah', to: 'Ziyarat', meta: 'Visits around Makkah', price: 'SAR 250', note: 'Camry · GMC from SAR 450', href: '/services/makkah-ziyarat' },
    { from: 'Riyadh', to: 'Jeddah', meta: 'Full-day drive', price: 'SAR 1,500', note: 'Camry · GMC from SAR 2,500', href: '/routes/riyadh-to-jeddah' },
];

const FLEET = [
    { name: 'Toyota Camry', type: 'Sedan', seats: 'Up to 4 passengers', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry', from: 'From SAR 130' },
    { name: 'Hyundai Staria', type: 'Family van', seats: 'Up to 7 passengers', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria', from: 'Makkah ↔ Madinah from SAR 550' },
    { name: 'GMC Yukon', type: 'SUV', seats: 'Up to 7 passengers', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon', from: 'From SAR 250' },
    { name: 'Toyota Hiace', type: 'Group van', seats: 'Up to 11 passengers', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace', from: 'Get a quote' },
    { name: 'Toyota Coaster', type: 'Minibus', seats: 'Up to 17 passengers', img: '/toyota-coaster-minibus.webp', href: '/fleet/toyota-coaster', from: 'Get a quote' },
];

const STEPS = [
    { t: 'Send your trip', d: 'Use the quote form or WhatsApp. Share pickup, drop-off, date, time, passengers and luggage.' },
    { t: 'Get your price', d: 'We check the route and vehicle availability, then send a price for your trip.' },
    { t: 'Confirm and travel', d: 'Accept the quote to confirm. Driver and vehicle details are shared once assigned.' },
];

const TRUST = [
    { icon: Car, t: 'Private car, never shared', d: 'The vehicle is booked for you and your group only.' },
    { icon: BadgeCheck, t: 'Price before you travel', d: 'You see the quote first. Nothing is booked until you accept.' },
    { icon: CreditCard, t: 'Card payments accepted', d: 'Payment details are confirmed when you book.' },
    { icon: Languages, t: 'English-speaking drivers', d: 'Available on request — mention it when booking.' },
];

const h2 = 'text-3xl md:text-[2.6rem] font-display font-black text-brand-navy leading-[1.1] tracking-tight';
const kicker = 'text-xs font-black uppercase tracking-[0.22em] text-[#8A6A00]';

export default function HomeSections() {
    return (
        <>
            {/* ============================== SERVICES */}
            <section className="bg-white pt-14 pb-16 md:pt-20" aria-labelledby="home-services">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={kicker}>What we do</p>
                            <h2 id="home-services" className={`${h2} mt-3`}>Private transport for every part of your trip</h2>
                        </div>
                        <Link href="/services" className="font-bold text-brand-navy underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">All services →</Link>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {SERVICES.map(({ icon: Icon, title, text, href }) => (
                            <li key={href}>
                                <Link href={href} className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold-pale text-brand-navy"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                                    <h3 className="mt-5 text-lg font-black text-brand-navy">{title}</h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{text}</p>
                                    <span className="mt-4 text-sm font-bold text-brand-navy group-hover:underline underline-offset-4">Learn more →</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== ROUTES WITH PRICES */}
            <section className="bg-gray-50 py-16 md:py-20" aria-labelledby="home-routes">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="max-w-2xl">
                        <p className={kicker}>Popular routes</p>
                        <h2 id="home-routes" className={`${h2} mt-3`}>Starting prices on our most-booked routes</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            Prices are per vehicle, not per person. The final price depends on the vehicle, date and any extra stops, and is
                            confirmed before you travel.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {ROUTES.map(r => (
                            <li key={r.href} className={`flex flex-col rounded-2xl p-6 ${r.featured ? 'bg-brand-navy text-white' : 'bg-white border border-gray-200'}`}>
                                <h3 className={`text-xl font-black leading-tight ${r.featured ? 'text-white' : 'text-brand-navy'}`}>
                                    {r.from} <span aria-hidden="true" className="text-brand-gold">→</span><span className="sr-only"> to </span> {r.to}
                                </h3>
                                <p className={`mt-1 text-sm ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>{r.meta}</p>
                                <p className="mt-5 flex items-baseline gap-2">
                                    <span className={`text-xs font-bold uppercase tracking-wider ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>From</span>
                                    <span className={`text-3xl font-black ${r.featured ? 'text-brand-gold' : 'text-brand-navy'}`}>{r.price}</span>
                                </p>
                                <p className={`text-xs ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>{r.note}</p>
                                <div className="mt-6 grid grid-cols-2 gap-2">
                                    <a href={WA(`Hello Haram Taxi Service, I would like a quote for ${r.from} to ${r.to}.`)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#1FAF54] px-3 text-sm font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        WhatsApp
                                    </a>
                                    <Link href={r.href}
                                        className={`inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${r.featured ? 'bg-white text-brand-navy hover:bg-brand-gold' : 'border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white'}`}>
                                        Route details
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-x-6">
                        <Link href="/routes" className="font-bold text-brand-navy underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">See all routes →</Link>
                        <Link href="/pricing" className="font-bold text-brand-navy underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">Pricing guide →</Link>
                    </div>
                </div>
            </section>

            {/* ============================== FLEET */}
            <section className="bg-white py-16 md:py-20" aria-labelledby="home-fleet">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={kicker}>Vehicles</p>
                            <h2 id="home-fleet" className={`${h2} mt-3`}>Pick a vehicle for your group</h2>
                            <p className="mt-4 text-gray-600 leading-relaxed">From a sedan for two to a minibus for a full group. All vehicles are subject to availability on your date.</p>
                        </div>
                        <Link href="/fleet" className="font-bold text-brand-navy underline-offset-4 hover:underline min-h-[44px] inline-flex items-center">Compare all vehicles →</Link>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {FLEET.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="relative aspect-[4/3] bg-gray-100">
                                        <Image src={v.img} alt={`${v.name} ${v.type.toLowerCase()} for private transfers in Saudi Arabia`} fill
                                            sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#8A6A00]">{v.type}</p>
                                        <h3 className="mt-1 text-lg font-black text-brand-navy">{v.name}</h3>
                                        <p className="mt-1 text-sm text-gray-600">{v.seats}</p>
                                        <p className="mt-auto pt-4 text-sm font-bold text-brand-navy">{v.from}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== HOW IT WORKS + TRUST */}
            <section className="bg-brand-navy text-white py-16 md:py-20" aria-labelledby="home-how">
                <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-gold">How it works</p>
                        <h2 id="home-how" className="mt-3 text-3xl md:text-[2.6rem] font-display font-black leading-[1.1] tracking-tight">Book in three steps</h2>
                        <ol className="mt-8 space-y-6">
                            {STEPS.map((s, i) => (
                                <li key={s.t} className="flex gap-5">
                                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-gold font-black text-brand-navy">{i + 1}</span>
                                    <div>
                                        <h3 className="text-lg font-black">{s.t}</h3>
                                        <p className="mt-1 text-white/75 leading-relaxed">{s.d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#quote" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-brand-gold px-6 font-black text-brand-navy hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                Get a Quote
                            </a>
                            <a href={WA('Hello Haram Taxi Service, I would like a quote.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                <MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp +966 57 580 6733
                            </a>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-gold">Why book with us</p>
                        <h2 className="mt-3 text-3xl md:text-[2.6rem] font-display font-black leading-[1.1] tracking-tight">Clear, private and simple</h2>
                        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                            {TRUST.map(({ icon: Icon, t, d }) => (
                                <li key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                                    <Icon className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                                    <h3 className="mt-3 font-black">{t}</h3>
                                    <p className="mt-1 text-sm text-white/70 leading-relaxed">{d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
