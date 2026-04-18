import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ruby-china.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ruby-china.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'l.ruby-china.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
