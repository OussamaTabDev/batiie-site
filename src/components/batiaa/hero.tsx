"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDown, CircleCheck, Download, Zap } from "lucide-react";
import { SnailLogo } from "./logo";
import { AppWindow } from "./app-window";
import { Reveal } from "./reveal";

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
          background: "linear-gradient(90deg, transparent, rgba(255,179,94,0.45), transparent)",
          ["--dur" as string]: "9s",
        }}
      />
      <span
        className="trail absolute left-0 top-[42%] h-px w-56 rounded-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(254,118,0,0.5), transparent)",
          ["--dur" as string]: "13s",
          ["--del" as string]: "3s",
        }}
      />
      <span
        className="trail absolute left-0 top-[68%] h-[2px] w-32 rounded-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(183,244,68,0.35), transparent)",
          ["--dur" as string]: "11s",
          ["--del" as string]: "6s",
        }}
      />

      {/* bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05070e]" />
    </div>
  );
}

function FloatChip({
  className = "",
  children,
  slow = false,
}: {
  className?: string;
  children: React.ReactNode;
  slow?: boolean;
}) {
  return (
    <div
      className={`absolute z-10 hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0b1220]/90 px-3 py-2 text-[12px] font-medium text-slate-200 shadow-[0_16px_50px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md sm:flex ${
        slow ? "anim-float-slow" : "anim-float"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Hero() {
  const [os, setOs] = useState<"Windows" | "Linux">("Windows");

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const ua = navigator.userAgent;
      if (/Linux|X11/.test(ua) && !/Android|mobile/i.test(ua)) {
        setOs("Linux");
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36" aria-label="Introduction">
      <BackgroundFX />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-3.5 text-[13px] text-slate-300">
              <SnailLogo size={20} animated />
              A snail built for speed
              <span className="h-1.5 w-1.5 rounded-full bg-blime" aria-hidden="true" />
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[2.75rem] font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.6rem]">
              Slow by name.
              <br />
              <span className="text-gradient">Fast by nature.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Batiaa is a fast, reliable download manager for Windows and Linux. More speed,
              more control, and less nonsense — no ads, no accounts, no tracking.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-borange px-6 text-[15px] font-semibold text-white shadow-[0_14px_44px_-10px_rgba(254,118,0,0.75)] transition-all hover:-translate-y-0.5 hover:bg-borange-strong sm:w-auto"
              >
                <Download className="h-4.5 w-4.5" aria-hidden="true" />
                Download for {os}
              </a>
              <a
                href="#features"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-6 text-[15px] font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/[0.06] sm:w-auto"
              >
                Explore features
                <ArrowDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <p className="mt-5 text-[13px] text-slate-500">
              Free · No account · Windows 10/11 & Linux
            </p>
          </Reveal>
        </div>

        {/* app preview */}
        <Reveal delay={200} y={40} className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
          <div
            className="absolute -inset-x-8 top-8 bottom-4 rounded-[40px] bg-borange/20 blur-[110px]"
            aria-hidden="true"
          />
          <FloatChip className="-top-5 right-2 lg:right-0">
            <Activity className="h-3.5 w-3.5 text-bamber" aria-hidden="true" />
            24.8 MB/s total
          </FloatChip>
          <FloatChip className="top-1/3 -left-2 lg:left-[-3.5rem]" slow>
            <Zap className="h-3.5 w-3.5 text-blime" aria-hidden="true" />
            8 connections · one file
          </FloatChip>
          <FloatChip className="-bottom-5 right-6 [animation-delay:1.2s]">
            <CircleCheck className="h-3.5 w-3.5 text-blime" aria-hidden="true" />
            128 completed this week
          </FloatChip>

          <div className="relative [perspective:1800px]">
            <div className="transition-transform duration-700 ease-out [transform:rotateX(6deg)] hover:[transform:rotateX(1deg)]">
              <AppWindow variant="main" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
