"use client";

import { useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import { SnailLogo } from "./logo";
import { Reveal } from "./reveal";
import { LinuxChooser } from "./linux-chooser";
import { useLang } from "./lang";
import { useAutoDownload } from "@/hooks/batiie";

function BackgroundFX() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* glows */}
      <div className="anim-glow absolute -top-48 left-[12%] h-[520px] w-[520px] rounded-full bg-borange/25 blur-[140px]" />
      <div className="anim-glow absolute top-24 right-[6%] h-[420px] w-[420px] rounded-full bg-bamber/15 blur-[130px] [animation-delay:2.5s]" />

      {/* shell curves */}
      <svg
        className="absolute -right-40 -top-40 h-[560px] w-[560px] opacity-70"
        viewBox="0 0 560 560"
        fill="none"
      >
        <circle cx="280" cy="280" r="130" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
        <circle cx="280" cy="280" r="190" stroke="rgba(255,255,255,0.045)" strokeWidth="1.5" />
        <circle cx="280" cy="280" r="250" stroke="rgba(255,255,255,0.04)" strokeWidth="1.5" />
        <g className="anim-spin-slower" style={{ transformOrigin: "280px 280px" }}>
          <circle
            cx="280"
            cy="280"
            r="190"
            stroke="rgba(255,179,94,0.22)"
            strokeWidth="2"
            strokeDasharray="140 900"
            strokeLinecap="round"
          />
          <circle
            cx="280"
            cy="280"
            r="250"
            stroke="rgba(254,118,0,0.25)"
            strokeWidth="2"
            strokeDasharray="220 1300"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* speed trails */}
      <span
        className="trail absolute left-0 top-[19%] h-[2px] w-44 rounded-full"
        style={{
          background: "rgba(255,179,94,0.3)",
          ["--dur" as string]: "9s",
        }}
      />
      <span
        className="trail absolute left-0 top-[42%] h-px w-56 rounded-full"
        style={{
          background: "rgba(254,118,0,0.3)",
          ["--dur" as string]: "13s",
          ["--del" as string]: "3s",
        }}
      />
      <span
        className="trail absolute left-0 top-[68%] h-[2px] w-32 rounded-full"
        style={{
          background: "rgba(183,244,68,0.25)",
          ["--dur" as string]: "11s",
          ["--del" as string]: "6s",
        }}
      />

      {/* bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070e]" />
    </div>
  );
}

export function Hero() {
  const { t } = useLang();
  const { os, release, kind, href } = useAutoDownload();
  const [chooserOpen, setChooserOpen] = useState(false);

  /** Live "Latest: v1.1.3 · 14 MB" chip — only with fresh API data. */
  let chipText: string | null = null;
  if (kind && release && !release.stale) {
    const a = release.assets[kind];
    if (a) {
      chipText = (a.sizeMB ? t.download.chip : t.download.chipNoSize)
        .replace("{v}", release.version)
        .replace("{size}", String(Math.round(a.sizeMB ?? 0)));
    }
  }

  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36" aria-label={t.hero.aria}>
      <BackgroundFX />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pe-3.5 ps-2 text-[13px] text-slate-300">
              <SnailLogo size={20} animated />
              {t.hero.badge}
              <span className="h-1.5 w-1.5 rounded-full bg-borange" aria-hidden="true" />
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.6rem]">
              {t.hero.h1a}
              <br />
              <span className="text-borange">{t.hero.h1b}</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {t.hero.sub}
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href={href}
                onClick={(e) => {
                  // Linux visitors choose their package format instead of
                  // being handed an AppImage they may not want.
                  if (os === "Linux") {
                    e.preventDefault();
                    setChooserOpen(true);
                  }
                }}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-borange px-6 text-[15px] font-semibold text-white shadow-[0_14px_44px_-10px_rgba(254,118,0,0.75)] transition-all hover:-translate-y-0.5 hover:bg-borange-strong sm:w-auto"
              >
                <Download className="h-4.5 w-4.5" aria-hidden="true" />
                {kind ? t.hero.downloadFor.replace("{os}", os) : t.download.seeAll}
              </a>
              <a
                href="#features"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-6 text-[15px] font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06] sm:w-auto"
              >
                {t.hero.explore}
                <ArrowDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            {chipText && (
              <p className="mt-3 text-[12.5px] text-slate-500">{chipText}</p>
            )}
            <p className={chipText ? "mt-2 text-[13px] text-slate-500" : "mt-5 text-[13px] text-slate-500"}>
              {t.hero.micro}
            </p>
          </Reveal>
        </div>

        {/* app preview */}
        <Reveal delay={200} y={40} className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
          <div
            className="absolute -inset-x-8 top-8 bottom-4 rounded-[40px] bg-borange/20 blur-[110px]"
            aria-hidden="true"
          />
          <div className="relative [perspective:1800px]">
            <div className="transition-transform duration-700 ease-out [transform:rotateX(6deg)] hover:[transform:rotateX(1deg)]">
              {/* real app screenshot (public/app-screenshot.png) */}
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b111f] shadow-[0_50px_140px_-30px_rgba(254,118,0,0.4)]">
                <img
                  src="/app-screenshot.png"
                  alt="batiie — download manager"
                  width={1338}
                  height={736}
                  draggable={false}
                  className="block h-auto w-full select-none"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <LinuxChooser
        open={chooserOpen}
        onClose={() => setChooserOpen(false)}
        release={release}
      />
    </section>
  );
}
