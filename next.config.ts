import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Workers timers can stall the Cache Components prerender scheduler.
  cacheComponents: process.env.WORKERS_CI !== "1",
  partialPrefetching: process.env.WORKERS_CI !== "1",
  env: { BUILD_YEAR: String(new Date().getUTCFullYear()) },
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
