import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },

  cacheComponents: true,
  partialPrefetching: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lzvdceqgbfscblipwdyn.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/works/**",
      },
    ],
  },
};

export default nextConfig;