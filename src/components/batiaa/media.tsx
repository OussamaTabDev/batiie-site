import {
  Film,
  Files,
  Info,
  ListVideo,
  Music,
  Play,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./reveal";

const FEATURES: { icon: LucideIcon; label: string }[] = [
  { icon: Film, label: "Video downloads" },
  { icon: Music, label: "Audio extraction" },
  { icon: SlidersHorizontal, label: "Quality selection" },
  { icon: Files, label: "Format selection" },
  { icon: ListVideo, label: "Playlist support" },
];

const QUALITIES = ["2160p", "1440p", "1080p", "720p", "480p"];
const FORMATS = ["MP4", "MKV", "WEBM", "MP3"];

function MediaPanel() {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-gradient-to-b from-[#0c1322] to-[#080d19] p-5 shadow-[0_30px_90px_-30px_rgba(254,118,0,0.35)] sm:p-6">
      {/* thumbnail */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.06]">
        <div className="relative aspect-video bg-gradient-to-br from-[#12234d] via-[#0b1730] to-[#0a0f1e]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 30% 35%, rgba(254,118,0,0.5), transparent), radial-gradient(ellipse 50% 50% at 75% 70%, rgba(255,179,94,0.35), transparent)",
            }}
          />
          {/* faint play glyph in the "video" */}
          <span className="absolute right-4 top-3.5 rounded-md bg-black/40 px-2 py-0.5 text-[11px] font-medium tabular-nums text-slate-200 backdrop-blur-sm">
            12:48
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/35 backdrop-blur-md transition-transform hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-white text-white" aria-hidden="true" />
            </span>
          </div>
          {/* fake timeline */}
          <div className="absolute inset-x-4 bottom-3.5">
            <div className="h-1 rounded-full bg-white/15">
              <div className="h-full w-[38%] rounded-full bg-borange" />
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 truncate text-[13.5px] font-semibold text-slate-100">
        Aurora Skies — Full Concert (2026)
      </p>
      <p className="text-[11.5px] text-slate-500">Playlist · 24 videos · 1.9 GB</p>

      {/* quality + format */}
      <div className="mt-4 space-y-3">
        <div>
          <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
            Quality
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUALITIES.map((q) => (
              <span
                key={q}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium tabular-nums ${
                  q === "1080p"
                    ? "bg-borange text-white"
                    : "bg-white/[0.05] text-slate-400"
                }`}
              >
                {q}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-500">
            Format
          </p>
          <div className="flex flex-wrap gap-1.5">
            {FORMATS.map((f) => (
              <span
                key={f}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium ${
                  f === "MP4" ? "bg-borange text-white" : "bg-white/[0.05] text-slate-400"
                }`}
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 border-t border-white/[0.06] pt-4">
        <span className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-borange px-3.5 text-[12px] font-semibold text-white">
          <ListVideo className="h-3.5 w-3.5" aria-hidden="true" />
          Queue all 24
        </span>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/12 px-3.5 text-[12px] font-medium text-slate-300">
          <Music className="h-3.5 w-3.5" aria-hidden="true" />
          Audio only
        </span>
      </div>
    </div>
  );
}

export function Media() {
  return (
    <section className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Video and audio">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">
                Video & audio
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                More than files.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 text-base leading-relaxed text-slate-400">
                Save supported video and audio content straight from the web. Pick the quality
                and format you want, extract just the audio, or grab an entire playlist in one
                go — Batiaa queues it all and keeps it organized.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {FEATURES.map((f) => (
                  <li
                    key={f.label}
                    className="flex items-center gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2.5 text-[13.5px] font-medium text-slate-200"
                  >
                    <f.icon className="h-4 w-4 shrink-0 text-bamber" aria-hidden="true" />
                    {f.label}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-[13px] leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
                Only download content you have the right to download, and respect the terms of
                the services you use.
              </p>
            </Reveal>
          </div>
          <Reveal delay={140} className="order-1 lg:order-2">
            <MediaPanel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
