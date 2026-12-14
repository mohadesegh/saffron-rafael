import type {NextConfig} from 'next';

const nextConfig:NextConfig = {
  images: {
    qualities: [75, 92],
    remotePatterns: [{protocol: 'https', hostname: 'cdn.shopify.com'}],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
