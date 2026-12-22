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
import { useLang } from "./lang";

const TAB_META: { id: AppVariant; icon: LucideIcon }[] = [
  { id: "paused", icon: PauseCircle },
  { id: "queue", icon: ListOrdered },
  { id: "schedule", icon: Clock3 },
  { id: "limits", icon: Gauge },
  { id: "batch", icon: Layers },
  { id: "organize", icon: FolderTree },
];

export function Control() {
  const { t } = useLang();
  const [active, setActive] = useState<AppVariant>("paused");
  const tabIndex = Math.max(
    TAB_META.findIndex((m) => m.id === active),
    0
  );
  const current = t.control.tabs[tabIndex];
  const currentMeta = TAB_META[tabIndex];

  return (
    <section
      id="control"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label={t.control.aria}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">{t.control.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.control.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            {t.control.sub}
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
          {/* tabs */}
          <Reveal className="min-w-0">
            <div
              role="tablist"
              aria-label={t.control.tablist}
              className="slim-scroll flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {TAB_META.map((m, i) => {
                const tab = t.control.tabs[i];
                const selected = m.id === active;
                return (
                  <button
                    key={m.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(m.id)}
                    onMouseEnter={() => setActive(m.id)}
                    onFocus={() => setActive(m.id)}
                    className={`flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all duration-200 lg:w-full ${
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
                      <m.icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span
                        className={`block text-[13.5px] font-semibold ${
                          selected ? "text-white" : "text-slate-300"
                        }`}
                      >
                        {tab.label}
                      </span>
                      <span className="hidden text-[12px] text-slate-500 lg:block">
                        {tab.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* preview + details */}
          <Reveal delay={120} className="min-w-0">
            <div className="lg:sticky lg:top-24">
              <AppWindow variant={active} />
              <div key={currentMeta.id + current.title} className="panel-in mt-6">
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
