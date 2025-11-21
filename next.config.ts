import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: false,
  typescript: { ignoreBuildErrors: true },
  turbopack: {},
};

export default nextConfig;
