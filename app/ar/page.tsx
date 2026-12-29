import type { Metadata } from 'next';
import ArHero from '@/components/ar/ArHero';
import ArHomeSections from '@/components/ar/ArHomeSections';
import { ArFAQ, ArGuides, ArLocations, ArMission, ArTips } from '@/components/ar/ArHomeExtras';
import { AR_FAQS } from '@/components/ar/arData';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';

export const dynamic = 'force-static';

const SITE = 'https://haramtaxiservice.com';
const TITLE = 'تاكسي وليموزين خاص مع سائق في السعودية ودول الخليج | تاكسي الحرم';
const DESCRIPTION = 'تاكسي خاص وسيارة مع سائق في السعودية ودول الخليج: توصيل العمرة، ومن مطار جدة إلى مكة، ومكة إلى المدينة. اطلب السعر قبل السفر عبر واتساب.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    keywords: [
        'تاكسي مكة', 'تاكسي المدينة المنورة', 'تاكسي من مطار جدة إلى مكة', 'تاكسي مكة المدينة', 'ليموزين جدة',
        'توصيل من جدة إلى مكة', 'سيارة مع سائق', 'تاكسي العمرة', 'توصيل مطار جدة', 'تاكسي الرياض', 'تاكسي خاص السعودية',
    ],
    alternates: {
        canonical: '/ar',
        languages: { en: '/', ar: '/ar', 'x-default': '/' },
    },
    openGraph: {
        title: TITLE,
        description: DESCRIPTION,
        url: `${SITE}/ar`,
        siteName: 'تاكسي الحرم — Haram Taxi Service',
        locale: 'ar_SA',
        alternateLocale: ['en_US'],
        type: 'website',
        images: DEFAULT_OG_IMAGES,
    },
    twitter: {
        card: 'summary_large_image',
        title: TITLE,
        description: DESCRIPTION,
    },
};

export default function ArabicHome() {
    const schema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebPage',
                '@id': `${SITE}/ar#webpage`,
                url: `${SITE}/ar`,
                name: TITLE,
                description: DESCRIPTION,
                inLanguage: 'ar',
                isPartOf: { '@type': 'WebSite', '@id': `${SITE}/#website`, url: SITE, name: 'Haram Taxi Service' },
                about: { '@id': `${SITE}/#organization` },
                speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] },
            },
            {
                '@type': 'TaxiService',
                '@id': `${SITE}/ar#service`,
                name: 'تاكسي خاص وسيارة مع سائق في السعودية ودول الخليج',
                inLanguage: 'ar',
                provider: { '@id': `${SITE}/#organization` },
                serviceType: ['توصيل المطار', 'تاكسي العمرة', 'التنقل بين المدن', 'سيارة مع سائق بالساعة', 'الرحلات إلى دول الخليج'],
                areaServed: ['المملكة العربية السعودية', 'البحرين', 'قطر', 'الإمارات العربية المتحدة', 'عُمان'],
                url: `${SITE}/ar`,
            },
            {
                '@type': 'FAQPage',
                '@id': `${SITE}/ar#faq`,
                inLanguage: 'ar',
                mainEntity: AR_FAQS.map(f => ({
                    '@type': 'Question',
                    name: f.question,
                    acceptedAnswer: { '@type': 'Answer', text: f.answer },
                })),
            },
        ],
    };

    return (
        <div className="bg-white min-h-screen selection:bg-brand-gold selection:text-brand-navy">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
            <ArHero />
            <ArHomeSections />
            <ArLocations />
            <ArFAQ />
            <div className="bg-white py-24 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4">
                    <ArTips />
                </div>
            </div>
            <ArMission />
            <ArGuides />
        </div>
    );
}
