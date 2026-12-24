import type { NextConfig } from 'next';

const siteUrl = process.env.NODE_ENV === 'development' ? undefined : process.env.SITE_URL?.trim();
const basePath = siteUrl ? new URL(siteUrl).pathname.replace(/\/$/, '') : '';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
