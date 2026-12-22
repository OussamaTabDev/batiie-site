"use client";

import { useState } from "react";
import {
  Clock3,
  FolderTree,
  Gauge,
  ListOrdered,
  PauseCircle,
  Layers,
  type LucideIcon,
} from "lucide-react";
import { AppWindow, type AppVariant } from "./app-window";
import { Reveal } from "./reveal";

const TABS: {
  id: AppVariant;
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  points: string[];
}[] = [
  {
    id: "paused",
    icon: PauseCircle,
    label: "Pause & resume",
    title: "Life happens. Downloads can wait.",
    body: "Pause anything and resume exactly where it stopped — even after closing Batiaa completely.",
    points: ["Survives app restarts", "Pause one, or pause everything", "Resumes from the exact byte"],
  },
  {
    id: "queue",
    icon: ListOrdered,
    label: "Queues",
    title: "Put your downloads in line.",
    body: "Order downloads the way that makes sense to you, then let Batiaa work through the list.",
    points: ["Reorder at any time", "Choose how many run at once", "Queue entire batches"],
  },
  {
    id: "schedule",
    icon: Clock3,
    label: "Scheduling",
    title: "Big downloads don't have to be daytime news.",
    body: "Start, stop, or slow things down at times you choose — and shut down when it's all done.",
    points: ["Start and stop times", "Evening speed caps", "Optional shutdown when finished"],
  },
  {
    id: "limits",
    icon: Gauge,
    label: "Speed limits",
    title: "Fast for you. Polite to everyone else.",
    body: "Cap the total bandwidth or a single download, so the rest of your network stays happy.",
    points: ["Global and per-download caps", "One-click limits", "Works with schedules"],
  },
  {
    id: "batch",
    icon: Layers,
    label: "Batch downloads",
    title: "One link is nice. Fifty is a Tuesday.",
    body: "Paste a list of links or drop in a file — Batiaa turns it into one clean, organized queue.",
    points: ["Paste multiple links", "Import lists from text files", "Playlists become batches"],
  },
  {
    id: "organize",
    icon: FolderTree,
    label: "Auto-organize",
    title: "Everything ends up where it belongs.",
    body: "Files sort themselves into the right folders automatically — you never rename or dig around.",
    points: ["Rules by file type", "Custom destination folders", "Respects your existing folders"],
  },
];

export function Control() {
  const [active, setActive] = useState<AppVariant>("paused");
  const current = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section
      id="control"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label="Download control"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">Control</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            You're in control.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Downloads shouldn't manage you. Queue them, schedule them, slow them down — or let
            Batiaa sort everything into the right folder on its own.
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* tabs */}
          <Reveal>
            <div
              role="tablist"
              aria-label="Control features"
              className="slim-scroll flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {TABS.map((t) => {
                const selected = t.id === active;
                return (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(t.id)}
                    onMouseEnter={() => setActive(t.id)}
                    onFocus={() => setActive(t.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 lg:w-full ${
                      selected
                        ? "border-borange/50 bg-borange/10 shadow-[0_0_0_1px_rgba(254,118,0,0.25),0_10px_30px_-12px_rgba(254,118,0,0.5)]"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14] hover:bg-white/[0.045]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        selected ? "bg-borange/25 text-bamber" : "bg-white/[0.05] text-slate-400"
                      }`}
                    >
                      <t.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span
                        className={`block text-[13.5px] font-semibold ${
                          selected ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {t.label}
                      </span>
                      <span className="hidden text-[12px] text-slate-500 lg:block">
                        {t.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* preview + details */}
          <Reveal delay={120}>
            <div className="lg:sticky lg:top-24">
              <AppWindow variant={active} />
              <div key={active} className="panel-in mt-6">
                <h3 className="font-display text-lg font-semibold text-white">{current.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{current.body}</p>
                <ul className="mt-3.5 flex flex-wrap gap-x-5 gap-y-1.5">
                  {current.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center gap-1.5 text-[13px] text-slate-300"
                    >
                      <span className="h-1 w-1 rounded-full bg-blime" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
