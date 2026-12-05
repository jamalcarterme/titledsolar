/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Defaults to the live backend. Set NEXT_PUBLIC_API_URL to an empty value for demo mode.
  env: { NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ?? '/api' },
  // Proxies /api to the backend so the login cookie is first-party.
  async rewrites() {
    const backend = (process.env.BACKEND_URL || 'https://titledsolar.onrender.com').replace(/\/$/, '');
    return [{ source: '/api/:path*', destination: `${backend}/:path*` }];
  },
};
export default nextConfig;
