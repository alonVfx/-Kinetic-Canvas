/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['localhost', 'pollo.ai'],
  },
  env: {
    POLLO_AI_API_KEY: process.env.POLLO_AI_API_KEY,
    POLLO_AI_WEBHOOK_SECRET: process.env.POLLO_AI_WEBHOOK_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },
}

module.exports = nextConfig
