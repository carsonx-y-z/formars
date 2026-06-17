import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow iPhone/local-network access during dev (Host header differs from localhost).
  allowedDevOrigins: ["192.168.1.120", "127.0.0.1"],
};

export default nextConfig;
