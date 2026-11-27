import type { NextConfig } from "next";

/** Sent with every response. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Keep the dev-only badge away from the admin sidebar (bottom-left).
  devIndicators: { position: "bottom-right" },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // libSQL ships a native driver for local files; keep it out of the bundle.
  serverExternalPackages: ["@libsql/client", "libsql"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // The project's old URL; keep existing links working.
    return [
      { source: "/work/convexhire", destination: "/work/rojgar-ai", permanent: true },
      // Projects taken off the site; send old links to the list instead of a 404.
      { source: "/work/nepali-asr", destination: "/work", permanent: true },
      { source: "/work/insurance-claim-fraud-detection", destination: "/work", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The admin panel is never cached by browsers or CDNs.
      { source: "/admin/:path*", headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
