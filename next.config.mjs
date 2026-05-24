/** @type {import('next').NextConfig} */
const repoName = "mapatours-web";
const isGithubPages = process.env.GITHUB_PAGES === "true";
// Custom domains are served at the domain root; github.io project URLs need /repo-name.
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (isGithubPages ? `/${repoName}` : "");

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
