/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["127.0.0.1", "*.vercel.run", "*.p3.mlaiworld.com"],
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
