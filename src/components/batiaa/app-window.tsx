"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  Activity,
  CircleCheck,
  Clock3,
  Disc3,
  Download,
  Film,
  FolderArchive,
  FolderTree,
  Link2,
  Package,
  Pause,
  Play,
  Plus,
  Power,
  Settings2,
  GripVertical,
  ArrowDownToLine,
  type LucideIcon,
} from "lucide-react";
import { ShellRing, SnailLogo } from "./logo";
import { usePrefersReducedMotion } from "@/hooks/batiaa";

export type AppVariant =
  | "main"
  | "paused"
  | "queue"
  | "schedule"
  | "limits"
  | "batch"
  | "organize";

/* ---------- small building blocks ---------- */

function Chip({
  tone = "slate",
  children,
}: {
  tone?: "slate" | "blue" | "lime" | "amber";
  children: ReactNode;
}) {
  const tones = {
    slate: "bg-white/[0.06] text-slate-300",
    blue: "bg-borange/15 text-[#8fb0ff]",
    lime: "bg-blime/10 text-blime",
    amber: "bg-amber-400/10 text-amber-300",
  } as const;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

function Bar({ value, tone = "blue" }: { value: number; tone?: "blue" | "lime" | "dim" }) {
  const tones = {
    blue: "bg-gradient-to-r from-borange to-bamber",
    lime: "bg-blime/80",
    dim: "bg-white/20",
  } as const;
  return (
    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.07]">
      <div
        className={`h-full rounded-full transition-[width] duration-700 ${tones[tone]}`}
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}

function Row({
  icon: Icon,
  iconTone = "cyan",
  name,
  meta,
  right,
  children,
}: {
  icon: LucideIcon;
  iconTone?: "cyan" | "lime" | "slate" | "amber";
  name: string;
  meta?: string;
  right?: ReactNode;
  children?: ReactNode;
}) {
  const tones = {
    cyan: "bg-borange/10 text-bamber",
    lime: "bg-blime/10 text-blime",
    slate: "bg-white/[0.05] text-slate-400",
    amber: "bg-amber-400/10 text-amber-300",
  } as const;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5">
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tones[iconTone]}`}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-[12.5px] font-medium text-slate-100">{name}</p>
          {meta && (
            <p className="shrink-0 text-[10.5px] tabular-nums text-slate-500">{meta}</p>
          )}
        </div>
        {children}
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}

function Switch({ on = false }: { on?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block h-4.5 w-8 shrink-0 rounded-full transition-colors ${
        on ? "bg-borange" : "bg-white/15"
      }`}
    >
      <span
        className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white transition-all ${
          on ? "left-[18px]" : "left-0.5"
        }`}
      />
    </span>
  );
}

function fmtEta(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function SideStat({ speed, eta }: { speed: string; eta: number }) {
  return (
    <div className="hidden w-36 flex-col items-end sm:flex">
      <p className="text-[11px] font-semibold tabular-nums text-slate-200">
        {speed} <span className="font-normal text-slate-500">MB/s</span>
      </p>
      <p className="text-[10px] tabular-nums text-slate-500">ETA {fmtEta(eta)}</p>
    </div>
  );
}

/* ---------- variant contents ---------- */

function MainContent() {
  const reduced = usePrefersReducedMotion();
  const [t, setT] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setT((v) => v + 1), 900);
    return () => clearInterval(id);
  }, [reduced]);

  const p1 = Math.min(82 + t * 0.045, 96.5);
  const s1 = 18.2 + Math.sin(t / 2.1) * 1.1 + Math.sin(t / 0.8) * 0.45;
  const eta1 = Math.max(30, Math.round(52 + Math.sin(t / 1.6) * 7 + Math.sin(t / 0.9) * 2));
  const p3 = Math.min(46 + t * 0.06, 62);
  const s3 = 6.4 + Math.sin(t / 1.9) * 0.6 + Math.sin(t / 0.7) * 0.25;
  const eta3 = Math.max(60, Math.round(118 + Math.sin(t / 2.2) * 10 + Math.sin(t / 1.1) * 3));

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">
          <Activity className="h-3 w-3" aria-hidden="true" /> 2 active
        </Chip>
        <Chip>
          {(s1 + s3).toFixed(1)} MB/s total
        </Chip>
        <Chip>Limit: off</Chip>
      </div>
      <div className="slim-scroll max-h-[340px] space-y-2 overflow-y-auto pr-1 lg:max-h-none">
        <Row
          icon={Disc3}
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta="6.1 GB · 8 connections"
          right={
            <>
              <SideStat speed={s1.toFixed(1)} eta={eta1} />
              <ShellRing progress={p1 / 100} size={30} />
            </>
          }
        >
          <Bar value={p1} />
        </Row>
        <Row
          icon={FolderArchive}
          iconTone="lime"
          name="design-system-handoff-v12.zip"
          meta="348 MB"
          right={<Chip tone="lime"><CircleCheck className="h-3 w-3" aria-hidden="true" /> Completed</Chip>}
        >
          <Bar value={100} tone="lime" />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta="1.2 GB · 4 connections"
          right={
            <>
              <SideStat speed={s3.toFixed(1)} eta={eta3} />
              <ShellRing progress={p3 / 100} size={30} />
            </>
          }
        >
          <Bar value={p3} />
        </Row>
        <Row
          icon={FolderArchive}
          iconTone="amber"
          name="holiday-photos-2026.tar"
          meta="2.3 GB"
          right={<Chip tone="amber"><Pause className="h-3 w-3" aria-hidden="true" /> Paused</Chip>}
        >
          <Bar value={64} tone="dim" />
        </Row>
        <Row
          icon={Package}
          iconTone="slate"
          name="blender-4.6.2-linux-x64.tar.xz"
          meta="295 MB"
          right={<Chip><Clock3 className="h-3 w-3" aria-hidden="true" /> Queued</Chip>}
        >
          <Bar value={0} tone="dim" />
        </Row>
      </div>
    </>
  );
}

function PausedContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="amber">
          <Pause className="h-3 w-3" aria-hidden="true" /> 2 paused
        </Chip>
        <Chip tone="blue">Resumes from the exact byte</Chip>
      </div>
      <div className="space-y-2">
        <Row
          icon={Disc3}
          iconTone="amber"
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta="6.1 GB · paused 12m ago"
          right={
            <span className="inline-flex h-7 items-center gap-1 rounded-md bg-borange px-2.5 text-[11px] font-semibold text-white">
              <Play className="h-3 w-3" aria-hidden="true" /> Resume
            </span>
          }
        >
          <Bar value={82} tone="dim" />
        </Row>
        <Row
          icon={FolderArchive}
          iconTone="amber"
          name="holiday-photos-2026.tar"
          meta="2.3 GB · paused"
          right={
            <span className="inline-flex h-7 items-center gap-1 rounded-md bg-borange px-2.5 text-[11px] font-semibold text-white">
              <Play className="h-3 w-3" aria-hidden="true" /> Resume
            </span>
          }
        >
          <Bar value={64} tone="dim" />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta="1.2 GB · still running"
          right={
            <div className="hidden w-24 flex-col items-end sm:flex">
              <p className="text-[11px] font-semibold tabular-nums text-slate-200">
                6.4 <span className="font-normal text-slate-500">MB/s</span>
              </p>
              <p className="text-[10px] tabular-nums text-slate-500">ETA 01:58</p>
            </div>
          }
        >
          <Bar value={46} />
        </Row>
      </div>
    </>
  );
}

function QueueContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">Queue · 5 items</Chip>
        <Chip>Runs 2 at a time</Chip>
      </div>
      <div className="space-y-2">
        {[
          { n: 1, name: "ubuntu-24.04.3-desktop-amd64.iso", meta: "6.1 GB", p: 82, active: true },
          { n: 2, name: "Lecture 12 — Scaling Databases (1080p).mp4", meta: "1.2 GB", p: 46, active: true },
          { n: 3, name: "blender-4.6.2-linux-x64.tar.xz", meta: "295 MB", p: 0, active: false },
          { n: 4, name: "adobe-fonts-pack.zip", meta: "84 MB", p: 0, active: false },
          { n: 5, name: "backup-docs-2026.tar", meta: "1.8 GB", p: 0, active: false },
        ].map((q) => (
          <Row
            key={q.n}
            icon={q.active ? Download : Clock3}
            iconTone={q.active ? "cyan" : "slate"}
            name={q.name}
            meta={q.meta}
            right={
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/[0.05] text-slate-500">
                <GripVertical className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            }
          >
            <Bar value={q.p} tone={q.active ? "blue" : "dim"} />
          </Row>
        ))}
      </div>
    </>
  );
}

function ScheduleContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">
          <Clock3 className="h-3 w-3" aria-hidden="true" /> 3 schedules
        </Chip>
      </div>
      <div className="space-y-2">
        {[
          { time: "02:00", label: "Start queue “Night sync”", on: true },
          { time: "07:00", label: "Pause all downloads", on: true },
          { time: "22:30", label: "Limit speed to 5 MB/s", on: false },
        ].map((s) => (
          <div
            key={s.time}
            className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-borange/10 text-bamber">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium text-slate-100">{s.label}</p>
              <p className="text-[10.5px] tabular-nums text-slate-500">Every day · {s.time}</p>
            </div>
            <Switch on={s.on} />
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-white/10 px-3 py-2.5 text-[12px] text-slate-500">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> Add schedule
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-400">
            <Power className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-medium text-slate-100">Shut down when the queue finishes</p>
            <p className="text-[10.5px] text-slate-500">Optional — off by default</p>
          </div>
          <Switch on={false} />
        </div>
      </div>
    </>
  );
}

function LimitsContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">Global limit · 10 MB/s</Chip>
        <Chip>Per-download limits on</Chip>
      </div>
      <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-4">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-medium text-slate-100">Global speed limit</p>
          <p className="text-[11px] tabular-nums text-slate-500">
            now <span className="font-semibold text-slate-200">24.8 MB/s</span>
          </p>
        </div>
        <div className="relative mt-4 h-1.5 rounded-full bg-white/[0.08]">
          <div className="absolute inset-y-0 left-0 w-[42%] rounded-full bg-gradient-to-r from-borange to-bamber" />
          <span className="absolute top-1/2 left-[42%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bamber bg-ink" />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-slate-500">
          <span>0</span>
          <span>10 MB/s</span>
          <span>unlimited</span>
        </div>
      </div>
      <div className="mt-2 space-y-2">
        <Row
          icon={Disc3}
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta="6.1 GB"
          right={<Chip tone="blue">No limit</Chip>}
        >
          <Bar value={82} />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta="1.2 GB"
          right={<Chip>6 MB/s</Chip>}
        >
          <Bar value={46} />
        </Row>
      </div>
    </>
  );
}

function BatchContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">links.txt — 12 files · 482 MB</Chip>
        <Chip tone="lime">
          <CircleCheck className="h-3 w-3" aria-hidden="true" /> 2 done
        </Chip>
      </div>
      <div className="space-y-2">
        {[
          { name: "wallpaper-01.jpg", meta: "4.2 MB", p: 100, done: true },
          { name: "wallpaper-02.jpg", meta: "3.8 MB", p: 100, done: true },
          { name: "wallpaper-03.jpg", meta: "5.1 MB", p: 71, done: false },
          { name: "wallpaper-04.jpg", meta: "4.9 MB", p: 0, done: false },
          { name: "wallpaper-05.jpg", meta: "6.3 MB", p: 0, done: false },
        ].map((f) => (
          <Row
            key={f.name}
            icon={Download}
            iconTone={f.done ? "lime" : f.p > 0 ? "cyan" : "slate"}
            name={f.name}
            meta={f.meta}
            right={
              f.done ? (
                <Chip tone="lime">Done</Chip>
              ) : f.p > 0 ? (
                <Chip tone="blue">Downloading</Chip>
              ) : (
                <Chip>Queued</Chip>
              )
            }
          >
            <Bar value={f.p} tone={f.done ? "lime" : f.p > 0 ? "blue" : "dim"} />
          </Row>
        ))}
        <p className="pl-1 text-[10.5px] text-slate-500">+7 more in the queue</p>
      </div>
    </>
  );
}

function OrganizeContent() {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="blue">Rules: by file type</Chip>
        <Chip>5 folders</Chip>
      </div>
      <div className="space-y-2">
        {[
          { folder: "Videos", file: "Lecture 12 — Scaling Databases.mp4", status: "Sorted", tone: "lime" as const },
          { folder: "Music", file: "Aurora Skies — Live Session.mp3", status: "Sorted", tone: "lime" as const },
          { folder: "Archives", file: "design-system-handoff-v12.zip", status: "Sorted", tone: "lime" as const },
          { folder: "Software", file: "blender-4.6.2-linux-x64.tar.xz", status: "Moving…", tone: "blue" as const },
        ].map((r) => (
          <div
            key={r.file}
            className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-borange/10 text-bamber">
              <FolderTree className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-slate-100">{r.file}</p>
              <p className="text-[10.5px] text-slate-500">→ Downloads/{r.folder}</p>
            </div>
            <Chip tone={r.tone}>{r.status}</Chip>
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/10 px-3 py-2.5 text-[12px] text-slate-500">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> New rule
        </div>
      </div>
    </>
  );
}

/* ---------- window frame ---------- */

const SIDEBAR = [
  { icon: ArrowDownToLine, label: "All downloads", badge: "24", active: false },
  { icon: Download, label: "Downloading", badge: "2", active: true },
  { icon: Clock3, label: "Queued", badge: "4", active: false },
  { icon: CircleCheck, label: "Completed", badge: "128", active: false },
];

const CONTENT: Record<AppVariant, () => ReactNode> = {
  main: MainContent,
  paused: PausedContent,
  queue: QueueContent,
  schedule: ScheduleContent,
  limits: LimitsContent,
  batch: BatchContent,
  organize: OrganizeContent,
};

export function AppWindow({
  variant = "main",
  className = "",
}: {
  variant?: AppVariant;
  className?: string;
}) {
  const Content = CONTENT[variant];
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0d1425] to-[#080c17] shadow-[0_50px_140px_-30px_rgba(254,118,0,0.4)] ${className}`}
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.015] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <SnailLogo size={13} />
          batiaa — Downloads
        </span>
        <span className="ml-auto hidden items-center gap-3 text-slate-600 sm:flex" aria-hidden="true">
          <span className="h-px w-2.5 bg-current" />
          <span className="h-2 w-2 border border-current" />
          <span className="text-[10px] leading-none">✕</span>
        </span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-44 shrink-0 flex-col gap-1 border-r border-white/[0.06] p-3 md:flex">
          {SIDEBAR.map((s) => (
            <span
              key={s.label}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] ${
                s.active
                  ? "bg-borange/15 font-medium text-slate-100"
                  : "text-slate-400"
              }`}
            >
              <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {s.label}
              <span className="ml-auto text-[10px] tabular-nums text-slate-500">{s.badge}</span>
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-slate-400">
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            Settings
          </span>
        </aside>

        {/* main pane */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          {(variant === "main" || variant === "paused" || variant === "batch") && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
              <span className="truncate text-[11.5px] text-slate-500">
                Paste a link — or drop a list of links here
              </span>
              <span className="ml-auto hidden h-6 shrink-0 items-center rounded-md bg-borange px-2.5 text-[10.5px] font-semibold text-white sm:inline-flex">
                Add
              </span>
            </div>
          )}
          <div key={variant} className="panel-in">
            <Content />
          </div>
        </div>
      </div>
    </div>
  );
}
