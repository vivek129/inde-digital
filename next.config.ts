import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  // Use the same public address and deploy context for static pages and server-rendered routes.
  env: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || '',
    NEXT_PUBLIC_DEPLOY_CONTEXT: process.env.CONTEXT || 'production',
  },
};

export default nextConfig;
