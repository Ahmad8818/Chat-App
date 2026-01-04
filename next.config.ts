import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Your existing config options here

  turbopack: {
    root: __dirname, // sets the workspace root explicitly
  },
};
export default nextConfig;
