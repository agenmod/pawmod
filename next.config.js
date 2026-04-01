/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ['**/node_modules/**', '**/claude-code-source/**', '**/claude-code-leak-archive/**', '**/claude-code-extract/**'],
    }
    return config
  },
}
module.exports = nextConfig
