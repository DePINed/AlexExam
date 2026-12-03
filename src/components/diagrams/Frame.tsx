"use client";
import type { ReactNode } from "react";

export function Frame({ title, children, controls, note }: { title: string; children: ReactNode; controls?: ReactNode; note?: ReactNode }) {
  return (
    <figure className="not-prose my-6 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="text-sm font-semibold text-zinc-700">{title}</div>
      <div className="mt-2">{children}</div>
      {controls && <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-700">{controls}</div>}
      {note && <div className="mt-2 text-xs text-zinc-500">{note}</div>}
    </figure>
  );
}

export function Slider({ label, value, min, max, step = 1, onChange, format }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; format?: (v: number) => string;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="w-28 text-zinc-600">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="accent-sky-600 w-40" />
      <span className="w-16 tabular-nums font-medium">{format ? format(value) : value}</span>
    </label>
  );
}

export const pct = (v: number, d = 1) => `${(v * 100).toFixed(d)}%`;
export const money = (v: number, d = 2) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Simple linear scale helper */
export function scale(domain: [number, number], range: [number, number]) {
  const [d0, d1] = domain, [r0, r1] = range;
  return (x: number) => r0 + ((x - d0) / (d1 - d0)) * (r1 - r0);
}

export function Axes({ w, h, pad, xLabel, yLabel }: { w: number; h: number; pad: number; xLabel: string; yLabel: string }) {
  return (
    <g stroke="#a1a1aa" strokeWidth={1}>
      <line x1={pad} y1={h - pad} x2={w - pad + 10} y2={h - pad} />
      <line x1={pad} y1={h - pad} x2={pad} y2={pad - 10} />
      <text x={w - pad + 10} y={h - pad + 18} textAnchor="end" fontSize={12} fill="#52525b" stroke="none">{xLabel}</text>
      <text x={pad - 6} y={pad - 14} textAnchor="start" fontSize={12} fill="#52525b" stroke="none">{yLabel}</text>
    </g>
  );
}
