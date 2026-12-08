import type { NextConfig } from "next";

// Vercel sets VERCEL_ENV to "production" only for the live deployment (from main); previews and local builds differ
const LIVE_CASE_ONLY = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  devIndicators: false, // hide the Next.js dev badge so local matches production
  async redirects() {
    // the gallery used to live at /gallery before it became the homepage (2026-11-10)
    const rules = [{ source: "/gallery", destination: "/", permanent: false }];
    // live site: only case study 1 is public, so the other pages lead back to it
    if (LIVE_CASE_ONLY) rules.push({ source: "/classic", destination: "/", permanent: false });
    return rules;
  },
  async rewrites() {
    // live site: the domain itself shows case study 1 (the address stays nupurgidhi.com). Previews and localhost
    // still open the gallery, so the other case studies can keep being built there.
    return { beforeFiles: LIVE_CASE_ONLY ? [{ source: "/", destination: "/work/campaign-management" }] : [], afterFiles: [], fallback: [] };
  },
};

export default nextConfig;
