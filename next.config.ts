import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Strict mode catches common bugs early — keep it on during development
  reactStrictMode: true,

  // Enable static export for GitHub Pages
  output: 'export',

  // Allow importing GLSL shader files as strings (Stage 6)
  // (No special config needed for .glsl with a webpack rule — add when needed)

  // Image optimization: built-in image optimization API is not supported with static exports
  images: {
    unoptimized: true,
  },
}

export default nextConfig
