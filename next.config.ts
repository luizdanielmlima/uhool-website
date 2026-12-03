import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old static-site addresses working.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/start.html", destination: "/start", permanent: true },
    ];
  },
};

export default nextConfig;
