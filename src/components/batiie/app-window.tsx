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
import { useLang } from "./lang";
import { usePrefersReducedMotion } from "@/hooks/batiie";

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
  tone?: "slate" | "flame" | "lime" | "amber";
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

function Bar({ value, tone = "flame" }: { value: number; tone?: "flame" | "lime" | "dim" }) {
  const tones = {
    blue: "bg-borange",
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
          on ? "end-0.5" : "start-0.5"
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
  const { t } = useLang();
  return (
    <div className="hidden w-36 flex-col items-end sm:flex">
      <p className="text-[11px] font-semibold tabular-nums text-slate-200">
        {speed} <span className="font-normal text-slate-500">{t.app.mbs}</span>
      </p>
      <p className="text-[10px] tabular-nums text-slate-500">
        {t.app.eta} {fmtEta(eta)}
      </p>
    </div>
  );
}

/* ---------- variant contents ---------- */

function MainContent() {
  const { t } = useLang();
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setTick((v) => v + 1), 900);
    return () => clearInterval(id);
  }, [reduced]);

  const p1 = Math.min(82 + tick * 0.045, 96.5);
  const s1 = 18.2 + Math.sin(tick / 2.1) * 1.1 + Math.sin(tick / 0.8) * 0.45;
  const eta1 = Math.max(30, Math.round(52 + Math.sin(tick / 1.6) * 7 + Math.sin(tick / 0.9) * 2));
  const p3 = Math.min(46 + tick * 0.06, 62);
  const s3 = 6.4 + Math.sin(tick / 1.9) * 0.6 + Math.sin(tick / 0.7) * 0.25;
  const eta3 = Math.max(60, Math.round(118 + Math.sin(tick / 2.2) * 10 + Math.sin(tick / 1.1) * 3));

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">
          <Activity className="h-3 w-3" aria-hidden="true" /> {t.app.active2}
        </Chip>
        <Chip>{t.app.totalSpeed.replace("{v}", (s1 + s3).toFixed(1))}</Chip>
        <Chip>{t.app.limitOff}</Chip>
      </div>
      <div className="slim-scroll max-h-[340px] space-y-2 overflow-y-auto pe-1 lg:max-h-none">
        <Row
          icon={Disc3}
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta={t.app.metaIso}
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
          meta={t.app.metaZip}
          right={<Chip tone="lime"><CircleCheck className="h-3 w-3" aria-hidden="true" /> {t.app.completed}</Chip>}
        >
          <Bar value={100} tone="lime" />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta={t.app.metaLecture}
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
          meta={t.app.metaPhotos}
          right={<Chip tone="amber"><Pause className="h-3 w-3" aria-hidden="true" /> {t.app.paused}</Chip>}
        >
          <Bar value={64} tone="dim" />
        </Row>
        <Row
          icon={Package}
          iconTone="slate"
          name="blender-4.6.2-linux-x64.tar.xz"
          meta={t.app.metaBlender}
          right={<Chip><Clock3 className="h-3 w-3" aria-hidden="true" /> {t.app.queued}</Chip>}
        >
          <Bar value={0} tone="dim" />
        </Row>
      </div>
    </>
  );
}

function PausedContent() {
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="amber">
          <Pause className="h-3 w-3" aria-hidden="true" /> {t.app.paused2}
        </Chip>
        <Chip tone="flame">{t.app.exactByte}</Chip>
      </div>
      <div className="space-y-2">
        <Row
          icon={Disc3}
          iconTone="amber"
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta={t.app.pausedIsoMeta}
          right={
            <span className="inline-flex h-7 items-center gap-1 rounded-md bg-borange px-2.5 text-[11px] font-semibold text-white">
              <Play className="h-3 w-3" aria-hidden="true" /> {t.app.resume}
            </span>
          }
        >
          <Bar value={82} tone="dim" />
        </Row>
        <Row
          icon={FolderArchive}
          iconTone="amber"
          name="holiday-photos-2026.tar"
          meta={t.app.pausedPhotosMeta}
          right={
            <span className="inline-flex h-7 items-center gap-1 rounded-md bg-borange px-2.5 text-[11px] font-semibold text-white">
              <Play className="h-3 w-3" aria-hidden="true" /> {t.app.resume}
            </span>
          }
        >
          <Bar value={64} tone="dim" />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta={t.app.stillRunning}
          right={
            <div className="hidden w-24 flex-col items-end sm:flex">
              <p className="text-[11px] font-semibold tabular-nums text-slate-200">
                6.4 <span className="font-normal text-slate-500">{t.app.mbs}</span>
              </p>
              <p className="text-[10px] tabular-nums text-slate-500">
                {t.app.eta} 01:58
              </p>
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
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">{t.app.queue5}</Chip>
        <Chip>{t.app.runs2}</Chip>
      </div>
      <div className="space-y-2">
        {[
          { n: 1, name: "ubuntu-24.04.3-desktop-amd64.iso", meta: t.app.qIso, p: 82, active: true },
          { n: 2, name: "Lecture 12 — Scaling Databases (1080p).mp4", meta: t.app.qLecture, p: 46, active: true },
          { n: 3, name: "blender-4.6.2-linux-x64.tar.xz", meta: t.app.qBlender, p: 0, active: false },
          { n: 4, name: "adobe-fonts-pack.zip", meta: t.app.qFonts, p: 0, active: false },
          { n: 5, name: "backup-docs-2026.tar", meta: t.app.qBackup, p: 0, active: false },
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
            <Bar value={q.p} tone={q.active ? "flame" : "dim"} />
          </Row>
        ))}
      </div>
    </>
  );
}

function ScheduleContent() {
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">
          <Clock3 className="h-3 w-3" aria-hidden="true" /> {t.app.sched3}
        </Chip>
      </div>
      <div className="space-y-2">
        {[
          { time: "02:00", label: t.app.schedNight, on: true },
          { time: "07:00", label: t.app.schedPause, on: true },
          { time: "22:30", label: t.app.schedLimit, on: false },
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
              <p className="text-[10.5px] tabular-nums text-slate-500">
                {t.app.everyDay} · {s.time}
              </p>
            </div>
            <Switch on={s.on} />
          </div>
        ))}
        <div className="flex items-center gap-2 rounded-xl border border-dashed border-white/10 px-3 py-2.5 text-[12px] text-slate-500">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> {t.app.addSchedule}
        </div>
        <div className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-400">
            <Power className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12.5px] font-medium text-slate-100">{t.app.shutdown}</p>
            <p className="text-[10.5px] text-slate-500">{t.app.optionalOff}</p>
          </div>
          <Switch on={false} />
        </div>
      </div>
    </>
  );
}

function LimitsContent() {
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">{t.app.globalLimit}</Chip>
        <Chip>{t.app.perDownloadOn}</Chip>
      </div>
      <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] px-4 py-4">
        <div className="flex items-center justify-between">
          <p className="text-[12.5px] font-medium text-slate-100">{t.app.globalSpeedLimit}</p>
          <p className="text-[11px] tabular-nums text-slate-500">
            {t.app.now} <span className="font-semibold text-slate-200">{t.app.nowSpeed}</span>
          </p>
        </div>
        <div className="relative mt-4 h-1.5 rounded-full bg-white/[0.08]">
          <div className="absolute inset-y-0 start-0 w-[42%] rounded-full bg-borange" />
          <span className="absolute top-1/2 start-[42%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bamber bg-ink rtl:translate-x-1/2" />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] tabular-nums text-slate-500">
          <span>{t.app.scaleZero}</span>
          <span>{t.app.scaleTen}</span>
          <span>{t.app.scaleUnlimited}</span>
        </div>
      </div>
      <div className="mt-2 space-y-2">
        <Row
          icon={Disc3}
          name="ubuntu-24.04.3-desktop-amd64.iso"
          meta={t.app.qIso}
          right={<Chip tone="flame">{t.app.noLimit}</Chip>}
        >
          <Bar value={82} />
        </Row>
        <Row
          icon={Film}
          name="Lecture 12 — Scaling Databases (1080p).mp4"
          meta={t.app.qLecture}
          right={<Chip>{t.app.sixLimit}</Chip>}
        >
          <Bar value={46} />
        </Row>
      </div>
    </>
  );
}

function BatchContent() {
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">{t.app.batchFile}</Chip>
        <Chip tone="lime">
          <CircleCheck className="h-3 w-3" aria-hidden="true" /> {t.app.done2}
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
                <Chip tone="lime">{t.app.done}</Chip>
              ) : f.p > 0 ? (
                <Chip tone="flame">{t.app.downloading}</Chip>
              ) : (
                <Chip>{t.app.queued}</Chip>
              )
            }
          >
            <Bar value={f.p} tone={f.done ? "lime" : f.p > 0 ? "flame" : "dim"} />
          </Row>
        ))}
        <p className="ps-1 text-[10.5px] text-slate-500">{t.app.more7}</p>
      </div>
    </>
  );
}

function OrganizeContent() {
  const { t } = useLang();
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Chip tone="flame">{t.app.rulesType}</Chip>
        <Chip>{t.app.folders5}</Chip>
      </div>
      <div className="space-y-2">
        {[
          { folder: t.app.fVideos, file: "Lecture 12 — Scaling Databases.mp4", status: t.app.sorted, tone: "lime" as const },
          { folder: t.app.fMusic, file: "Aurora Skies — Live Session.mp3", status: t.app.sorted, tone: "lime" as const },
          { folder: t.app.fArchives, file: "design-system-handoff-v12.zip", status: t.app.sorted, tone: "lime" as const },
          { folder: t.app.fSoftware, file: "blender-4.6.2-linux-x64.tar.xz", status: t.app.moving, tone: "flame" as const },
        ].map((r, i) => (
          <div
            key={r.file}
            className="flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-borange/10 text-bamber">
              <FolderTree className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] font-medium text-slate-100">{r.file}</p>
              <p className="text-[10.5px] text-slate-500">
                {[t.app.destVideos, t.app.destMusic, t.app.destArchives, t.app.destSoftware][i]}
              </p>
            </div>
            <Chip tone={r.tone}>{r.status}</Chip>
          </div>
        ))}
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-white/10 px-3 py-2.5 text-[12px] text-slate-500">
          <Plus className="h-3.5 w-3.5" aria-hidden="true" /> {t.app.newRule}
        </div>
      </div>
    </>
  );
}

/* ---------- window frame ---------- */

const SIDEBAR_META: { icon: LucideIcon; badge: string; active: boolean; key: "all" | "downloading" | "queued" | "completed" }[] = [
  { icon: ArrowDownToLine, badge: "24", active: false, key: "all" },
  { icon: Download, badge: "2", active: true, key: "downloading" },
  { icon: Clock3, badge: "4", active: false, key: "queued" },
  { icon: CircleCheck, badge: "128", active: false, key: "completed" },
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
  const { t } = useLang();
  const Content = CONTENT[variant];
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#0b111f] shadow-[0_50px_140px_-30px_rgba(254,118,0,0.4)] ${className}`}
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.015] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
        <span className="ms-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <SnailLogo size={13} />
          {t.app.title}
        </span>
        <span className="ms-auto hidden items-center gap-3 text-slate-600 sm:flex" aria-hidden="true">
          <span className="h-px w-2.5 bg-current" />
          <span className="h-2 w-2 border border-current" />
          <span className="text-[10px] leading-none">✕</span>
        </span>
      </div>

      <div className="flex">
        {/* sidebar */}
        <aside className="hidden w-44 shrink-0 flex-col gap-1 border-e border-white/[0.06] p-3 md:flex">
          {SIDEBAR_META.map((s) => (
            <span
              key={s.key}
              className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] ${
                s.active
                  ? "bg-borange/15 font-medium text-slate-100"
                  : "text-slate-400"
              }`}
            >
              <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {t.app.sidebar[s.key]}
              <span className="ms-auto text-[10px] tabular-nums text-slate-500">{s.badge}</span>
            </span>
          ))}
          <span className="mt-auto flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-slate-400">
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t.app.sidebar.settings}
          </span>
        </aside>

        {/* main pane */}
        <div className="min-w-0 flex-1 p-3 sm:p-4">
          {(variant === "main" || variant === "paused" || variant === "batch") && (
            <div className="mb-3 flex items-center gap-2 rounded-lg border border-white/[0.07] bg-white/[0.03] px-3 py-2">
              <Link2 className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
              <span className="truncate text-[11.5px] text-slate-500">
                {t.app.paste}
              </span>
              <span className="ms-auto hidden h-6 shrink-0 items-center rounded-md bg-borange px-2.5 text-[10.5px] font-semibold text-white sm:inline-flex">
                {t.app.add}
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
