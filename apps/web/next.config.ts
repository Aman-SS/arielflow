import type { NextConfig } from "next";
import createMDX from '@next/mdx'

const nextConfig: NextConfig = {
  // Configure existing images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mermaid.ink',
      },
    ],
  },
  // Configure pageExtensions to include md and mdx
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  // Add markdown plugins here if needed
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig);
