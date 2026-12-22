import { Download, Terminal } from "lucide-react";
import { GithubGlyph, GITHUB_URL } from "./browser-icons";
import { SnailLogo } from "./logo";
import { Reveal } from "./reveal";

function WindowsGlyphSmall() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.2L21 3v8.5h-9.5V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.3v-7.2Z" />
    </svg>
  );
}

export function FinalCta() {
  return (
    <section
      className="relative overflow-hidden py-28 sm:py-36"
      aria-label="Download Batiaa"
    >
      {/* concentric shell rings */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <svg width="900" height="900" viewBox="0 0 900 900" fill="none" className="opacity-60">
          <g className="anim-spin-slowest" style={{ transformOrigin: "450px 450px" }}>
            <circle cx="450" cy="450" r="230" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
            <circle cx="450" cy="450" r="230" stroke="rgba(255,179,94,0.25)" strokeWidth="2" strokeDasharray="120 1325" strokeLinecap="round" />
          </g>
          <g className="anim-spin-slower" style={{ transformOrigin: "450px 450px" }}>
            <circle cx="450" cy="450" r="320" stroke="rgba(255,255,255,0.045)" strokeWidth="1.5" />
            <circle cx="450" cy="450" r="320" stroke="rgba(254,118,0,0.3)" strokeWidth="2" strokeDasharray="200 1810" strokeLinecap="round" />
          </g>
          <circle cx="450" cy="450" r="410" stroke="rgba(255,255,255,0.035)" strokeWidth="1.5" />
        </svg>
      </div>
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-borange/15 blur-[130px]"
        aria-hidden="true"
      />

      <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6">
        <div className="drop-shadow-[0_0_40px_rgba(254,118,0,0.55)]">
          <SnailLogo size={96} animated />
        </div>

        <h2 className="mt-8 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Ready to move faster?
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          Meet the snail that doesn't believe in being slow.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="https://github.com/batiaa/batiaa/releases"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-borange px-8 text-[16px] font-semibold text-white shadow-[0_18px_60px_-12px_rgba(254,118,0,0.85)] transition-all hover:-translate-y-0.5 hover:bg-borange-strong sm:w-auto"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            Download Batiaa — Free
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <a
            href="https://github.com/batiaa/batiaa/releases"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-4 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <WindowsGlyphSmall />
            Windows
          </a>
          <a
            href="https://github.com/batiaa/batiaa/releases"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-4 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Linux
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 px-4 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <GithubGlyph className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        </div>

        <p className="mt-6 text-[12.5px] text-slate-500">Free · No ads · No account</p>
      </Reveal>
    </section>
  );
}
