import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Hostinger's build sandbox blocks the loopback TCP sockets Turbopack's default
    // child-process runtime uses for PostCSS/Tailwind. Worker threads avoid sockets.
    // (On Node >= 24.13.1 Next.js warns and falls back to child processes; Hostinger runs Node 22.)
    turbopackPluginRuntimeStrategy: "workerThreads",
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
