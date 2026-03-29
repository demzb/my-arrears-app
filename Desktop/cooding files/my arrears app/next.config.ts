import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Skip static generation for pages that need authentication
  staticPageGenerationTimeout: 0,
}

export default nextConfig