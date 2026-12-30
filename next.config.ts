import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  // Pin the workspace root — a stray ~/package-lock.json otherwise makes
  // Turbopack infer the home directory as root and mis-resolve modules.
  turbopack: {
    root: __dirname,
  },
};

export default config;
