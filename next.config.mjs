/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  async redirects() {
    return [{ source: "/fort-mill", destination: "/charlotte", permanent: true }]
  },
}

export default nextConfig
