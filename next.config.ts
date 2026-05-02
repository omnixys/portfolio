import { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  typescript: {
    ignoreBuildErrors: true,
  },

  experimental: {
    // Required for Server Actions in iOS wrapper
    serverActions: {
      allowedOrigins: ["*"],
    },
  },

  async rewrites() {
    return [
      {
        source: "/nexys",
        destination: "http://localhost:3000",
      },

      {
        source: "/nexys/about/me",
        destination: "http://localhost:3000/about/me",
      },

      {
        source: "/nexys/about/omnixys",
        destination: "http://localhost:3000/about/omnixys",
      },

      {
        source: "/login",
        destination: "http://localhost:3001/nexys/login",
      },

      {
        source: "/nexys/:path*",
        destination: "http://localhost:3001/nexys/:path*",
      },

      {
        source: "/checkpoint/:path*",
        destination: "http://localhost:3002/checkpoint/:path*",
      },

      {
        source: "/nexys/checkpoint",
        destination: "http://localhost:3002/checkpoint",
      },
    ];
  },
};

export default nextConfig;
