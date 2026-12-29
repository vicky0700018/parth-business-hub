import { inrCompact } from "@/lib/erp/format";

export const CHART = {
  blue: "var(--primary)",
  orange: "var(--orange)",
  green: "var(--success)",
  red: "var(--destructive)",
  navy: "var(--navy-deep)",
  purple: "var(--chart-4)",
  teal: "var(--chart-5)",
  gray: "var(--input)",
} as const;

function niceMax(v: number): number {
  if (v <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

export function Legend({ items }: { items: { name: string; color: string }[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
      {items.map((s) => (
        <span key={s.name} className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: s.color }} />
          {s.name}
        </span>
      ))}
    </div>
  );
}

/** Grouped vertical bars. Supports negative values (drawn below the zero line). */
export function BarChart({
  data, series, height = 260, format = inrCompact, signed = false,
}: {
  data: { label: string; values: number[] }[];
  series: { name: string; color: string }[];
  height?: number;
  format?: (n: number) => string;
  /** Colour single-series bars green when positive and red when negative. */
  signed?: boolean;
}) {
  const W = 720;
  const pad = { l: 62, r: 12, t: 14, b: 30 };
  const all = data.flatMap((d) => d.values);
  const max = niceMax(Math.max(0, ...all));
  const min = Math.min(0, ...all) < 0 ? -niceMax(-Math.min(0, ...all)) : 0;
  const innerH = height - pad.t - pad.b;
  const innerW = W - pad.l - pad.r;
  const y = (v: number) => pad.t + ((max - v) / (max - min)) * innerH;
  const ticks = Array.from({ length: 5 }, (_, i) => min + ((max - min) * i) / 4);
  const slot = innerW / Math.max(1, data.length);
  const barW = Math.min(26, (slot * 0.7) / Math.max(1, series.length));
  const empty = all.every((v) => v === 0);

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${height}`} className="h-auto w-full" role="img" aria-label={`Bar chart: ${series.map((s) => s.name).join(", ")}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} stroke="var(--border)" strokeDasharray={t === 0 ? undefined : "3 4"} />
            <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="var(--muted-foreground)">{format(t)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const cx = pad.l + slot * i + slot / 2;
          const groupW = barW * series.length + 3 * (series.length - 1);
          return (
            <g key={d.label}>
              {d.values.map((v, s) => {
                const top = Math.min(y(v), y(0));
                const h = Math.max(v === 0 ? 0 : 2, Math.abs(y(v) - y(0)));
                const color = signed ? (v >= 0 ? CHART.green : CHART.red) : (series[s]?.color ?? CHART.blue);
                return (
                  <rect key={s} x={cx - groupW / 2 + s * (barW + 3)} y={top} width={barW} height={h} rx={3} fill={color} className="transition-opacity hover:opacity-75">
                    <title>{`${d.label} · ${series[s]?.name ?? ""}: ${format(v)}`}</title>
                  </rect>
                );
              })}
              <text x={cx} y={height - 10} textAnchor="middle" fontSize="11" fill="var(--muted-foreground)">{d.label}</text>
            </g>
          );
        })}
        {empty ? (
          <text x={W / 2} y={height / 2} textAnchor="middle" fontSize="13" fill="var(--muted-foreground)">No data for this period</text>
        ) : null}
      </svg>
      {signed ? (
        <Legend items={[{ name: "Profit", color: CHART.green }, { name: "Loss", color: CHART.red }]} />
      ) : (
        <Legend items={series} />
      )}
    </div>
  );
}

export function Donut({
  data, centerLabel, format = (n: number) => String(n),
}: { data: { label: string; value: number; color: string }[]; centerLabel: string; format?: (n: number) => string }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  let offset = 25;
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <svg viewBox="0 0 42 42" className="size-40 shrink-0" role="img" aria-label={`${centerLabel} breakdown`}>
        <circle cx="21" cy="21" r="15.915" fill="none" stroke="var(--muted)" strokeWidth="5" />
        {total > 0
          ? data.filter((d) => d.value > 0).map((d) => {
              const pct = (d.value / total) * 100;
              const el = (
                <circle
                  key={d.label} cx="21" cy="21" r="15.915" fill="none" stroke={d.color} strokeWidth="5"
                  strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={offset}
                >
                  <title>{`${d.label}: ${format(d.value)}`}</title>
                </circle>
              );
              offset -= pct;
              return el;
            })
          : null}
        <text x="21" y="20.5" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="var(--navy)">{format(total)}</text>
        <text x="21" y="25.5" textAnchor="middle" fontSize="2.6" fill="var(--muted-foreground)">{centerLabel}</text>
      </svg>
      <ul className="w-full min-w-0 space-y-2 text-sm">
        {data.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <span className="size-2.5 shrink-0 rounded-sm" style={{ background: d.color }} />
              <span className="truncate">{d.label}</span>
            </span>
            <span className="shrink-0 font-semibold tabular-nums text-foreground">
              {format(d.value)}
              <span className="ml-1.5 text-xs font-normal text-muted-foreground">{total > 0 ? Math.round((d.value / total) * 100) : 0}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Horizontal comparison bars; negative values are drawn in red. */
export function HBars({
  data, format = inrCompact,
}: { data: { label: string; value: number; color?: string; note?: string }[]; format?: (n: number) => string }) {
  const max = Math.max(1, ...data.map((d) => Math.abs(d.value)));
  if (data.length === 0) return <p className="py-8 text-center text-sm text-muted-foreground">No data for this period</p>;
  return (
    <ul className="space-y-3.5">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
            <span className="min-w-0 truncate font-medium text-foreground">{d.label}</span>
            <span className={`shrink-0 font-semibold tabular-nums ${d.value < 0 ? "text-destructive" : "text-foreground"}`}>
              {format(d.value)}
              {d.note ? <span className="ml-1.5 text-xs font-normal text-muted-foreground">{d.note}</span> : null}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${(Math.abs(d.value) / max) * 100}%`, background: d.value < 0 ? CHART.red : (d.color ?? CHART.blue) }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
