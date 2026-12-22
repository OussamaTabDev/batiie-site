import { NextResponse } from "next/server";
import {
  LATEST_RELEASE_API,
  classifyAsset,
  fallbackRelease,
} from "@/lib/releases";

/**
 * Cached proxy for the latest GitHub release.
 *
 * The GitHub API allows 60 unauthenticated requests per hour per IP —
 * far too few to serve every visitor directly from the browser. Instead
 * this route caches GitHub's answer server-side for one hour, so the
 * whole site costs GitHub roughly 24 requests a day. If GitHub is
 * unreachable or rate-limited we answer with the built-in fallback
 * (stale: true), which still points at direct
 * "releases/latest/download/<name>" URLs.
 */
export const revalidate = 3600;

export async function GET() {
  const release = fallbackRelease();
  try {
    const res = await fetch(LATEST_RELEASE_API, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        tag_name?: string;
        assets?: Array<{
          name: string;
          browser_download_url: string;
          size: number;
        }>;
      };
      const assets = release.assets;
      for (const a of data.assets ?? []) {
        const kind = classifyAsset(a.name);
        if (!kind || assets[kind]) continue;
        assets[kind] = {
          name: a.name,
          url: a.browser_download_url,
          sizeMB: Math.round((a.size / (1024 * 1024)) * 10) / 10,
        };
      }
      // Only trust the API answer if it actually yielded an installer.
      if (assets.win) {
        release.stale = false;
        release.version = (data.tag_name ?? release.version).replace(/^v/, "");
      }
    }
  } catch {
    /* GitHub unreachable — keep the fallback release */
  }
  return NextResponse.json(release, {
    headers: {
      "Cache-Control": "public, max-age=600, stale-while-revalidate=1800",
    },
  });
}
