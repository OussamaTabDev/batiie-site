import { EyeOff, MegaphoneOff, UserX, Zap, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";

const PRINCIPLES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: MegaphoneOff,
    title: "No ads",
    body: "Your download manager shouldn't feel like a billboard.",
  },
  {
    icon: UserX,
    title: "No account",
    body: "Download without creating another account. You have enough passwords.",
  },
  {
    icon: EyeOff,
    title: "No tracking",
    body: "Your activity is yours. Nothing phones home.",
  },
  {
    icon: Zap,
    title: "Built for speed",
    body: "Multiple connections and smart management, working quietly in the background.",
  },
];

export function Principles() {
  return (
    <section className="relative border-b border-white/[0.05] py-20 sm:py-24" aria-label="Product principles">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Downloads, without the nonsense.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-borange/25 bg-borange/10 text-bamber">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="text-[15px] font-semibold text-white">{p.title}</h3>
                <p className="max-w-[26ch] text-sm leading-relaxed text-slate-400">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
