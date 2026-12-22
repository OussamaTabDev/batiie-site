import {
  ArrowRight,
  Inbox,
  MousePointerClick,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BrowserBadge } from "./browser-icons";
import { Reveal } from "./reveal";

const BROWSERS = [
  { brand: "chrome" as const, name: "Chrome" },
  { brand: "edge" as const, name: "Microsoft Edge" },
  { brand: "firefox" as const, name: "Firefox" },
];

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: MousePointerClick,
    title: "Click download",
    body: "Start any download in your browser, like you always do.",
  },
  {
    icon: Inbox,
    title: "Batiaa receives it",
    body: "The extension hands the link over — no copying and pasting.",
  },
  {
    icon: Zap,
    title: "The download begins",
    body: "Batiaa takes over with full speed, queues, and progress.",
  },
];

export function Browsers() {
  return (
    <section
      id="browsers"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label="Browser integration"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">
            Browser integration
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your browser. Your downloads. Together.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Add the Batiaa extension and every download lands in the right place — caught
            automatically and handed to Batiaa at full speed.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {BROWSERS.map((b, i) => (
            <Reveal key={b.brand} delay={i * 100}>
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-7 text-center transition-colors hover:border-borange/30">
                <BrowserBadge brand={b.brand} className="h-14 w-14" />
                <h3 className="text-[15px] font-semibold text-white">{b.name}</h3>
                <p className="text-[13px] leading-relaxed text-slate-400">
                  One click in the browser. Batiaa takes it from there.
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* flow */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 lg:flex-row lg:items-center">
            {STEPS.map((s, i) => (
              <div key={s.title} className="contents">
                <div className="flex flex-1 items-center gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-borange/10 text-bamber">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
                      Step {i + 1}
                    </p>
                    <p className="text-[14px] font-semibold text-white">{s.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-snug text-slate-400">{s.body}</p>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden h-5 w-5 shrink-0 rotate-90 text-slate-600 lg:rotate-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2.5 text-center text-[13px] leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>
              Because links come straight from your own browser session, downloads that need you
              to be signed in keep working. Your browser data stays in your browser.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
