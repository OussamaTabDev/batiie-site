import {
  ArrowRight,
  Globe,
  Clock3,
  FolderTree,
  Languages,
  Layers,
  ListOrdered,
  Pause,
  Play,
  PanelBottom,
  SlidersHorizontal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BrowserBadge } from "./browser-icons";
import { Reveal } from "./reveal";

/* ---------- mini visuals (decorative) ---------- */

function MiniStreams() {
  return (
    <div className="space-y-2" aria-hidden="true">
      {[85, 60, 72, 45].map((w, i) => (
        <div key={i} className="relative h-1.5 rounded-full bg-white/[0.07]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-borange to-bamber"
            style={{ width: `${w}%` }}
          />
          <span
            className="lane-dot absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-bamber"
            style={{ ["--dur" as string]: `${1.6 + i * 0.25}s`, ["--del" as string]: `${i * 0.3}s` }}
          />
        </div>
      ))}
    </div>
  );
}

function MiniPausePlay() {
  return (
    <div className="flex items-center gap-2" aria-hidden="true">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-borange text-white shadow-[0_0_18px_rgba(254,118,0,0.45)]">
        <Play className="ml-0.5 h-4 w-4 fill-current" />
      </span>
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-slate-300">
        <Pause className="h-4 w-4" />
      </span>
      <span className="ml-1 h-1.5 w-24 rounded-full bg-white/[0.08]">
        <span className="block h-full w-2/3 rounded-full bg-gradient-to-r from-borange to-bamber" />
      </span>
    </div>
  );
}

function MiniBrowserFlow() {
  return (
    <div className="flex items-center gap-2.5" aria-hidden="true">
      <BrowserBadge brand="chrome" className="h-8 w-8" />
      <BrowserBadge brand="edge" className="h-8 w-8" />
      <BrowserBadge brand="firefox" className="h-8 w-8" />
      <ArrowRight className="h-4 w-4 text-slate-600" />
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-blime/40 bg-blime/10">
        <Zap className="h-3.5 w-3.5 text-blime" />
      </span>
    </div>
  );
}

function MiniEq() {
  return (
    <div className="flex items-end gap-2" aria-hidden="true">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-borange/15 text-bamber">
        <Play className="ml-0.5 h-4 w-4 fill-current" />
      </span>
      <span className="anim-eq flex h-9 items-end gap-1">
        {[0.9, 0.5, 1, 0.65, 0.8, 0.45].map((h, i) => (
          <span
            key={i}
            className="w-1 rounded-full bg-bamber/70"
            style={{ height: `${h * 100}%`, animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </span>
      <span className="ml-1 rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[10px] text-slate-400">
        MP4 · MP3
      </span>
    </div>
  );
}

function MiniQueue() {
  return (
    <div className="space-y-1.5" aria-hidden="true">
      {["Night sync", "Lectures", "Backups"].map((q, i) => (
        <div
          key={q}
          className="flex items-center gap-2 rounded-md bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-slate-300"
        >
          <span className="flex h-4 w-4 items-center justify-center rounded bg-borange/25 text-[9px] font-bold text-bamber">
            {i + 1}
          </span>
          {q}
          <Clock3 className="ml-auto h-3 w-3 text-slate-600" />
        </div>
      ))}
    </div>
  );
}

function MiniGauge() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <svg viewBox="0 0 80 44" className="h-11 w-20">
        <path d="M8 40 A32 32 0 0 1 72 40" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="6" strokeLinecap="round" />
        <path
          d="M8 40 A32 32 0 0 1 58 13.5"
          fill="none"
          stroke="#ffb35e"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="58" cy="13.5" r="4" fill="#b7f444" />
      </svg>
      <span className="font-mono text-[11px] text-slate-400">
        12 MB/s
        <br />
        cap
      </span>
    </div>
  );
}

function MiniBatch() {
  return (
    <div className="grid w-fit grid-cols-3 gap-1.5" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className={`flex h-6 w-8 items-center justify-center rounded ${
            i === 8
              ? "bg-blime/15 text-blime"
              : i < 5
                ? "bg-borange/20 text-bamber"
                : "bg-white/[0.05] text-slate-600"
          }`}
        >
          <span className="text-[9px] font-bold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
        </span>
      ))}
    </div>
  );
}

function MiniFolders() {
  return (
    <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
      {["Videos", "Music", "Docs"].map((f) => (
        <span
          key={f}
          className="flex items-center gap-1 rounded-md bg-white/[0.05] px-2 py-1 text-[10.5px] text-slate-300"
        >
          <FolderTree className="h-3 w-3 text-bamber" />
          {f}
        </span>
      ))}
      <ArrowRight className="h-3.5 w-3.5 text-slate-600" />
      <span className="rounded-md bg-blime/10 px-2 py-1 text-[10.5px] font-medium text-blime">sorted</span>
    </div>
  );
}

function MiniTray() {
  return (
    <div className="flex items-center gap-2" aria-hidden="true">
      <span className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
        <PanelBottom className="h-4 w-4 text-slate-400" />
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-blime opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-blime" />
        </span>
      </span>
      <span className="text-[11px] text-slate-500">always in the tray</span>
    </div>
  );
}

function MiniLanguages() {
  return (
    <div className="flex items-baseline gap-3" aria-hidden="true">
      <span className="font-display text-2xl font-bold text-white">Aa</span>
      <span className="font-arabic text-2xl font-semibold text-bamber">بطيء</span>
      <span className="rounded-md bg-white/[0.05] px-2 py-1 text-[10.5px] text-slate-400">RTL ready</span>
    </div>
  );
}

/* ---------- cards ---------- */

type Card = {
  icon: LucideIcon;
  title: string;
  body: string;
  visual: React.ReactNode;
  span?: string;
};

const CARDS: Card[] = [
  {
    icon: Zap,
    title: "Multi-connection downloads",
    body: "Files split into parallel streams that finish faster.",
    visual: <MiniStreams />,
    span: "lg:col-span-2",
  },
  {
    icon: Pause,
    title: "Pause & resume",
    body: "Stop and continue anything — even after a restart.",
    visual: <MiniPausePlay />,
  },
  {
    icon: Globe,
    title: "Browser integration",
    body: "Chrome, Edge, and Firefox hand downloads over automatically.",
    visual: <MiniBrowserFlow />,
  },
  {
    icon: Play,
    title: "Video & audio",
    body: "Save supported video and audio, with quality and format options.",
    visual: <MiniEq />,
    span: "lg:col-span-2",
  },
  {
    icon: ListOrdered,
    title: "Queues & scheduling",
    body: "Line downloads up and let them run on your clock.",
    visual: <MiniQueue />,
  },
  {
    icon: SlidersHorizontal,
    title: "Speed limits",
    body: "Global and per-download caps keep the network friendly.",
    visual: <MiniGauge />,
  },
  {
    icon: Layers,
    title: "Batch downloads",
    body: "Paste a list once — Batiaa queues all of it.",
    visual: <MiniBatch />,
  },
  {
    icon: FolderTree,
    title: "Auto-classification",
    body: "Files land in the right folder by themselves.",
    visual: <MiniFolders />,
  },
  {
    icon: PanelBottom,
    title: "System tray",
    body: "Lives quietly in the tray, with optional autostart.",
    visual: <MiniTray />,
  },
  {
    icon: Languages,
    title: "Multiple languages",
    body: "Including Arabic with full right-to-left support.",
    visual: <MiniLanguages />,
  },
];

export function Bento() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Feature overview">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">Features</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything. In one tidy shell.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            The full toolkit — without the clutter.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 70} className={c.span ?? ""}>
              <div className="group h-full rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.03] to-transparent p-5 transition-all duration-200 hover:border-borange/40 hover:bg-borange/[0.04]">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-borange/10 text-bamber transition-colors group-hover:bg-borange/20">
                    <c.icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[14.5px] font-semibold text-white">{c.title}</h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-400">{c.body}</p>
                <div className="mt-4">{c.visual}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
