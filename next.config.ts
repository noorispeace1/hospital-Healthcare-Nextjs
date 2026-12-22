import type { NextConfig } from "next";

const backendOrigin = (
  process.env.BACKEND_API_URL ||
  "https://hospital-sync-healthcare-backend.vercel.app"
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${backendOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
