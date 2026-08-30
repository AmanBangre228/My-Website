import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Strict mode catches common bugs early
  reactStrictMode: true,

  // Image optimization — works on Vercel (requires Node.js runtime, not static export)
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
}

export default nextConfig
