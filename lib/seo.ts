// Shared SEO defaults.
//
// Next.js replaces a parent's `openGraph` object wholesale when a page defines
// its own, so the image from app/layout.tsx is lost on any page that sets
// openGraph without `images`. Every openGraph block should include this.
export const DEFAULT_OG_IMAGES = [
    {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'Haram Taxi Service: private taxi and airport transfers across Saudi Arabia',
    },
];
