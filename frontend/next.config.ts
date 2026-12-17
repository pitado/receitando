import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "img-src 'self' data: blob: https://upload.wikimedia.org https://www.kutelo.com.br https://pub-1a04fc2fd85e4e16b000e3652fdd0d1c.r2.dev https://pqqojywezkftgvmkqxye.supabase.co https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev https://api.receitando.miguelpita.com.br http://localhost:8787",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com/beacon.min.js https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js",
      "connect-src 'self' https://cloudflareinsights.com https://api.receitando.miguelpita.com.br wss://api.receitando.miguelpita.com.br http://localhost:8787 ws://localhost:8787",
      "object-src 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "pqqojywezkftgvmkqxye.supabase.co",
        pathname: "/storage/v1/object/public/recipe-images/**",
      },
      {
        protocol: "https",
        hostname: "pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.receitando.miguelpita.com.br",
        pathname: "/api/recipe-submission-images/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8787",
        pathname: "/api/recipe-submission-images/**",
      },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
