import { useId } from "react";

type LogoProps = {
  size?: number;
  animated?: boolean;
  className?: string;
};

/**
 * The Batiaa snail: a shell drawn as a circular progress ring,
 * a body leaning forward, and speed trails behind it.
 */
export function SnailLogo({ size = 40, animated = false, className = "" }: LogoProps) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-shell`} x1="20" y1="12" x2="46" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5B8CFF" />
          <stop offset="1" stopColor="#4FD8E8" />
        </linearGradient>
        <linearGradient id={`${id}-body`} x1="12" y1="42" x2="56" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4E82FF" />
          <stop offset="1" stopColor="#2E5FE0" />
        </linearGradient>
      </defs>

      {/* speed trails */}
      <g className={animated ? "anim-snail-lines" : undefined} opacity={animated ? undefined : 0}>
        <line x1="2.5" y1="24" x2="10" y2="24" stroke="#4FD8E8" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="1.5" y1="31" x2="7.5" y2="31" stroke="#B7F444" strokeWidth="2.6" strokeLinecap="round" />
        <line x1="3.5" y1="38" x2="9.5" y2="38" stroke="#4FD8E8" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* shell: circular progress */}
      <circle cx="33" cy="25" r="12.5" stroke="rgba(148,163,204,0.20)" strokeWidth="5.5" />
      <path
        d="M33 12.5 A12.5 12.5 0 1 1 20.93 21.76"
        stroke={`url(#${id}-shell)`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />

      {/* body */}
      <g className={animated ? "anim-snail-body" : undefined}>
        <path
          d="M12.5 44 C14.5 49.5 23 52.5 32.5 52 C42 51.5 48.5 47 51 39.5"
          stroke={`url(#${id}-body)`}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path d="M50.4 37.6 L54.3 30.6" stroke="#4FD8E8" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M52.3 39 L58.1 34.2" stroke="#4FD8E8" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="54.9" cy="29.7" r="1.7" fill="#B7F444" />
        <circle cx="58.9" cy="33.4" r="1.7" fill="#B7F444" />
      </g>
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-semibold lowercase tracking-tight ${className}`}>
      batiaa
    </span>
  );
}

type RingProps = {
  /** 0 – 1 */
  progress: number;
  size?: number;
  strokeWidth?: number;
  complete?: boolean;
  className?: string;
};

/** The shell progress ring used across the app UI. */
export function ShellRing({
  progress,
  size = 28,
  strokeWidth = 3.4,
  complete = false,
  className = "",
}: RingProps) {
  const id = useId();
  const C = 2 * Math.PI * 16;
  const clamped = Math.min(Math.max(progress, 0), 1);
  return (
    <svg
      viewBox="0 0 36 36"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor={complete ? "#CBF76A" : "#5B8CFF"} />
          <stop offset="1" stopColor={complete ? "#8FDB35" : "#4FD8E8"} />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="16" stroke="rgba(148,163,204,0.20)" strokeWidth={strokeWidth} fill="none" />
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke={`url(#${id}-g)`}
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={C}
        strokeDashoffset={C * (1 - clamped)}
        transform="rotate(-90 18 18)"
        style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.3,0.7,0.3,1)" }}
      />
      {complete && (
        <path
          d="M11.6 18.6l4.1 4.1 8.7-9.2"
          stroke="#B7F444"
          strokeWidth="2.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
