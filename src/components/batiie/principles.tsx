"use client";

import { EyeOff, MegaphoneOff, UserX, Zap, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";
import { useLang } from "./lang";

const ICONS: LucideIcon[] = [MegaphoneOff, UserX, EyeOff, Zap];

export function Principles() {
  const { t } = useLang();
  return (
    <section className="relative border-b border-white/[0.05] py-20 sm:py-24" aria-label={t.principles.aria}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.principles.h2}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {t.principles.items.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={p.title} delay={i * 90}>
                <div className="flex flex-col items-center gap-3 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-borange/25 bg-borange/10 text-bamber">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] font-semibold text-white">{p.title}</h3>
                  <p className="max-w-[26ch] text-sm leading-relaxed text-slate-400">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
