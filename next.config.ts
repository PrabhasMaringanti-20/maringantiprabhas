import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Screenshots hold small text, which the default quality of 75 softens.
  images: { qualities: [75, 90] },
};

export default nextConfig;
