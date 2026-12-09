import type { NextConfig } from "next";

const API_HOST =
  process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const api = new URL(API_HOST);

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: false,
  experimental: {
    // Hostinger shared hosting blocks loopback TCP between user processes;
    // run Turbopack loader workers as threads instead of child processes.
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  images: {
    remotePatterns: [
      {
        protocol: api.protocol.replace(":", "") as "http" | "https",
        hostname: api.hostname,
        port: api.port,
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/uploads/**",
      },
    ],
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
