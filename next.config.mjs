/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The default `.next` folder in this checkout is owned by a different Windows
  // account, so it cannot be replaced (deleted/renamed) by the current user,
  // which makes `next dev` / `next build` hang on startup. Build output goes to
  // `.next-run` instead. Override with NEXT_DIST_DIR, or set it back to ".next"
  // once folder ownership is fixed.
  distDir: process.env.NEXT_DIST_DIR || ".next-run",
};

export default nextConfig;
