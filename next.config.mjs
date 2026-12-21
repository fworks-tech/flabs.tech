import bundleAnalyzer from "@next/bundle-analyzer";
import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
  openAnalyzer: false,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  allowedDevOrigins: process.env.ALLOWED_DEV_ORIGINS
    ? process.env.ALLOWED_DEV_ORIGINS.split(",").map((origin) => origin.trim())
    : undefined,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 604800,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "*.githubusercontent.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  // Project renamed HashEyes -> ChainTelescope (repo + slug + subdomain)
  async redirects() {
    return [
      // Old app subdomain now 404s on Vercel; if the domain points at this
      // project, send it to the current ChainTelescope deployment. Host rule
      // first so the original path is preserved across hosts; dots escaped
      // because Next matches the host value as a regex.
      {
        source: "/:path*",
        has: [{ type: "host", value: "hasheyes\\.flabs\\.tech" }],
        destination: "https://chaintelescope.flabs.tech/:path*",
        permanent: true,
      },
      {
        source: "/projects/hasheyes",
        destination: "/projects/chaintelescope",
        permanent: true,
      },
    ];
  },
};

export default withBundleAnalyzer(withMDX(nextConfig));
