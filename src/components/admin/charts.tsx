import { cn } from "@/lib/utils";

type Point = { date: string; value: number };

export function Sparkline({
  data,
  height = 48,
  strokeClass = "stroke-blue-500",
  fillClass = "fill-blue-500/20",
  className,
}: {
  data: Point[];
  height?: number;
  strokeClass?: string;
  fillClass?: string;
  className?: string;
}) {
  if (data.length === 0) {
    return (
      <div className={cn("flex h-12 items-center text-xs text-muted-foreground", className)}>
        No data
      </div>
    );
  }
  const width = 240;
  const padding = 2;
  const max = Math.max(...data.map((d) => d.value), 1);
  const min = Math.min(...data.map((d) => d.value), 0);
  const range = max - min || 1;
  const step = (width - padding * 2) / Math.max(data.length - 1, 1);

  const points = data.map((d, i) => {
    const x = padding + i * step;
    const y = padding + (1 - (d.value - min) / range) * (height - padding * 2);
    return { x, y };
  });

  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const area = `${path} L${points[points.length - 1]?.x ?? 0},${height} L${points[0]?.x ?? 0},${height} Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={cn("h-12 w-full", className)}
      role="img"
      aria-label="Trend chart"
    >
      <path d={area} className={fillClass} />
      <path d={path} className={cn("fill-none", strokeClass)} strokeWidth="1.5" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="1.5" className={cn(strokeClass, "fill-current")} />
      ))}
    </svg>
  );
}

export function BarChart({
  data,
  className,
}: {
  data: Array<{ label: string; value: number; color?: string }>;
  className?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex h-full items-end gap-2", className)}>
      {data.map((d) => {
        const h = max > 0 ? (d.value / max) * 100 : 0;
        return (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5">
            <span className="text-[10px] font-semibold text-foreground">{d.value}</span>
            <div
              className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-blue-400 transition-all"
              style={{ height: `${Math.max(h, 4)}%` }}
              aria-label={`${d.label}: ${d.value}`}
            />
            <span className="text-[9px] uppercase tracking-wider text-muted-foreground">
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function DonutChart({
  data,
  size = 120,
  className,
}: {
  data: Array<{ label: string; value: number; color: string }>;
  size?: number;
  className?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = size / 2 - 8;
  const cx = size / 2;
  const cy = size / 2;
  let cumAngle = -Math.PI / 2;

  const arcs = data.map((d) => {
    const angle = (d.value / total) * Math.PI * 2;
    const x1 = cx + radius * Math.cos(cumAngle);
    const y1 = cy + radius * Math.sin(cumAngle);
    const x2 = cx + radius * Math.cos(cumAngle + angle);
    const y2 = cy + radius * Math.sin(cumAngle + angle);
    const largeArc = angle > Math.PI ? 1 : 0;
    cumAngle += angle;
    if (angle === 0) return null;
    return {
      d: `M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${radius},${radius} 0 ${largeArc} 1 ${x2.toFixed(2)},${y2.toFixed(2)} Z`,
      color: d.color,
      label: d.label,
      value: d.value,
    };
  });

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Distribution">
        {arcs.map((a, i) =>
          a ? <path key={i} d={a.d} fill={a.color} className="transition-opacity hover:opacity-80" /> : null,
        )}
        <circle cx={cx} cy={cy} r={radius * 0.55} fill="rgb(15 23 42)" />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-slate-100 text-lg font-semibold"
        >
          {total}
        </text>
      </svg>
      <ul className="flex flex-col gap-1.5 text-xs">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2 text-foreground">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
            <span className="flex-1">{d.label}</span>
            <span className="font-semibold text-foreground">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
