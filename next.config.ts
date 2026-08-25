import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.23.1.36:3000', 'localhost:3000', '192.23.1.36', '127.0.0.1:3000', '192.23.1.36:3001']
};

export default nextConfig;
