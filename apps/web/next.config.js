/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: [
    '@business-ai/shared-types',
    '@business-ai/shared-constants',
    '@business-ai/shared-utils',
  ],
};

module.exports = nextConfig;
