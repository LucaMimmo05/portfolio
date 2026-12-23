import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // A project's screen grows from the carousel into its case study
  experimental: { viewTransition: true },
  // The site is Italian only: addresses from when it had two languages lead to the Italian page
  async redirects() {
    return ["/en", "/it"].flatMap((old) => [
      { source: old, destination: "/", permanent: false },
      { source: `${old}/:path*`, destination: "/:path*", permanent: false },
    ]);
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
