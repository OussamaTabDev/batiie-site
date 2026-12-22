"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  assetHref,
  RELEASES_PAGE,
  type AssetKind,
  type ReleaseInfo,
} from "@/lib/releases";

/** Fires once when the element scrolls into view. */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        // With reduced motion, reveal immediately on first observation.
        if (reduced || entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** Tracks the user's reduced-motion preference (SSR-safe). */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}

export type DesktopOs = "Windows" | "Linux" | "Mac" | "Other";

/**
 * Best-effort desktop OS guess for the download CTAs.
 * Defaults to "Windows" on the server and the first client render, then
 * refines in an effect — so server and client HTML always match.
 */
export function useDownloadOs(): DesktopOs {
  const [os, setOs] = useState<DesktopOs>("Windows");
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/Macintosh|Mac OS X/i.test(ua)) setOs("Mac");
    else if (/Linux|X11/i.test(ua) && !/Android/i.test(ua)) setOs("Linux");
    else if (!/Windows/i.test(ua)) setOs("Other");
  }, []);
  return os;
}

/**
 * Fetches the cached latest-release info served by /api/latest-release.
 * Returns null until it loads — every consumer must keep a working
 * fallback href meanwhile (see assetHref in lib/releases.ts).
 */
export function useLatestRelease(): ReleaseInfo | null {
  const [info, setInfo] = useState<ReleaseInfo | null>(null);
  useEffect(() => {
    let dead = false;
    fetch("/api/latest-release")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: ReleaseInfo | null) => {
        if (!dead && d?.assets) setInfo(d);
      })
      .catch(() => {
        /* the CTAs keep their static fallback links */
      });
    return () => {
      dead = true;
    };
  }, []);
  return info;
}

/**
 * Everything the auto-download CTAs need: the detected OS, the freshest
 * release info, and a ready-to-use direct download URL for this visitor
 * (Windows → installer, Linux → AppImage, anything else → releases page).
 * Every click installs — nobody has to dig through GitHub releases.
 */
export function useAutoDownload() {
  const os = useDownloadOs();
  const release = useLatestRelease();
  const kind: AssetKind | null =
    os === "Windows" ? "win" : os === "Linux" ? "appimage" : null;
  const href = kind
    ? assetHref(release, kind)
    : (release?.page ?? RELEASES_PAGE);
  return { os, release, kind, href };
}
