import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  experimental: {
    // The root layout sits in app/[locale], so unknown addresses need app/global-not-found.tsx.
    globalNotFound: true,
  },
  partialPrefetching: true,
  async headers() {
    return [
      {
        // Clickjacking protection: other sites must not frame the app and trick visitors into clicks.
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          // Browsers must not guess a file type, e.g. run an uploaded text as a script.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Conversation links carry a secret token, so other sites get only our domain, never the path.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        // Client sites frame /embed and /en/embed (public/embed.js); this later rule overrides the global one.
        source: "/:locale(en)?/embed",
        headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
