import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ChevronRight, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import { serviceCategories, getServicesByCategory, orderedCategories } from '@/lib/serviceCategories';
import HeroBookingForm from '@/components/HeroBookingForm';

const BASE = 'https://haramtaxiservice.com';

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
    return serviceCategories.map(c => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { category } = await params;
    const cat = serviceCategories.find(c => c.slug === category);
    if (!cat) return {};
    const url = `${BASE}/services/category/${cat.slug}`;
    return {
        title: cat.metaTitle,
        description: cat.metaDescription,
        alternates: { canonical: url },
        openGraph: { title: cat.metaTitle, description: cat.metaDescription, url, images: DEFAULT_OG_IMAGES },
    };
}

export default async function ServiceCategoryPage({ params }: Props) {
    const { category } = await params;
    const cat = serviceCategories.find(c => c.slug === category);
    if (!cat) notFound();

    const services = getServicesByCategory()[cat.slug];
    const others = orderedCategories().filter(c => c.slug !== cat.slug);
    const Icon = cat.icon;
    const whatsapp = `https://wa.me/966575806733?text=${encodeURIComponent(`Assalamu Alaikum, I need a quote for ${cat.label}.`)}`;

    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: cat.faqs.map(f => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
    };

    const listJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: cat.h1,
        numberOfItems: services.length,
        itemListElement: services.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            url: `${BASE}/services/${s.slug}`,
            name: s.title.split('|')[0].trim(),
        })),
    };

    return (
        <div className="bg-white min-h-screen">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }} />

            {/* Hero */}
            <div className="bg-brand-navy text-white py-12 md:py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1 text-sm text-white/70 mb-6">
                        <Link href="/" className="hover:text-brand-gold">Home</Link>
                        <ChevronRight className="w-3.5 h-3.5" />
                        <Link href="/services" className="hover:text-brand-gold">Services</Link>
                        <ChevronRight className="w-3.5 h-3.5" />
                        <span className="text-white">{cat.label}</span>
                    </nav>
                    <div className={`w-14 h-14 ${cat.color} rounded-2xl flex items-center justify-center mx-auto mb-5 ring-4 ring-white/10`}>
                        <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h1 className="text-fluid-h1 font-bold mb-4 font-display">{cat.h1}</h1>
                    <p className="text-xl opacity-90 max-w-2xl mx-auto font-light mb-8">{cat.description}</p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                            <Button size="lg" className="bg-brand-gold text-brand-navy hover:bg-brand-gold/90 font-bold gap-2">
                                <MessageCircle className="w-5 h-5" /> Get a Quote on WhatsApp
                            </Button>
                        </a>
                        <Link href="/booking">
                            <Button size="lg" variant="outline" className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:text-white">
                                Book Online
                            </Button>
                        </Link>
                    </div>
                    {cat.slug === 'intercity-gcc-border' && (
                        <p className="mt-6 text-sm text-white/80">
                            Planning a trip to Bahrain, Qatar, the UAE, Kuwait or Oman?{' '}
                            <Link href="/gcc-cross-border-taxi" className="text-brand-gold underline">See every cross-border route with distances and prices</Link>
                        </p>
                    )}
                    <HeroBookingForm className="mt-8" />
                </div>
            </div>

            {/* Intro */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-4 text-lg text-gray-700 leading-relaxed">
                {cat.intro.map((p, i) => <p key={i}>{p}</p>)}
            </div>

            {/* Services in this category */}
            <div className="bg-gray-50 border-t border-gray-200 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold font-display text-gray-900 mb-2 text-center">{cat.label} Services</h2>
                    <p className="text-gray-600 text-center mb-10">{services.length} services in this category</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {services.map(service => (
                            <Card key={service.slug} className={`bg-white hover:shadow-xl transition-all duration-300 border ${cat.borderColor} group flex flex-col`}>
                                <CardHeader>
                                    <CardTitle className="text-lg font-bold font-display text-gray-900 line-clamp-2 min-h-[3rem]">
                                        {service.title.split('|')[0].trim()}
                                    </CardTitle>
                                    <CardDescription className="line-clamp-3 mt-1 text-gray-600 text-sm">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <ul className="space-y-1.5 text-sm text-gray-600">
                                        {service.features.slice(0, 3).map((feature, idx) => (
                                            <li key={idx} className="flex items-center gap-2">
                                                <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cat.color}`} />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/services/${service.slug}`} className="w-full">
                                        <Button className={`w-full ${cat.color} hover:opacity-90 text-white`}>
                                            View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* FAQs */}
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
                <h2 className="text-3xl font-bold font-display text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {cat.faqs.map(f => (
                        <div key={f.question} className="rounded-xl border border-gray-200 p-5">
                            <h3 className="font-bold text-gray-900 mb-2">{f.question}</h3>
                            <p className="text-gray-600 leading-relaxed">{f.answer}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Other categories */}
            <div className="bg-gray-50 border-t border-gray-200 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold font-display text-gray-900 mb-8 text-center">Other Service Categories</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                        {others.map(o => {
                            const OIcon = o.icon;
                            return (
                                <Link key={o.slug} href={`/services/category/${o.slug}`}
                                    className={`group rounded-2xl border ${o.borderColor} ${o.lightColor} p-5 hover:shadow-md transition-all`}>
                                    <div className={`w-10 h-10 ${o.color} rounded-lg flex items-center justify-center mb-3`}>
                                        <OIcon className="w-5 h-5 text-white" />
                                    </div>
                                    <span className={`font-bold ${o.textColor} group-hover:underline`}>{o.label}</span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
