import { CloudOff, EyeOff, Globe, Laptop, MegaphoneOff, UserX, VenetianMask, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";

const ITEMS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: UserX,
    title: "No accounts",
    body: "There's nothing to sign up for. Install and go.",
  },
  {
    icon: MegaphoneOff,
    title: "No advertising",
    body: "No banners, no sponsored results, no upsells.",
  },
  {
    icon: EyeOff,
    title: "No analytics or telemetry",
    body: "Batiaa doesn't collect usage data — nothing to track you with.",
  },
  {
    icon: VenetianMask,
    title: "No unnecessary tracking",
    body: "The app manages your downloads. That's all it watches.",
  },
];

export function Privacy() {
  return (
    <section
      id="privacy"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.05] py-24 sm:py-32"
      aria-label="Privacy"
    >
      {/* calm glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-bamber/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">Privacy</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your downloads are your business.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Batiaa has no accounts, no advertising, no analytics, and no telemetry. Files move
            from the internet straight to your machine — there's no server of ours in the
            middle, and that's the whole story.
          </p>
        </Reveal>

        {/* direct-connection metaphor */}
        <Reveal delay={120}>
          <div className="mx-auto mt-14 flex max-w-2xl items-center gap-3 sm:gap-5">
            <div className="flex flex-col items-center gap-2">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-slate-300 sm:h-20 sm:w-20">
                <Globe className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium text-slate-500">The internet</span>
            </div>

            <div className="relative flex-1">
              <div
                className="h-px w-full bg-gradient-to-r from-transparent via-bamber/50 to-transparent"
                aria-hidden="true"
              />
              <div
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-[#070b14] px-3 py-1.5 text-[10.5px] font-medium text-slate-400"
              >
                <CloudOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                no middleman server
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blime/30 bg-blime/[0.06] text-blime sm:h-20 sm:w-20">
                <Laptop className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-medium text-slate-500">Your machine</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300">
                  <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <h3 className="text-[14.5px] font-semibold text-white">{item.title}</h3>
                <p className="max-w-[30ch] text-[13px] leading-relaxed text-slate-400">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
