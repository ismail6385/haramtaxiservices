import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import BookingForm from '@/components/BookingForm';
import { Suspense } from 'react';
import { MapPin, Phone, Clock, Shield, Tractor, Castle, ArrowRight, Building, MessageCircle } from 'lucide-react';
import NearbyCities from '@/components/NearbyCities';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import HeroBookingForm from '@/components/HeroBookingForm';

export const metadata: Metadata = {
    alternates: {
        canonical: 'https://haramtaxiservice.com/locations/kharj',
    },
    title: 'Taxi Service in Al Kharj | Industrial City & Tourism',
    description: 'Trusted taxi service in Al Kharj. Transfers to Al Kharj Industrial City, Prince Sattam University, and Riyadh. 24/7 service.',
    keywords: ['taxi Al Kharj', 'Al Kharj industrial city taxi', 'taxi to Riyadh from Kharj', 'Al Kharj palaces taxi', 'Prince Sattam University taxi'],
    openGraph: {
        images: DEFAULT_OG_IMAGES,
        title: 'Taxi Service in Al Kharj | Industry & History',
        description: 'Reliable transport in Al Kharj. Connecting the Industrial City, University, and historic palaces to Riyadh.',
        url: 'https://haramtaxiservice.com/locations/kharj',
        type: 'website',
    },
};

export default function KharjLocationPage() {
    const services = [
        {
            name: 'Al Kharj Industrial City',
            description: 'Corporate transport to factories and businesses in the Industrial City zones 1 & 2.',
            icon: Building,
            href: '/services/kharj-industrial-taxi'
        },
        {
            name: 'Riyadh Transfer',
            description: 'Fast and direct taxi service to Riyadh city center or King Khalid Airport (approx. 1 hour).',
            icon: ArrowRight,
            href: '/services/riyadh-taxi'
        },
        {
            name: 'Prince Sattam University',
            description: 'Daily and on-demand rides for students and faculty of Prince Sattam bin Abdulaziz University.',
            icon: Building,
            href: '/services/university-taxi'
        },
        {
            name: 'Historical Tour',
            description: 'Visits to King Abdulaziz Palace and the famous Al Kharj water towers and farms.',
            icon: Castle,
            href: '/services/historical-taxi'
        }
    ];

    const faqs = [
        {
            question: "How far is Al Kharj from Riyadh?",
            answer: "Al Kharj is about 80km south of Riyadh. The drive typically takes a estimated time on the highway."
        },
        {
            question: "Do you serve the Industrial City?",
            answer: "Yes, we providing pick-up and drop-off services for shift workers and executives in Al Kharj Industrial City."
        },
        {
            question: "Can I book a monthly ride for university?",
            answer: "Absolutely. We offer discounted monthly packages for Prince Sattam University students and staff."
        },
        {
            question: "Is there a train station in Al Kharj?",
            answer: "Yes, and we provide transfers to and from the Al Kharj SAR Railway Station for connections to Riyadh and Dammam."
        }
    ];

    const localBusinessSchema = {
        "@context": "https://schema.org",
        "@type": ["LocalBusiness", "TaxiService"],
        "name": "Haram Taxi Service Al Kharj",
        "image": "https://haramtaxiservice.com/logo.png",
        "telephone": "+966575806733",
        "email": "booking@haramtaxiservice.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "King Abdullah Road",
            "addressLocality": "Al Kharj",
            "postalCode": "16278",
            "addressCountry": "SA"
        },
        "url": "https://haramtaxiservice.com/locations/kharj",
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
        <div className="bg-lime-50 min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

            {/* Breadcrumbs */}
            <div className="bg-lime-100 py-4 border-b border-lime-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-lime-900/60">
                    <Link href="/" className="hover:text-lime-700">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/locations" className="hover:text-lime-700">Locations</Link>
                    <span className="mx-2">/</span>
                    <span className="font-semibold text-lime-900">Al Kharj</span>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative h-[600px] flex items-center">
                <div className="absolute inset-0 bg-lime-900/50 z-10"></div>
                {/* Fallback color/image */}
                <div className="absolute inset-0 bg-lime-800 z-0">
                    <Image
                        src="/kharj-palace.webp"
                        alt="Taxi Service in Al Kharj and Farms"
                        width={1200}
                        height={500}
                        className="w-full h-full object-cover"
                        sizes="100vw"
                        priority
                    />
                </div>

                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-3xl text-white">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-lime-600 rounded-full mb-6 animate-fade-in border border-lime-400/50">
                            <Tractor className="w-4 h-4 text-white" />
                            <span className="text-sm font-semibold uppercase tracking-wide">Green Oasis</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            Al Kharj Taxi Service
                        </h1>
                        <p className="text-xl md:text-2xl opacity-95 mb-8 leading-relaxed font-light text-lime-50">
                            Your reliable partner for Industrial City commutes and trips to Riyadh.
                        </p>

                        <div className="flex flex-wrap gap-4">
                                    <a href="https://wa.me/966575806733?text=Hello%20Haram%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20ride%20in%20Kharj." target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                                        <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-6 text-lg w-full sm:w-auto shadow-lg hover:scale-105 transition-transform flex items-center justify-center">
                                            <MessageCircle className="w-5 h-5 mr-2" />
                                            Book via WhatsApp
                                        </Button>
                                    </a>
                                </div>
                        <HeroBookingForm className="mt-8" defaultPickup="Kharj" />
                    </div>
                </div>
            </section>

            {/* AI Overview Block */}
            <section className="py-12 bg-white border-b border-lime-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">How much does a taxi cost in Al Kharj?</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Local city rides are affordable, usually <span className="font-bold text-lime-700">Get Quote</span>.
                        Trips to Riyadh Airport cost around <span className="font-bold text-lime-700">Get Quote</span>.
                        Private transfers to Riyadh city center start from <span className="font-bold text-lime-700">Get Quote</span>.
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
                                    <Shield className="w-8 h-8 text-lime-600" />
                                    Why Haram Taxi Kharj?
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center shrink-0">
                                            <Building className="w-5 h-5 text-lime-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Industrial Access</h3>
                                            <p className="text-sm text-gray-600">We have permits and knowledge for efficient pickup/dropoff in the industrial zones.</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center shrink-0">
                                            <Clock className="w-5 h-5 text-lime-600" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">Riyadh Commutes</h3>
                                            <p className="text-sm text-gray-600">Daily scheduled shuttles or private cars for those working in the capital.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Services List */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-8">Kharj Taxi Services</h2>
                                <div className="space-y-4">
                                    {services.map((service, index) => (
                                        <div key={index} className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                            <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center shrink-0">
                                                <service.icon className="w-6 h-6 text-lime-600" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                                                <p className="text-gray-600 mb-3">{service.description}</p>
                                                {service.href && (
                                                    <Link href={service.href} className="text-lime-600 font-semibold text-sm hover:underline flex items-center gap-1">
                                                        {service.name} Details <ArrowRight className="w-3 h-3" />
                                                    </Link>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* FAQs */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Al Kharj FAQs</h2>
                                <div className="space-y-4">
                                    {faqs.map((faq, idx) => (
                                        <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200">
                                            <h3 className="font-bold text-gray-900 mb-2">{faq.question}</h3>
                                            <p className="text-gray-600">{faq.answer}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Sidebar */}
                        <div className="space-y-8">
                            {/* Booking Widget */}
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden sticky top-24">
                                <div className="bg-lime-600 p-6 text-white">
                                    <h3 className="text-xl font-bold flex items-center gap-2">
                                        <Clock className="w-5 h-5" /> Quick Booking
                                    </h3>
                                    <p className="text-sm opacity-90 mt-1">Industrial & City Rides</p>
                                </div>
                                <div className="p-6">
                                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 text-center">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">Book Your Ride</h3>
                                    <p className="text-sm text-gray-600 mb-4">Chat with us on WhatsApp for instant booking.</p>
                                    <a href="https://wa.me/966575806733?text=Hello%20Haram%20Taxi%20Service%2C%20I%20would%20like%20to%20book%20a%20ride%20in%20Kharj." target="_blank" rel="noopener noreferrer" className="block w-full">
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
                                    <MapPin className="w-5 h-5 text-lime-600" /> Key Landmarks
                                </h3>
                                <ul className="space-y-3 text-sm text-gray-700">
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-600 rounded-full"></div> King Abdulaziz Historical Palace</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-600 rounded-full"></div> Al Kharj Water Tower</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-600 rounded-full"></div> Prince Sattam University</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-600 rounded-full"></div> Industrial City Zone 1</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-lime-600 rounded-full"></div> SAR Railway Station</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Nearby Cities Component */}
            <div className="container mx-auto px-4 pb-20">
                <NearbyCities currentCity="Al Kharj" />
            </div>

            {/* Final CTA */}
            <section className="py-20 bg-gray-900 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">Commuting to Riyadh?</h2>
                    <p className="text-xl text-gray-400 mb-8">
                        Skip the driving stress. Relax in our comfortable sedans.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/booking">
                            <Button size="lg" className="bg-lime-600 hover:bg-lime-700 text-white px-10 py-6 text-lg font-bold">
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



