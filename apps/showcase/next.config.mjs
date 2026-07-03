/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  transpilePackages: [
    "@website-template-factory/content",
    "@website-template-factory/template-bar",
    "@website-template-factory/template-beauty-salon",
    "@website-template-factory/template-dentist",
    "@website-template-factory/template-hotel",
    "@website-template-factory/template-restaurant",
    "@website-template-factory/template-shop",
    "@website-template-factory/tokens",
    "@website-template-factory/ui"
  ]
};

export default nextConfig;
