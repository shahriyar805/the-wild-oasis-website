import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    qualities: [
      5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95,
      100,
    ],
    remotePatterns: [
      // First way
      new URL(
        "https://gzdlkqjixjjrjywltvkh.supabase.co/storage/v1/object/public/cabin-images/**",
      ),
      // Second way
      // {
      //   protocol: "https",
      //   hostname: "gzdlkqjixjjrjywltvkh.supabase.co",
      //   port: "",
      //   pathname: "/storage/v1/object/public/cabin-images/**",
      // },
    ],
  },

  // output: "export",
  reactCompiler: true,
};

export default nextConfig;
