/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.learnhouse.app',
      },
      {
        protocol: 'https',
        hostname: 'demos.learnhouse.app',
      },
    ],
  },
}

module.exports = nextConfig
