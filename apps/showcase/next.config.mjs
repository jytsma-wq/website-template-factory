/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    "@website-template-factory/content",
    "@website-template-factory/tokens",
    "@website-template-factory/ui"
  ]
};

export default nextConfig;
