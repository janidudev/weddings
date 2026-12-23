import path from "node:path";

const isLive =
  process.env.SITE_STAGE === "live" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
const useFixtures = process.env.PORTFOLIO_FIXTURES === "1";

if (useFixtures && (process.env.VERCEL || process.env.SITE_STAGE === "live"))
  throw Error("Portfolio fixtures are for local template testing only.");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  ...(isLive
    ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
    : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
];

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  // Separate output folders keep fixture and test builds away from the real one.
  distDir: useFixtures
    ? ".next-fixtures"
    : process.env.TEST_BUILD_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [68, 75],
    deviceSizes: [390, 640, 828, 1080, 1280, 1600, 1920],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [{ source: "/enquire", destination: "/contact", permanent: true }];
  },
  webpack(webpackConfig, { webpack }) {
    if (useFixtures)
      webpackConfig.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /^@\/content\/portfolio$/,
          path.resolve("tests/fixtures/portfolio.ts"),
        ),
      );
    return webpackConfig;
  },
};
export default config;
