import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow images served from the /assets directory (copied to /public/assets)
    unoptimized: false,
    localPatterns: [
      {
        pathname: "/assets/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
