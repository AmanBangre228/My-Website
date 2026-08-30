import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Strict mode catches common bugs early — keep it on during development
  reactStrictMode: true,

  // Removing static export to support Vercel Server Actions
  // output: 'export',

  // Allow importing GLSL shader files as strings (Stage 6)
  // (No special config needed for .glsl with a webpack rule — add when needed)

  // Image optimization: you can re-enable this if you remove static export
  images: {
    unoptimized: true,
  },
}

export default nextConfig
