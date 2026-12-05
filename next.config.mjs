/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This checkout's default `.next` folder is owned by a different Windows
  // account, so it cannot be replaced by the current user and `next dev` /
  // `next build` hang on it. Locally we therefore write to `.next-run`
  // (overridable with NEXT_DIST_DIR).
  //
  // Vercel's Next.js builder requires the output at `.next` and fails the
  // deployment when `distDir` is customised, so the override is skipped there.
  ...(process.env.VERCEL
    ? {}
    : { distDir: process.env.NEXT_DIST_DIR || ".next-run" }),
};

export default nextConfig;
