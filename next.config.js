/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: { allowedOrigins: ["*"] },
    typedRoutes: true
  }
};

module.exports = nextConfig;
