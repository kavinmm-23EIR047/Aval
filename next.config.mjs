/** @type {import('next').NextConfig} */
const nextConfig = {
  // lets a production build run beside `npm run dev` without sharing its folder
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // the seed illustrations are read from disk at runtime, so ship them with that function
  outputFileTracingIncludes: { '/uploads/[...path]': ['./uploads/seed/**/*'] },
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: '10mb' } },
};
export default nextConfig;
