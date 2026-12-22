"use client";

import { useEffect, useState } from "react";
import { CircleCheck, Layers, PauseCircle, ShieldCheck, FileArchive, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { useInView, usePrefersReducedMotion } from "@/hooks/batiaa";

const LANES = [
  { label: "Connection 1", speed: "6.2 MB/s", fill: 92, dur: "1.7s", del: "0s" },
  { label: "Connection 2", speed: "5.8 MB/s", fill: 84, dur: "2.1s", del: "0.4s" },
  { label: "Connection 3", speed: "6.6 MB/s", fill: 71, dur: "1.9s", del: "0.9s" },
  { label: "Connection 4", speed: "6.1 MB/s", fill: 88, dur: "2.3s", del: "1.3s" },
];

/** Loops 0 → 100 with a hold at the end, like a download that keeps finishing. */
function useLoopProgress() {
  const reduced = usePrefersReducedMotion();
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduced) {
      const id = requestAnimationFrame(() => setP(100));
      return () => cancelAnimationFrame(id);
    }
    let raf = 0;
    let start: number | null = null;
    const DURATION = 9000;
    const HOLD = 3000;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const el = (ts - start) % (DURATION + HOLD);
      if (el <= DURATION) {
        const t = el / DURATION;
        const eased = 1 - Math.pow(1 - t, 2.1);
        setP(eased * 100);
      } else {
        setP(100);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return p;
}

function StreamsViz() {
  const { ref, inView } = useInView<HTMLDivElement>(0.35);
  const p = useLoopProgress();

  const status =
    p < 6
      ? { text: "Starting…", tone: "text-slate-400" }
      : p < 88
        ? { text: "Downloading — 4 streams in parallel", tone: "text-slate-300" }
        : p < 100
          ? { text: "Almost complete — final segments", tone: "text-bamber" }
          : { text: "Complete — 4.2 GB in 00:38", tone: "text-blime" };

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#0c1322] to-[#080d19] p-6 shadow-[0_30px_90px_-30px_rgba(254,118,0,0.35)] sm:p-7"
    >
      {/* file header */}
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-borange/10 text-bamber">
          <FileArchive className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-slate-100">big-archive.zip</p>
          <p className="text-[11px] text-slate-500">4.2 GB · split into 4 streams</p>
        </div>
        {p >= 100 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blime/10 px-2.5 py-1 text-[11px] font-medium text-blime">
            <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" /> Complete
          </span>
        )}
      </div>

      {/* streams */}
      <div className="mt-7 space-y-5">
        {LANES.map((lane, i) => (
          <div key={lane.label}>
            <div className="mb-1.5 flex items-baseline justify-between text-[11px]">
              <span className="text-slate-400">{lane.label}</span>
              <span className="font-medium tabular-nums text-slate-500">{lane.speed}</span>
            </div>
            <div className="relative h-1.5 overflow-visible rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-borange to-bamber transition-[width] duration-[1400ms] ease-out"
                style={{
                  width: inView ? `${lane.fill}%` : "4%",
                  transitionDelay: `${i * 140}ms`,
                }}
              />
              <span
                className="lane-dot absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-bamber shadow-[0_0_10px_2px_rgba(255,179,94,0.55)]"
                style={{ ["--dur" as string]: lane.dur, ["--del" as string]: lane.del }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* overall progress */}
      <div className="mt-8 border-t border-white/[0.06] pt-5">
        <div className="flex items-baseline justify-between">
          <p className={`text-[12px] font-medium ${status.tone}`}>{status.text}</p>
          <p className="font-display text-2xl font-bold tabular-nums text-white">
            {Math.round(p)}
            <span className="text-sm text-slate-500">%</span>
          </p>
        </div>
        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-borange via-bamber to-blime"
            style={{ width: `${p}%` }}
          />
        </div>
      </div>
    </div>
  );
}

const CALLOUTS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Layers,
    title: "Multiple connections",
    body: "Every file is split into parallel streams that adapt to your network.",
  },
  {
    icon: PauseCircle,
    title: "Pause and resume",
    body: "Stop anything and pick it up later — even after restarting the app.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable recovery",
    body: "Dropped connection? Batiaa continues from where it left off, not from zero.",
  },
];

export function Speed() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Speed">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <StreamsViz />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">Speed</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Built to keep things moving.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                One connection is polite. Several is faster. Batiaa splits every file across
                multiple connections, downloads the pieces in parallel, and stitches everything
                back together — byte-perfect, every time.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">
                If a connection drops mid-download, it picks up exactly where it stopped. No
                starting over, no drama, no watching a progress bar crawl backwards.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {CALLOUTS.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-borange/30">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-borange/10 text-bamber">
                  <c.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="mt-3.5 text-[15px] font-semibold text-white">{c.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
