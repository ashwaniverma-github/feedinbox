import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      // Landing page for a feature that no longer exists; it was in the sitemap.
      { source: "/vibe-coders", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
