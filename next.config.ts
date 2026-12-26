import type { NextConfig } from "next";
import imageWidths from "./src/lib/pagesImageWidths.json";

/**
 * Set only by the GitHub Pages workflow, e.g. "/portfolio". Pages serves plain
 * files from that folder, so the site is exported instead of run on a server.
 */
const pagesBasePath = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(pagesBasePath && {
    output: "export",
    basePath: pagesBasePath,
    trailingSlash: true,
    env: { NEXT_PUBLIC_BASE_PATH: pagesBasePath },
    images: {
      loader: "custom",
      loaderFile: "./src/lib/pagesImageLoader.ts",
      deviceSizes: imageWidths,
      imageSizes: [],
    },
  }),
};

export default nextConfig;
