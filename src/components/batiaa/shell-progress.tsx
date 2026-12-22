"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CircleCheck, RotateCcw } from "lucide-react";
import { Reveal } from "./reveal";
import { useInView, usePrefersReducedMotion } from "@/hooks/batiaa";

/* ---------- the big interactive shell ring ---------- */

function DemoRing() {
  const reduced = usePrefersReducedMotion();
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [p, setP] = useState(0);
  const [running, setRunning] = useState(false);
  const rafRef = useRef(0);

  const run = useCallback(() => {
    if (reduced) {
      setP(100);
      return;
    }
    cancelAnimationFrame(rafRef.current);
    setP(0);
    setRunning(true);
    const DURATION = 6200;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const el = ts - start;
      const t = Math.min(el / DURATION, 1);
      // piecewise: quick start, long cruise, gentle finish
      let eased: number;
      if (t < 0.12) eased = (t / 0.12) * 0.1;
      else if (t < 0.82) eased = 0.1 + ((t - 0.12) / 0.7) * 0.82;
      else eased = 0.92 + ((t - 0.82) / 0.18) * 0.08;
      setP(eased * 100);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else setRunning(false);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [reduced]);

  useEffect(() => {
    if (inView && !running && p === 0) {
      const id = requestAnimationFrame(() => run());
      return () => cancelAnimationFrame(id);
    }
  }, [inView, running, p, run]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const complete = p >= 100;
  const state = complete
    ? { label: "Complete", hint: "4.2 GB in 3m 41s", tone: "text-blime" }
    : p < 8
      ? { label: "Starting…", hint: "Reaching connections", tone: "text-slate-300" }
      : p < 90
        ? { label: "Downloading", hint: "24.6 MB/s across 8 connections", tone: "text-bamber" }
        : { label: "Almost complete", hint: "Snapping final segments into place", tone: "text-bamber" };

  const C = 2 * Math.PI * 84;

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative">
        {/* halo */}
        <div
          className={`absolute inset-0 rounded-full blur-2xl transition-opacity duration-700 ${
            complete ? "bg-blime/15 opacity-100" : "bg-borange/25 opacity-100"
          }`}
          aria-hidden="true"
        />
        <svg viewBox="0 0 200 200" className="relative h-56 w-56 sm:h-64 sm:w-64" aria-hidden="true">
          <defs>
            <linearGradient id="demo-ring" x1="30" y1="20" x2="175" y2="180" gradientUnits="userSpaceOnUse">
              <stop stopColor={complete ? "#CBF76A" : "#5B8CFF"} />
              <stop offset="1" stopColor={complete ? "#8FDB35" : "#4FD8E8"} />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="84" stroke="rgba(148,163,204,0.14)" strokeWidth="11" fill="none" />
          <circle
            cx="100"
            cy="100"
            r="84"
            stroke="url(#demo-ring)"
            strokeWidth="11"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - p / 100)}
            transform="rotate(-90 100 100)"
          />
          <text
            x="100"
            y="96"
            textAnchor="middle"
            className="fill-white font-display"
            fontSize="34"
            fontWeight="700"
          >
            {Math.round(p)}%
          </text>
          <text x="100" y="122" textAnchor="middle" className="fill-[#97a2b8]" fontSize="12">
            {complete ? "done" : "of 4.2 GB"}
          </text>
        </svg>
        {complete && (
          <span className="absolute -right-1 -top-1 flex h-10 w-10 items-center justify-center rounded-full border border-blime/40 bg-[#0b1220] shadow-[0_0_30px_rgba(183,244,68,0.35)]">
            <CircleCheck className="h-5 w-5 text-blime" aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="mt-5 text-center" aria-live="polite">
        <p className={`text-[15px] font-semibold ${state.tone}`}>{state.label}</p>
        <p className="mt-0.5 text-[13px] text-slate-500">{state.hint}</p>
      </div>

      <button
        type="button"
        onClick={run}
        disabled={running}
        className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-40"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Replay
      </button>
    </div>
  );
}

/* ---------- the four states ---------- */

const STATES = [
  {
    p: 0.07,
    title: "Starting",
    body: "Waking up, reaching the first connections.",
    tone: "text-slate-200",
  },
  {
    p: 0.47,
    title: "Downloading",
    body: "The arc grows as the data flows in.",
    tone: "text-slate-200",
  },
  {
    p: 0.89,
    title: "Almost complete",
    body: "The final segments snap into place.",
    tone: "text-slate-200",
  },
  {
    p: 1,
    title: "Complete",
    body: "Full circle. Lime, and done.",
    tone: "text-blime",
  },
];

function StateRing({ progress, complete }: { progress: number; complete: boolean }) {
  const C = 2 * Math.PI * 15;
  return (
    <svg viewBox="0 0 36 36" className="h-10 w-10 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`st-${progress}`} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor={complete ? "#CBF76A" : "#5B8CFF"} />
          <stop offset="1" stopColor={complete ? "#8FDB35" : "#4FD8E8"} />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="15" stroke="rgba(148,163,204,0.16)" strokeWidth="4" fill="none" />
      <circle
        cx="18"
        cy="18"
        r="15"
        stroke={`url(#st-${progress})`}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={C * (1 - progress)}
        transform="rotate(-90 18 18)"
      />
      {complete && (
        <path
          d="M11.8 18.5l3.9 3.9 8.3-8.8"
          stroke="#B7F444"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export function ShellProgress() {
  return (
    <section id="shell" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Shell progress system">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <DemoRing />
          </Reveal>
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">
                The shell
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                Progress you can feel.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                The snail's shell is a progress ring — Batiaa's signature. Every download lives
                as a growing arc, from the first connection to the final byte. You never wonder
                how things are going. You can see it, at a glance, from across the room.
              </p>
            </Reveal>
            <div className="mt-8 space-y-3">
              {STATES.map((s, i) => (
                <Reveal key={s.title} delay={140 + i * 80}>
                  <div className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                    <StateRing progress={s.p} complete={s.p >= 1} />
                    <div>
                      <p className={`text-[14px] font-semibold ${s.tone}`}>{s.title}</p>
                      <p className="text-[12.5px] text-slate-500">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
