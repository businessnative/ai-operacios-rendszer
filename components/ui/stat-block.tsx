import * as React from "react";
import { cn } from "./cn";
import { CountUp } from "../fx/count-up";

export interface StatBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string | number;
  label: string;
  /** Optional small mono eyebrow above the value (e.g. "Cél" / "Vállalás"). */
  caption?: string;
  /** Small drawn figure that explains the number (default on). */
  visual?: boolean;
}

export const StatBlock = React.forwardRef<HTMLDivElement, StatBlockProps>(
  function StatBlock({ className, value, label, caption, visual = true, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          // Calm cellular cell: the edge and a soft pool of light follow the
          // pointer (no movement, no shadow), so a stats grid reads in the same
          // language as the other cellular sections.
          "group fx-spot flex flex-col items-center py-8 md:py-12 px-4",
          "transition-colors duration-300 hover:bg-surface-hover",
          className,
        )}
        {...props}
      >
        <div className="relative z-10 flex flex-col items-center">
          {visual ? (
            <div data-fx="fade" aria-hidden="true" className="mb-6 flex h-12 items-center justify-center">
              <StatGlyph value={String(value)} />
            </div>
          ) : null}
          {/* Caption row is always rendered so cells in a mixed grid (some with
              caption, some without) keep an even baseline. Empty captions hold
              the height invisibly. */}
          <div
            className="mb-2 font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-accent-tone"
            aria-hidden={caption ? undefined : true}
          >
            {caption ?? " "}
          </div>
          <div className="font-display font-normal text-4xl sm:text-5xl md:text-6xl text-fg tracking-[-0.02em] leading-none tabular-nums">
            <CountUp value={value} />
          </div>
          <div className="mt-4 font-mono text-[11px] font-bold tracking-[0.18em] uppercase text-fg-dim text-center">
            {label}
          </div>
        </div>
      </div>
    );
  },
);

/* ── The figure that explains the number ─────────────────────────────────────
   Drawn with the motion layer's stroke-draw (`fx-draw`), so it fills while the number
   counts up:
     "99%"    → a ring filled to 99 %
     "5 perc" → a clock dial with a 5-minute sweep
     "48 óra" → two day-rings (2 × 24 h)
     "30 nap" → a month of 30 day-ticks filling one by one
     "12"     → a tally of twelve
   Anything else gets a plain rule. Decorative only (aria-hidden). */

const TRACK = "var(--color-border-strong)";
const INK = "var(--color-accent-tone)";
/** Rendered glyph height in px (the viewBox is 44 units tall). */
const GH = 48;
const C = 22;
const R = 17;

/** Clockwise arc from 12 o'clock covering `f` (0..1) of the circle. */
function arc(f: number, cx = C, cy = C, r = R): string {
  if (f >= 0.999) {
    return `M${cx} ${cy - r} A${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r}`;
  }
  const a = Math.max(f, 0.001) * Math.PI * 2;
  const x = (cx + r * Math.sin(a)).toFixed(2);
  const y = (cy - r * Math.cos(a)).toFixed(2);
  return `M${cx} ${cy - r} A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x} ${y}`;
}

const later = (ms: number): React.CSSProperties => ({
  transitionDelay: `calc(var(--fx-d, 0ms) + ${ms}ms)`,
});

function StatGlyph({ value }: { value: string }) {
  const m = value.match(/^\s*(\d+)(?:[.,]\d+)?[\s ]*(%|\p{L}+)?\s*$/u);
  const num = m ? Number(m[1]) : NaN;
  const unit = (m?.[2] ?? "").toLowerCase();

  // Percentage — ring filled to the value.
  if (unit === "%" && num > 0) {
    return (
      <svg width={GH} height={GH} viewBox="0 0 44 44" fill="none">
        <circle cx={C} cy={C} r={R} stroke={TRACK} strokeWidth="1" />
        <path className="fx-draw" pathLength={1} d={arc(Math.min(num, 100) / 100)} stroke={INK} strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }

  // Minutes — a dial with twelve marks and a sweep of that many minutes.
  if (unit === "perc" && num > 0 && num <= 60) {
    const f = num / 60;
    const a = f * Math.PI * 2;
    const hx = (C + (R - 5) * Math.sin(a)).toFixed(2);
    const hy = (C - (R - 5) * Math.cos(a)).toFixed(2);
    const marks = Array.from({ length: 12 }, (_, i) => {
      const t = (i / 12) * Math.PI * 2;
      const x1 = (C + (R - 3) * Math.sin(t)).toFixed(2);
      const y1 = (C - (R - 3) * Math.cos(t)).toFixed(2);
      const x2 = (C + R * Math.sin(t)).toFixed(2);
      const y2 = (C - R * Math.cos(t)).toFixed(2);
      return `M${x1} ${y1}L${x2} ${y2}`;
    }).join("");
    return (
      <svg width={GH} height={GH} viewBox="0 0 44 44" fill="none">
        <circle cx={C} cy={C} r={R} stroke={TRACK} strokeWidth="1" />
        <path d={marks} stroke={TRACK} strokeWidth="1" />
        <path className="fx-draw" pathLength={1} d={`M${C} ${C}L${C} ${C - R + 5}`} stroke={TRACK} strokeWidth="1" strokeLinecap="round" />
        <path className="fx-draw" pathLength={1} d={`M${C} ${C}L${hx} ${hy}`} stroke={INK} strokeWidth="1.5" strokeLinecap="round" style={later(250)} />
        <path className="fx-draw" pathLength={1} d={arc(f)} stroke={INK} strokeWidth="2.25" strokeLinecap="round" style={later(250)} />
      </svg>
    );
  }

  // Hours that make whole days — one ring per 24 h.
  if (unit === "óra" && num >= 24 && num % 24 === 0 && num / 24 <= 3) {
    const days = num / 24;
    const r = 10;
    const w = days * 26;
    return (
      <svg width={(w * GH) / 44} height={GH} viewBox={`0 0 ${w} 44`} fill="none">
        {Array.from({ length: days }, (_, i) => {
          const cx = 13 + i * 26;
          return (
            <React.Fragment key={i}>
              <circle cx={cx} cy={C} r={r} stroke={TRACK} strokeWidth="1" />
              <path className="fx-draw" pathLength={1} d={arc(1, cx, C, r)} stroke={INK} strokeWidth="1.75" strokeLinecap="round" style={later(i * 520)} />
            </React.Fragment>
          );
        })}
      </svg>
    );
  }

  // Hours within a day — ring filled to the share of 24 h.
  if (unit === "óra" && num > 0 && num < 24) {
    return (
      <svg width={GH} height={GH} viewBox="0 0 44 44" fill="none">
        <circle cx={C} cy={C} r={R} stroke={TRACK} strokeWidth="1" />
        <path className="fx-draw" pathLength={1} d={arc(num / 24)} stroke={INK} strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }

  // Days — a month of ticks that fill one by one (weeks marked taller).
  if (unit === "nap" && num > 0 && num <= 31) {
    const total = Math.max(30, num);
    const gap = 3;
    const w = (total - 1) * gap + 4;
    return (
      <svg width={(w * GH) / 44} height={GH} viewBox={`0 0 ${w} 44`} fill="none">
        {Array.from({ length: total }, (_, i) => {
          const x = 2 + i * gap;
          const tall = i % 7 === 0;
          const d = `M${x} ${tall ? 12 : 16}L${x} 32`;
          return (
            <React.Fragment key={i}>
              <path d={d} stroke={TRACK} strokeWidth="1" strokeLinecap="round" />
              {i < num ? (
                <path
                  className="fx-draw"
                  pathLength={1}
                  d={d}
                  stroke={INK}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  style={{ ...later(i * 38), transitionDuration: "0.45s" }}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </svg>
    );
  }

  // A plain small count — a tally of that many marks.
  if (unit === "" && num > 0 && num <= 16) {
    const gap = 5;
    const w = (num - 1) * gap + 4;
    return (
      <svg width={(w * GH) / 44} height={GH} viewBox={`0 0 ${w} 44`} fill="none">
        {Array.from({ length: num }, (_, i) => (
          <path
            key={i}
            className="fx-draw"
            pathLength={1}
            d={`M${2 + i * gap} 14L${2 + i * gap} 30`}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ ...later(i * 70), transitionDuration: "0.45s" }}
          />
        ))}
      </svg>
    );
  }

  // Fallback — a rule that draws.
  return (
    <svg width={(54 * GH) / 44} height={GH} viewBox="0 0 54 44" fill="none">
      <path d="M2 22L52 22" stroke={TRACK} strokeWidth="1" strokeLinecap="round" />
      <path className="fx-draw" pathLength={1} d="M2 22L52 22" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
