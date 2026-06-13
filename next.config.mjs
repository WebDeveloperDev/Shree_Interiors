/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['172.27.96.1', 'localhost'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
