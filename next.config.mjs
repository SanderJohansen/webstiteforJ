/** @type {import('next').NextConfig} */

// For GitHub Pages project sites the app is served from
// https://<user>.github.io/<repo>/, so it needs a basePath.
// The deploy workflow sets PAGES_BASE_PATH to "/<repo>" automatically.
// Locally (npm run dev) it's empty, so the site runs at "/".
const basePath = process.env.PAGES_BASE_PATH || "";

const nextConfig = {
  output: "export", // static HTML export for GitHub Pages
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true, // serves /about/ as /about/index.html
  images: {
    unoptimized: true, // required: no image optimization server on Pages
  },
  reactStrictMode: true,
};

export default nextConfig;
