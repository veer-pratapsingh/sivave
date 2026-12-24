import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-vercel",
  turbopack: {
    root: process.cwd(),
  },
  // The research page was removed; older shared links go to the home page.
  redirects: async () => [{ source: "/research", destination: "/", permanent: false }],
};

export default nextConfig;
