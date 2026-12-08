/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `STATIC_EXPORT=1 npm run build` writes a plain static site to /out.
  // Vercel deploys use the normal Next.js build (no env var needed).
  ...(process.env.STATIC_EXPORT ? { output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
