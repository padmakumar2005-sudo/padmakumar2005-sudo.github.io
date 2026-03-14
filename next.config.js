/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  // For padmakumar-sudo.github.io (user site), no basePath needed
  // If repo is named differently, set: basePath: '/repo-name'
}

module.exports = nextConfig
