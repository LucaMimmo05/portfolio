import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A project's screen grows from the carousel into its case study
  experimental: { viewTransition: true },
  // Italian lives at the root: its pages are built under /it (app/[lang]) and served without the prefix
  async rewrites() {
    return [{ source: "/:path((?!(?:it|en|_next|_vercel)(?:/|$)).*)", destination: "/it/:path" }];
  },
  // Share images keep their /it address, so only pages are listed
  async redirects() {
    return [
      { source: "/it", destination: "/", permanent: false },
      { source: "/it/work/:slug", destination: "/work/:slug", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
