import type {NextConfig} from 'next';

const nextConfig:NextConfig = {
  images: {
    qualities: [75, 92],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
