import { MetadataRoute } from 'next'
import { routesData } from '@/lib/routesData'
import { servicesData } from '@/lib/servicesData'
import { serviceCategories } from '@/lib/serviceCategories'
import { blogData } from '@/lib/blogData'
// Generated at build time by scripts/generate-sitemap-pages.mjs. Don't read
// app/ with fs here: that folder doesn't exist on Cloudflare Workers, which
// silently dropped every location and fleet page from the sitemap.
import { locationsPages, fleetPages, toolsPages } from '@/lib/sitemapPages.generated'

// Keep in sync with the city list in app/tools/prayer-times/page.tsx.
const PRAYER_TIME_CITIES = ['makkah', 'madinah', 'jeddah', 'taif']

// app/blog/[slug]/page.tsx only serves the first 30 posts; listing the rest
// would send Google to 404s. Keep this number in sync with that page.
const LIVE_BLOG_COUNT = 30

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://haramtaxiservice.com'

    // Static pages
    const routes = [
        '',
        '/about',
        '/booking',
        '/contact',
        '/faq',
        '/fleet',
        '/gallery',
        '/tools',
        '/locations',
        '/privacy',
        '/terms',
        '/refund-policy',
        '/services', // The main services page
        '/routes',   // The main routes page
        '/gcc-cross-border-taxi',
        '/blog',     // The main blog page
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
        priority: route === '' ? 1 : 0.8,
        ...(route === '' ? { alternates: { languages: { en: baseUrl, ar: `${baseUrl}/ar` } } } : {}),
    }))

    // Arabic homepage (hreflang pair with the English homepage)
    routes.push({
        url: `${baseUrl}/ar`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: 0.9,
        alternates: { languages: { en: baseUrl, ar: `${baseUrl}/ar` } },
    })

    // Add fleet pages to sitemap
    const fleetSitemap = fleetPages.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    // Add location pages to sitemap (cities and their sub-districts)
    const locationSitemap = locationsPages.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }))

    // Add tool pages (calculators, converters, prayer times per city)
    const toolSitemap = [
        ...toolsPages,
        ...PRAYER_TIME_CITIES.map((city) => `/tools/prayer-times/${city}`),
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    // Add dynamic routes (from lib/routesData)
    const routesSitemap = routesData.map((route) => ({
        url: `${baseUrl}/routes/${route.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    // Add dynamic services (from lib/servicesData)
    const servicesSitemap = servicesData.map((service) => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    // Service category hubs
    const categorySitemap = serviceCategories.map((c) => ({
        url: `${baseUrl}/services/category/${c.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.85,
    }))

    // Add blog posts that are actually live (from lib/blogData)
    const blogSitemap = blogData.slice(0, LIVE_BLOG_COUNT).map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date), // Use actual post date if available
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    return [...routes, ...fleetSitemap, ...locationSitemap, ...toolSitemap, ...routesSitemap, ...categorySitemap, ...servicesSitemap, ...blogSitemap]
}
