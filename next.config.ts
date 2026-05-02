import { NextConfig } from "next";


const NEXYS_URL = process.env.NEXT_PUBLIC_NEXYS_URL!;
const CHECKPOINT_URL = process.env.NEXT_PUBLIC_CHECKPOINT_URL!;
const SHOWCASE_URL = process.env.NEXT_PUBLIC_SHOWCASE_URL!;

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

  // async rewrites() {
  //   return [
  //     {
  //       source: "/nexys",
  //       destination: SHOWCASE_URL,
  //     },

  //     {
  //       source: "/nexys/about/me",
  //       destination: `${SHOWCASE_URL}/about/me`,
  //     },

  //     {
  //       source: "/nexys/about/omnixys",
  //       destination: `${SHOWCASE_URL}/about/omnixys`,
  //     },

  //     {
  //       source: "/login",
  //       destination: `${NEXYS_URL}/login`,
  //     },

  //     {
  //       source: "/nexys/:path*",
  //       destination: `${NEXYS_URL}/:path*`,
  //     },

  //     {
  //       source: "/checkpoint/:path*",
  //       destination: `${CHECKPOINT_URL}/:path*`,
  //     },

  //     {
  //       source: "/nexys/checkpoint",
  //       destination: `${CHECKPOINT_URL}/checkpoint`,
  //     },
  //   ];
  // },
};

export default nextConfig;
