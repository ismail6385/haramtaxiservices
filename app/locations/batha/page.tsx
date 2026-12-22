import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BookingForm from '@/components/BookingForm';
import { Suspense } from 'react';
import { MapPin, Phone, Clock, Shield, Globe, Car, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import NearbyCities from '@/components/NearbyCities';
import BorderCrossingTips from '@/components/BorderCrossingTips';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HeroBookingForm from '@/components/HeroBookingForm';

export const metadata: Metadata = {
    alternates: {
        canonical: 'https://haramtaxiservice.com/locations/batha',
    },
    title: 'Taxi Service in Batha | UAE Border Crossing Transfer',
    description: 'Premier taxi service in Batha. Long-distance transfers to UAE border, visa run trips, and rides from Riyadh & Al Ahsa.',
    keywords: ['taxi Batha', 'Batha border taxi', 'taxi to UAE border', 'Riyadh to Batha taxi', 'Saudi UAE border taxi'],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'Taxi Service in Batha | Saudi-UAE Border',
        description: 'Reliable border transport. Connecting Riyadh and the Kingdom to the Batha Land Port.',
        url: 'https://haramtaxiservice.com/locations/batha',
        type: 'website',
    },
};

export default function BathaLocationPage() {
    const services = [
        {
            name: 'UAE Border Transfer',
            description: 'Direct taxi service to the Batha border crossing for travel into the United Arab Emirates.',
            icon: Globe,
            href: '/services/uae-border-taxi'
        },
        {
            name: 'Riyadh Connection',
            description: 'Comfortable long-distance sedans for the 500km+ journey from Riyadh to the border.',
            icon: MapPin,
            href: '/services/riyadh-taxi'
        },
        {
            name: 'Al Ahsa Trip',
            description: 'Regular shuttle services connecting Hofuf/Al Ahsa to the Batha border post.',
            icon: Car,
            href: '/services/al-ahsa-taxi'
        },
        {
            name: 'Visa Run Service',
            description: 'Specialized round-trip packages for visa renewal runs at the UAE border.',
            icon: Clock,
            href: '/services/visa-run-taxi'
        }
    ];

    const faqs = [
        {
            question: "How far is Batha from Riyadh?",
            answer: "Batha is approximately 500km southeast of Riyadh. The drive takes about 4.5 to 5 hours on the highway."
        },
        {
            question: "Do you cross into the UAE?",
            answer: "We provide transport to the Saudi passport control at Batha. You will need to cross the border zone to reach the UAE side (Al Ghuwaifat)."
        },
        {
            question: "Is it safe to travel at night?",
            answer: "Yes, the highway is well-maintained, but we recommend our experienced drivers for night travel due to the long desert stretches."
        },
        {
            question: "How much is a taxi from Riyadh to Batha?",
            answer: "Prices generally start from Get Quote for a private car due to the long distance and return trip logistics."
        }
    ];

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "TaxiService"],
        "name": "Haram Taxi Service Batha",
        "image": "https://haramtaxiservice.com/logo.png",
        "telephone": "+966575806733",
        "email": "booking@haramtaxiservice.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Batha Border Road",
            "addressLocality": "Batha",
            "postalCode": "31961",
            "addressCountry": "SA"
        },
        "url": "https://haramtaxiservice.com/locations/batha",
        "priceRange": "$$"
    };

    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <div className="bg-purple-50 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            {/* Breadcrumbs */}
            <div className="bg-purple-100 py-4 border-b border-purple-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-purple-900/60">
                    <Link href="/" className="hover:text-purple-700">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/locations" className="hover:text-purple-700">Locations</Link>
                    <span className="mx-2">/</span>
                    <span className="font-semibold text-purple-900">Batha</span>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center">
                <div className="absolute inset-0 bg-purple-900/50 z-10"></div>
                {/* Fallback color/image */}
                <div className="absolute inset-0 bg-purple-800 z-0">
                    <Image
                        src="/batha-desert.webp"
                        alt="Taxi on Highway to Batha UAE Border"
                        width={1200}
                        height={500}
                        className="w-full h-full object-cover"
                        sizes="100vw"
                        priority
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-3xl text-white">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 rounded-full mb-6 animate-fade-in border border-purple-400/50">
                            <Globe className="w-4 h-4 text-white" />
                            <span className="text-sm font-semibold uppercase tracking-wide">Gateway to UAE</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Batha Border Taxi
                        </h1>
                        <p className="text-xl md:text-2xl opacity-95 mb-8 leading-relaxed font-light text-purple-50">
                            Long-distance executive travel to the UAE border. Safe, comfortable, and reliable.
                        </p>

                        <div className="flex flex-wrap gap-4">
                                    <a href="https://wa.me/966575806733?text=Hello%20Haram%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20ride%20in%20Batha." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                        <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg w-full sm:w-auto shadow-lg hover:scale-105 transition-transform flex items-center justify-center">
                                            <MessageCircle className="w-5 h-5 mr-2" />
                                            Book via WhatsApp
                                        </Button>
                                    </a>
                                </div>
                        <HeroBookingForm className="mt-8" defaultPickup="Batha" />
                    </div>
                </div>
            </section>

            {/* AI Overview Block */}
            <section className="py-12 bg-white border-b border-purple-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">How much does a taxi to Batha Border cost?</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        From Riyadh, private taxi fares to Batha start around <span className="font-bold text-purple-700">Get Quote</span>.
                        Trips from Al Ahsa generally cost <span className="font-bold text-purple-700">Get Quote</span>.
                        Visa run waiting services usually add <span className="font-bold text-purple-700">Get Quote</span> per hour.
                        <span className="block text-sm text-gray-400 mt-2">Prices depend on vehicle class and waiting time.</span>
                    </p>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12">

                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-16">

                            {/* Why Choose Us */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                                    <Shield className="w-8 h-8 text-purple-600" />
                                    Why Haram Taxi Batha?
                                </h2>
                                <ul className="grid sm:grid-cols-2 gap-6 list-none">
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Highway Safety</h3>
                                            <p className="text-sm text-gray-600">Our cars are maintained for long desert highways, ensuring a breakdown-free journey.</p>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                                            <Clock className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Visa Run Experts</h3>
                                            <p className="text-sm text-gray-600">We understand the visa renewal process and provide waiting services at the border.</p>
                                        </div>
                                    </li>
                                </ul>
                            </div>

                            {/* Services List */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-8">Service Details</h2>
                                <div className="space-y-4">
                                    {services.map((service, index) => (
                                        <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                                                <service.icon className="w-6 h-6 text-purple-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                                                <p className="text-gray-600 mb-3">{service.description}</p>
                                                {service.href && (
                                                    <Link href={service.href} className="text-purple-600 font-semibold text-sm hover:underline flex items-center gap-1">
                                                        Booking Info <ArrowRight className="w-3 h-3" />
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <BorderCrossingTips borderName="Batha" targetCountry="UAE" />

                            {/* FAQs */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Batha Border FAQs</h2>
                                <div className="space-y-4">
                                    {faqs.map((faq, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200">
                                            <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                                            <p className="text-gray-600">{faq.answer}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* EEAT Section */}
                            <div className="bg-purple-50 p-8 rounded-2xl border border-purple-100">
                                <h3 className="text-xl font-bold text-purple-900 mb-4">Long-Distance Reliability</h3>
                                <p className="text-purple-800 mb-4">
                                    With over a decade of experience on Saudi highways, Haram Taxi is the preferred choice for cross-country border runs. We prioritize passenger comfort and safety on the 500km journey to Batha.
                                </p>
                                <div className="flex gap-4 text-sm font-semibold text-purple-700">
                                    <span>âœ“ GPS Tracking</span>
                                    <span>âœ“ 24/7 Support</span>
                                    <span>âœ“ Comfortable Sedans</span>
                                </div>
                            </div>

                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            {/* Booking Widget */}
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
                                <div className="bg-purple-600 p-6 text-white">
                                    <h3 className="text-xl font-bold flex items-center gap-2">
                                        <Clock className="w-5 h-5" /> Quick Booking
                                    </h3>
                                    <p className="text-sm opacity-90 mt-1">UAE Border Rides</p>
                                </div>
                                <div className="p-6">
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">Book Your Ride</h3>
                                    <p className="text-sm text-gray-600 mb-4">Chat with us on WhatsApp for instant booking.</p>
                                    <a href="https://wa.me/966575806733?text=Hello%20Haram%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20ride%20in%20Batha." target="_blank" rel="noopener noreferrer" className="block w-full">
                                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white font-bold h-12">
                                            <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Booking
                                        </Button>
                                    </a>
                                </div>
                                </div>
                            </div>

                            {/* Local Info */}
                            <div className="bg-white rounded-2xl p-6 border border-gray-200">
                                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-purple-600" /> Key Locations
                                </h3>
                                <ul className="space-y-3 text-sm text-gray-700">
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div> Batha Land Port</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div> Border Rest Area</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div> Immigration Offices</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-purple-600 rounded-full"></div> Highway 10 Junction</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nearby Cities Component */}
            <div className="container mx-auto px-4 pb-20">
                <NearbyCities currentCity="Batha" />
            </div>

            {/* Final CTA */}
            <section className="py-20 bg-gray-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">Traveling to the UAE?</h2>
                    <p className="text-xl text-gray-400 mb-8">
                        Trust us for the long journey to the Emirates border.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/booking">
                            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-10 py-6 text-lg font-bold">
                                Book Now
                            </Button>
                        </Link>
                        <a href="https://wa.me/966575806733">
                            <Button size="lg" variant="outline" className="border-gray-600 text-white hover:bg-gray-800 px-10 py-6 text-lg">
                                WhatsApp Booking
                            </Button>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}

