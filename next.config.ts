import type { NextConfig } from "next";

const isStaticExport = process.env.NEXT_OUTPUT === "export";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: false,
  // Static export is used for GitHub Pages (NEXT_OUTPUT=export).
  output: isStaticExport ? "export" : undefined,
  // Keep the export build out of the dev server's .next directory.
  distDir: isStaticExport ? ".next-export" : undefined,
  trailingSlash: isStaticExport,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // GitHub Pages serves plain files, so the image optimizer cannot run.
  images: {
    unoptimized: isStaticExport || process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  // removing this will lead to preview issues within ideavo iframe.
  allowedDevOrigins: ["**.app", "**.dev", "**.ai"],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  turbopack: {
    rules: {
      "*.{jsx,tsx}": {
        condition: { not: "foreign" },
        loaders: [require.resolve("@ideavo/webpack-tagger")],
      },
    },
  },
} as NextConfig;

export default nextConfig;
