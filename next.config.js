/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'cdn.example.com'],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig

