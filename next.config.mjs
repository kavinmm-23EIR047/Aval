/** @type {import('next').NextConfig} */
const nextConfig = {
  // lets a production build run beside `npm run dev` without sharing its folder
  distDir: process.env.NEXT_DIST_DIR || '.next',
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: '10mb' } },
};
export default nextConfig;
