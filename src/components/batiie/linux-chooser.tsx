"use client";

import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import {
  assetHref,
  RELEASES_PAGE,
  type AssetKind,
  type ReleaseInfo,
} from "@/lib/releases";
import { useLang } from "./lang";

/** Linux package options, best default first. */
const OPTIONS: Array<{ kind: AssetKind; label: string; desc: "appimage" | "deb" | "rpm" | "portable"; rec?: boolean }> = [
  { kind: "appimage", label: "AppImage", desc: "appimage", rec: true },
  { kind: "deb", label: ".deb", desc: "deb" },
  { kind: "rpm", label: ".rpm", desc: "rpm" },
  { kind: "portable", label: "Portable", desc: "portable" },
];

/**
 * Popup shown when a Linux visitor clicks one of the main
 * "Download for free" CTAs: lets them pick the package format
 * (.deb / .rpm / AppImage / Portable) instead of guessing for them.
 * Every option is still a direct install download — the releases
 * page is only linked as a footnote.
 */
export function LinuxChooser({
  open,
  onClose,
  release,
}: {
  open: boolean;
  onClose: () => void;
  release: ReleaseInfo | null;
}) {
  const { t } = useLang();
  const panelRef = useRef<HTMLDivElement | null>(null);

  // Escape closes, background scroll locks while the popup is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#05070e]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.chooser.aria}
        tabIndex={-1}
        className="panel-in relative w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1220]/95 p-6 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] outline-none"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.chooser.close}
          className="absolute end-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
        >
          <X className="h-4.5 w-4.5" aria-hidden="true" />
        </button>

        <h3 className="font-display text-xl font-bold text-white">
          {t.chooser.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-400">
          {t.chooser.sub}
        </p>

        <ul className="mt-5 flex flex-col gap-2">
          {OPTIONS.map((opt) => {
            const asset = release?.assets?.[opt.kind];
            const size =
              asset?.sizeMB && release && !release.stale
                ? `${asset.sizeMB} MB`
                : null;
            return (
              <li key={opt.kind}>
                <a
                  href={assetHref(release, opt.kind)}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 transition-colors hover:border-bamber/40 hover:bg-bamber/[0.07]"
                >
                  <span className="flex flex-col gap-0.5">
                    <span className="flex items-center gap-2">
                      <span dir="ltr" className="font-mono text-[14px] font-semibold text-white">
                        {opt.label}
                      </span>
                      {opt.rec && (
                        <span className="rounded-full border border-borange/30 bg-borange/10 px-2 py-px text-[10.5px] font-medium text-borange">
                          {t.chooser.rec}
                        </span>
                      )}
                    </span>
                    <span className="text-[12.5px] text-slate-400">
                      {t.chooser[opt.desc]}
                    </span>
                  </span>
                  <span className="flex items-center gap-1.5 text-[12px] text-slate-500 transition-colors group-hover:text-bamber">
                    {size && <span dir="ltr">{size}</span>}
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <p className="mt-4 text-center text-[12px] text-slate-500">
          {t.chooser.notSure}{" "}
          <a
            href={release?.page ?? RELEASES_PAGE}
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 underline-offset-4 transition-colors hover:text-slate-200 hover:underline"
          >
            {t.download.allReleases}
          </a>
        </p>
      </div>
    </div>
  );
}
