import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Without an incremental cache, OpenNext re-renders every prerendered page
// inside the Worker on every request. The site's pages pull in large data
// files (routes, blog, services), so the Worker kept hitting its CPU/memory
// limit: Cloudflare "error 1102" (503) and requests that hung.
//
// The static-assets cache serves the pages built at deploy time straight
// from Workers static assets. It does not revalidate, which is fine here:
// content changes ship with a new deploy. Pages that must stay fresh
// (prayer times) opt out with `export const dynamic = 'force-dynamic'`.
export default defineCloudflareConfig({
	incrementalCache: staticAssetsIncrementalCache,
	// Serve cached pages before booting the Next.js server: far less CPU.
	enableCacheInterception: true,
});
