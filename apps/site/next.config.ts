import { withSentryConfig } from "@sentry/nextjs/config";
import type { SentryBuildOptions } from "@sentry/nextjs/config";
import type { NextConfig } from "next";

const isProduction = process.env.VERCEL_ENV === "production";

const release: SentryBuildOptions["release"] = {
  create: isProduction,
  name: process.env.SENTRY_RELEASE,
};

// `vercel deploy` builds remotely without a .git dir, so the deploying
// workflow passes the commit SHA explicitly.
if (process.env.SENTRY_COMMIT_SHA) {
  release.setCommits = {
    commit: process.env.SENTRY_COMMIT_SHA,
    repo: "hausofweb/wef-site",
  };
}

// No release is created outside production, but @sentry/nextjs drops the
// release options when the release has no name, and on Vercel the plugin then
// creates a deploy for the missing release ("Failed to create deploy: 404").
// An empty fallback name keeps these options, and every release step is off.
if (!isProduction) {
  release.deploy = false;
  release.finalize = false;
  release.name = process.env.SENTRY_RELEASE ?? "";
  release.setCommits = false;
}

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ hostname: "cdn.sanity.io", protocol: "https" }],
  },
  reactStrictMode: true,
};

// Org, project, URL and auth token come from Vercel's SENTRY_* env vars.
export default withSentryConfig(nextConfig, {
  release,
  silent: !process.env.CI,
  sourcemaps: {
    injectDebugIds: isProduction,
    upload: isProduction,
  },
  widenClientFileUpload: true,
});
