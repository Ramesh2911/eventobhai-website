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
    // Hostinger blocks fork() with EAGAIN inside Next's build worker, so the
    // default CLI-based tsc spawn cannot work; use the in-process TS API.
    useTypeScriptCli: false,
    // Shared hosting caps this account at ~118 threads; the build workers
    // exhaust it before rayon can start, so compile in-process instead.
    webpackBuildWorker: false,
    // One static-generation worker keeps the account under its thread cap.
    cpus: 1,
    // Host is overcommitted (vm.overcommit_memory=0, Committed_AS over the
    // limit); new processes abort at boot. Run the static worker as a thread
    // so it reuses this process's already-loaded native modules.
    workerThreads: true,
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
};

export default nextConfig;
