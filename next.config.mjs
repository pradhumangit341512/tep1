import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    // Keep Google's ownership file reachable on the previous origin too.
    const origin = new URL(
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.theeggpress.in",
    );
    if (origin.hostname === "tep1-two.vercel.app") return [];
    return [
      {
        source: "/:path((?!googlecdb7007e5f32b99e[.]html$).*)",
        has: [{ type: "host", value: "tep1-two[.]vercel[.]app" }],
        destination: origin.origin + "/:path",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

// Keep dev's live webpack runtime separate from production chunks.
export default function config(phase) {
  return {
    ...nextConfig,
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
  };
}
