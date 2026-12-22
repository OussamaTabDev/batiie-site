import { Check, Download, Terminal, type LucideIcon } from "lucide-react";
import { Reveal } from "./reveal";

const RELEASES_URL = "https://github.com/batiaa/batiaa/releases";

function WindowsGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.2L21 3v8.5h-9.5V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.3v-7.2Z" />
    </svg>
  );
}

const WINDOWS_POINTS = ["Windows 10 & 11", "Easy installer", "Desktop & tray integration"];

const LINUX_POINTS: { icon: LucideIcon; text: string }[] = [
  { icon: Check, text: "Native packages" },
  { icon: Check, text: "Multiple distribution formats" },
  { icon: Check, text: "Modern desktop support" },
];

const LINUX_FORMATS = [".deb", ".rpm", "AppImage", "Portable"];

export function Platforms() {
  return (
    <section
      id="download"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label="Platforms and download"
    >
      <div id="platforms" className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">Platforms</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Right at home on your desktop.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Native builds for the desktops you actually use — no browser wrapper, no pretending.
          </p>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          {/* Windows */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl border border-borange/25 bg-gradient-to-b from-borange/[0.08] to-transparent p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-borange/15 text-[#7fb2ff]">
                  <WindowsGlyph />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Windows</h3>
                  <p className="text-[12.5px] text-slate-400">Windows 10 & 11</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {WINDOWS_POINTS.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-[13.5px] text-slate-300">
                    <Check className="h-4 w-4 shrink-0 text-blime" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-borange text-[14px] font-semibold text-white shadow-[0_12px_36px_-10px_rgba(254,118,0,0.7)] transition-colors hover:bg-borange-strong"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download for Windows
              </a>
              <p className="mt-3 text-center text-[11.5px] text-slate-500">Installer · 64-bit</p>
            </div>
          </Reveal>

          {/* Linux */}
          <Reveal delay={100}>
            <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.06] text-bamber">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Linux</h3>
                  <p className="text-[12.5px] text-slate-400">Modern desktop support</p>
                </div>
              </div>
              <ul className="mt-6 space-y-2.5">
                {LINUX_POINTS.map((pt) => (
                  <li key={pt.text} className="flex items-center gap-2.5 text-[13.5px] text-slate-300">
                    <pt.icon className="h-4 w-4 shrink-0 text-blime" aria-hidden="true" />
                    {pt.text}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {LINUX_FORMATS.map((f) => (
                  <span
                    key={f}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] text-[14px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download for Linux
              </a>
              <p className="mt-3 text-center text-[11.5px] text-slate-500">Pick your format at release</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <p className="mt-8 text-center text-[13px] text-slate-500">
            Free · No account · Built with Rust — light on resources
          </p>
        </Reveal>
      </div>
    </section>
  );
}
