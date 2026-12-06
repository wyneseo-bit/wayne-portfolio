/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is a single static page in public/index.html.
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/index.html' }],
    }
  },
}
module.exports = nextConfig
