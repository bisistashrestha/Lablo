import type { NextConfig } from "next";

// Next.js starts each page with small inline scripts, so script-src must allow
// same-origin inline code. Development also needs eval, inline styles and the
// hot-reload websocket.
const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  trailingSlash: false,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  experimental: {
    sri: { algorithm: "sha256" },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.lablo.vercel.app" }],
        destination: "https://lablo.vercel.app/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "base-uri 'self'",
              "object-src 'none'",
              "frame-ancestors 'none'",
              "form-action 'self'",
              `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ""}`,
              `style-src 'self'${isDev ? " 'unsafe-inline'" : ""}`,
              `style-src-attr ${isDev ? "'unsafe-inline'" : "'none'"}`,
              "img-src 'self' data:",
              "font-src 'self'",
              `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
              "manifest-src 'self'",
              "worker-src 'self'",
              "upgrade-insecure-requests",
            ].join("; "),
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=(), browsing-topics=()",
          },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
        ],
      },
    ];
  },
};
export default nextConfig;
