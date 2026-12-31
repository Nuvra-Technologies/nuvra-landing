import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/por-que-elegirnos", destination: "/", permanent: true }];
  },
};

export default nextConfig;
