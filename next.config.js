// NEXT_PUBLIC_* values are inlined into the browser bundle at BUILD time.
// If they are missing during a production build, the booking form and admin
// panel ship broken ("URL and API key are required"). Fail the build instead,
// so a broken bundle can never be deployed over a working one.
if (process.env.NODE_ENV === 'production') {
  const missing = ['NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_ANON_KEY']
    .filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(
      `Missing build-time env vars: ${missing.join(', ')}. ` +
      'Add them as BUILD variables in your hosting provider (Cloudflare: Workers & Pages → Settings → Build → Variables and secrets), then rebuild.'
    );
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable compression
  compress: true,

  // Image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Security headers
  async headers() {
    return [
      {
        // Long cache for static assets (images, fonts, JS, CSS)
        source: '/(_next/static|images|fonts)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache public images (webp/avif/png/jpg)
        source: '/:file(.*\\.(?:webp|avif|png|jpg|jpeg|svg|ico|woff2|woff))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // RFC 8288 Link headers for agent discovery on homepage
        source: '/',
        headers: [
          {
            key: 'Link',
            value: [
              '</.well-known/api-catalog>; rel="api-catalog"',
              '</.well-known/agent-card.json>; rel="describedby"',
              '</.well-known/agent-skills/index.json>; rel="https://agentskills.io/rel/index"',
              '</.well-known/mcp/server-card.json>; rel="https://modelcontextprotocol.io/rel/server-card"',
            ].join(', '),
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://vercel.live https://analytics.ahrefs.com https://*.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https://images.unsplash.com https://www.google-analytics.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com; connect-src 'self' https://www.google-analytics.com https://vitals.vercel-insights.com https://vercel.live https://*.supabase.co wss://*.supabase.co https://analytics.ahrefs.com https://*.clarity.ms https://c.bing.com; frame-src 'self' https://vercel.live; object-src 'none'; base-uri 'self'; form-action 'self';"
          }
        ],
      },
    ]
  },

  // Redirects for trailing slash consistency
  async redirects() {
    return [
      {
        source: '/:path+/',
        destination: '/:path+',
        permanent: true,
      },
      {
        source: '/routes/abha-to-jizan',
        destination: '/routes/abha-to-jazan',
        permanent: true,
      },
      {
        source: '/routes/jizan-to-abha',
        destination: '/routes/jazan-to-abha',
        permanent: true,
      },
      {
        source: '/routes/qassim-to-riyadh',
        destination: '/routes/buraidah-to-riyadh',
        permanent: true,
      },
      {
        source: '/routes/makkah-hotel-to-jeddah-airport',
        destination: '/routes/makkah-to-jeddah-airport',
        permanent: true,
      },
      {
        source: '/services/jeddah-airport-taxi',
        destination: '/services/jeddah-airport-transfer',
        permanent: true,
      },
      {
        source: '/services/tabuk-airport-taxi',
        destination: '/services/tabuk-airport-transfer',
        permanent: true,
      },
      {
        source: '/services/dammam-airport-taxi',
        destination: '/services/dammam-airport-transfer',
        permanent: true,
      },
      {
        source: '/services/abha-airport-taxi',
        destination: '/services/abha-taxi',
        permanent: true,
      },
      {
        source: '/services/historical-taxi',
        destination: '/services/heritage-taxi',
        permanent: true,
      },
      {
        source: '/services/date-festival-taxi',
        destination: '/services/date-festival-transfer',
        permanent: true,
      },
      {
        source: '/services/city-tours',
        destination: '/services/city-taxi',
        permanent: true,
      },
      {
        source: '/privacy-policy',
        destination: '/privacy',
        permanent: true,
      },
      {
        source: '/terms-conditions',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/locations/alula',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/locations/khayber-fort',
        destination: '/locations',
        permanent: true,
      },
      {
        source: '/services/ziyarat',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/routes/makkah-to-madinah-taxi',
        destination: '/routes/makkah-to-madinah',
        permanent: true,
      },
      {
        source: '/services/airport-taxi',
        destination: '/services/airport-transfers',
        permanent: true,
      },
    ]
  },

  // Production optimizations
  reactStrictMode: true,
  poweredByHeader: false,
}

module.exports = nextConfig
