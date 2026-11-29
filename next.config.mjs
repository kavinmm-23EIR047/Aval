/** @type {import('next').NextConfig} */
const nextConfig = {
  // lets a production build run beside `npm run dev` without sharing its folder
  distDir: process.env.NEXT_DIST_DIR || '.next',
  // the seed illustrations are read from disk at runtime, so ship them with that function
  // ...and the demo database (only exists in demo-mode builds) with every server route
  outputFileTracingIncludes: { '/uploads/[...path]': ['./uploads/seed/**/*'], '/**/*': ['./prisma/demo.db'] },
  images: { unoptimized: true },
  experimental: { serverActions: { bodySizeLimit: '10mb' } },
};
export default nextConfig;
