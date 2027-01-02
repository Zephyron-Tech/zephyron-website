import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const isDev = process.env.NODE_ENV === 'development';

// Next.js and JSON-LD use inline scripts, so script-src keeps 'unsafe-inline'
// (nonces would make every page dynamic). Cal.com runs the booking embed on
// /kontakt; Google Fonts styles the business card page (/v/:slug); heic-to
// converts iPhone photos in the admin with WebAssembly in a blob worker.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://app.cal.com${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  `connect-src 'self' https://app.cal.com https://*.cal.com${isDev ? ' ws: wss:' : ''}`,
  "frame-src 'self' https://app.cal.com https://cal.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  // The admin sign-in form redirects on to Authentik.
  "form-action 'self' https://auth.zephyron.tech",
  // The admin shows the business card page (/v/:slug) in an iframe; nobody else may frame the site.
  "frame-ancestors 'self'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

// Test deployments (the dev branch and its domain) stay out of search engines.
const isPreview = process.env.VERCEL_ENV === 'preview';

const securityHeaders = [
  ...(isPreview ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
];

// Files in /public have no hash in their names: browsers may reuse them for a
// day and then revalidate in the background for a week.
const publicAssetCache = { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' };

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // 92 is for screenshots of applications: their small text turns soft at the usual 75.
  images: { qualities: [75, 92] },
  // No experimental.inlineCss: it put the whole stylesheet (~80 kB) into every
  // HTML page twice (a <style> tag and the RSC payload) and into every
  // prefetched route, so nothing was cached between pages. A separate CSS file
  // costs one request on the first visit and is then reused everywhere.
  serverExternalPackages: ['pdfkit'],
  // Dev only: let a phone on the same Wi-Fi load the dev server by the Mac's
  // LAN address or .local name (Next blocks other origins from dev assets/HMR).
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '*.local'],
  // The print card PDF embeds Poppins read from disk; make sure the function bundle carries it.
  outputFileTracingIncludes: {
    '/admin/cards/[id]/card.pdf': ['./assets/fonts/**', './public/mark-256.png'],
    // The business card route draws its link preview (/v/:slug/og.png) with Sora.
    '/v/**': ['./assets/fonts/Sora-*.ttf', './public/print/dots.png', './public/mark-256.png'],
    // Social preview images (src/lib/og.tsx) read their fonts and pictures by
    // computed paths, which the tracer cannot follow.
    '/**/opengraph-image*': [
      './assets/fonts/Sora-*.ttf',
      './assets/og/*.jpg',
      './public/print/*.png',
      './public/mark-256.png',
    ],
    '/**/opengraph-image/**': [
      './assets/fonts/Sora-*.ttf',
      './assets/og/*.jpg',
      './public/print/*.png',
      './public/mark-256.png',
    ],
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      ...['/print/:path*', '/logos/:path*', '/screenshots/:path*', '/fonts/:path*', '/assets/:path*'].map((source) => ({
        source,
        headers: [publicAssetCache],
      })),
    ];
  },
  async redirects() {
    return [
      { source: '/technologies', destination: '/o-nas', permanent: true },
      { source: '/privacy', destination: '/ochrana-osobnich-udaju', permanent: true },
      // The product was renamed.
      { source: '/reference/gridtime', destination: '/reference/depogp', permanent: true },
      { source: '/terms', destination: '/obchodni-podminky', permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
