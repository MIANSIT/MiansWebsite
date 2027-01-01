import withPWA from "@ducanh2912/next-pwa";
import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  output: "export",
  trailingSlash: true,
};

// Blog posts live in content/blog/*.mdx and are imported by app/blog.
// See CLAUDE.md → "Publishing a blog post".
const withMDX = createMDX({});

export default withPWA({
  dest: "public",
  cacheOnFrontEndNav: true,
  aggressiveFrontEndNavCaching: true,
  reloadOnOnline: true,
  disable: process.env.NODE_ENV === "development",
  workboxOptions: {
    disableDevLogs: true,
  },
})(withMDX(nextConfig));
