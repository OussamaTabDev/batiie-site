"use client";

import { Check, Download, Terminal, type LucideIcon } from "lucide-react";
import {
  assetHref,
  checksumsHref,
  RELEASES_PAGE,
  type AssetKind,
} from "@/lib/releases";
import { useLatestRelease } from "@/hooks/batiie";
import { Reveal } from "./reveal";
import { useLang } from "./lang";

function WindowsGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.2L21 3v8.5h-9.5V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.3v-7.2Z" />
    </svg>
  );
}

/** Linux format chips — each one is itself a direct download. */
const LINUX_FORMATS: Array<{ label: string; kind: AssetKind }> = [
  { label: ".deb", kind: "deb" },
  { label: ".rpm", kind: "rpm" },
  { label: "AppImage", kind: "appimage" },
  { label: "Portable", kind: "portable" },
];

export function Platforms() {
  const { t } = useLang();
  const release = useLatestRelease();

  /** Live "v1.1.3 · 14 MB" suffix, shown only with fresh API data. */
  const winVersion =
    release && !release.stale && release.assets.win
      ? `v${release.version}${release.assets.win.sizeMB ? ` · ${Math.round(release.assets.win.sizeMB)} MB` : ""}`
      : null;

  return (
    <section
      id="download"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label={t.platforms.aria}
    >
      <div id="platforms" className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">{t.platforms.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.platforms.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            {t.platforms.p}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {/* Windows */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-borange/25 bg-borange/[0.05] p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-borange/15 text-[#7fb2ff]">
                  <WindowsGlyph />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{t.platforms.winTitle}</h3>
                  <p className="text-[12.5px] text-slate-400">{t.platforms.winSub}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {t.platforms.winPoints.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-blime" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <a
                href={assetHref(release, "win")}
                className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-borange text-[14px] font-semibold text-white shadow-[0_12px_36px_-10px_rgba(254,118,0,0.7)] transition-colors hover:bg-borange-strong"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.platforms.winCta}
              </a>
              <p className="mt-3 text-center text-[11.5px] text-slate-500">
                {t.platforms.winNote}
                {winVersion && (
                  <>
                    {" · "}
                    <span dir="ltr">{winVersion}</span>
                  </>
                )}
              </p>
            </div>
          </Reveal>

          {/* Linux */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-bamber">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">{t.platforms.linuxTitle}</h3>
                  <p className="text-[12.5px] text-slate-400">{t.platforms.linuxSub}</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {t.platforms.linuxPoints.map((pt: string) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-blime" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {LINUX_FORMATS.map((f) => (
                  <a
                    key={f.kind}
                    href={assetHref(release, f.kind)}
                    dir="ltr"
                    aria-label={t.download.formatAria.replace("{f}", f.label)}
                    title={t.download.formatAria.replace("{f}", f.label)}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-bamber/40 hover:bg-bamber/10 hover:text-white"
                  >
                    {f.label}
                  </a>
                ))}
              </div>
              <a
                href={assetHref(release, "appimage")}
                className="mt-auto inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] text-[14px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {t.platforms.linuxCta}
              </a>
              <p className="mt-3 text-center text-[11.5px] text-slate-500">{t.platforms.linuxNote}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <p className="mt-8 text-center text-[13px] text-slate-500">
            {t.platforms.footerLine}
          </p>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[12.5px]">
            <a
              href={checksumsHref(release)}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 underline-offset-4 transition-colors hover:text-slate-300 hover:underline"
            >
              {t.download.checksums}
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href={release?.page ?? RELEASES_PAGE}
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 underline-offset-4 transition-colors hover:text-slate-300 hover:underline"
            >
              {t.download.allReleases}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
