"use client";
import { useEffect, useState } from "react";
import { Axes, Frame, Slider, pct, scale } from "./Frame";

export function ReturnDecomposition() {
  const [p1, setP1] = useState(43);
  const [div, setDiv] = useState(1);
  const p0 = 40;
  const dy = div / p0, cg = (p1 - p0) / p0, total = dy + cg;
  const W = 560, x0 = 40, barW = scale([-0.2, 0.3], [0, 480]);
  const zero = x0 + barW(0) - barW(-0.2);
  const seg = (v: number, offset: number) => {
    const a = x0 + barW(Math.min(offset, offset + v)) - barW(-0.2);
    const w = Math.abs(barW(v) - barW(0));
    return { x: a, w };
  };
  const s1 = seg(dy, 0), s2 = seg(cg, dy);
  return (
    <Frame
      title="A realized return is dividend yield plus capital gain"
      controls={<>
        <Slider label="Dividend D₁" value={div} min={0} max={4} step={0.25} onChange={setDiv} format={(v) => `€${v.toFixed(2)}`} />
        <Slider label="Sale price P₁" value={p1} min={30} max={52} step={0.5} onChange={setP1} format={(v) => `€${v.toFixed(1)}`} />
      </>}
      note={<>Bought at P₀ = €40. Total return = (D₁ + P₁ − P₀) / P₀ = {pct(total)}. Move the sale price below €40 to see a negative capital gain eat into the dividend.</>}
    >
      <svg viewBox={`0 0 ${W} 150`} className="w-full h-auto">
        <line x1={zero} y1={20} x2={zero} y2={72} stroke="#a1a1aa" />
        <g style={{ transition: "all .4s" }}>
          <rect x={s1.x} y={35} width={s1.w} height={28} fill="#0ea5e9" style={{ transition: "all .4s" }} />
          <rect x={s2.x} y={35} width={s2.w} height={28} fill={cg >= 0 ? "#10b981" : "#f43f5e"} style={{ transition: "all .4s" }} />
        </g>
        <text x={zero + 6} y={30} fontSize={12} fill="#52525b">0%</text>
        <text x={x0} y={95} fontSize={13} fill="#0369a1">Dividend yield = {div.toFixed(2)} / 40 = {pct(dy)}</text>
        <text x={x0} y={115} fontSize={13} fill={cg >= 0 ? "#047857" : "#be123c"}>Capital gain = ({p1.toFixed(1)} − 40) / 40 = {pct(cg)}</text>
        <text x={x0} y={138} fontSize={14} fontWeight={600} fill="#18181b">Total return = {pct(total)}</text>
      </svg>
    </Frame>
  );
}

export function Distribution() {
  const [mu, setMu] = useState(0.10);
  const [sd, setSd] = useState(0.20);
  const W = 560, H = 260, pad = 36;
  const xs = scale([-0.7, 0.9], [pad, W - pad]);
  const ys = scale([0, 1], [H - pad, pad]);
  const pts: string[] = [];
  for (let i = 0; i <= 160; i++) {
    const x = -0.7 + i / 100;
    const z = (x - mu) / sd;
    const y = Math.exp(-0.5 * z * z) * (0.2 / sd) * 0.95; // scaled so sd=0.2 peaks at ~0.95
    pts.push(`${xs(x).toFixed(2)},${ys(Math.min(y, 1)).toFixed(2)}`);
  }
  const lo = mu - 2 * sd, hi = mu + 2 * sd;
  return (
    <Frame
      title="Expected return, volatility and the 95 % prediction interval"
      controls={<>
        <Slider label="Expected return" value={mu} min={-0.1} max={0.3} step={0.01} onChange={setMu} format={(v) => pct(v, 0)} />
        <Slider label="Volatility (SD)" value={sd} min={0.03} max={0.45} step={0.01} onChange={setSd} format={(v) => pct(v, 0)} />
      </>}
      note={<>About 95 % of outcomes fall within E[R] ± 2 × SD = {pct(mu, 0)} ± {pct(2 * sd, 0)} → from <b>{pct(lo, 0)}</b> to <b>{pct(hi, 0)}</b>. A wider bell means a riskier investment.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <rect x={xs(lo)} y={pad} width={Math.max(0, xs(hi) - xs(lo))} height={H - 2 * pad} fill="#e0f2fe" style={{ transition: "all .3s" }} />
        <polyline points={pts.join(" ")} fill="none" stroke="#0369a1" strokeWidth={2.5} style={{ transition: "all .3s" }} />
        <line x1={xs(mu)} y1={pad} x2={xs(mu)} y2={H - pad} stroke="#0369a1" strokeDasharray="4 3" />
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#a1a1aa" />
        {[-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8].map((t) => (
          <g key={t}><line x1={xs(t)} y1={H - pad} x2={xs(t)} y2={H - pad + 5} stroke="#a1a1aa" /><text x={xs(t)} y={H - pad + 18} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text></g>
        ))}
        <text x={xs(mu)} y={pad - 8} fontSize={12} textAnchor="middle" fill="#0369a1">E[R] = {pct(mu, 0)}</text>
        <text x={xs(lo)} y={H - pad - 8} fontSize={11} textAnchor="middle" fill="#0369a1">−2 SD</text>
        <text x={xs(hi)} y={H - pad - 8} fontSize={11} textAnchor="middle" fill="#0369a1">+2 SD</text>
      </svg>
    </Frame>
  );
}

const ASSETS = [
  { name: "Treasury bills", sd: 0.031, r: 0.033 },
  { name: "Corporate bonds", sd: 0.064, r: 0.063 },
  { name: "World portfolio", sd: 0.17, r: 0.105 },
  { name: "S&P 500", sd: 0.197, r: 0.12 },
  { name: "Small stocks", sd: 0.39, r: 0.185 },
];

export function RiskReturnHistory() {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= ASSETS.length) return;
    const t = setTimeout(() => setShown(shown + 1), 600);
    return () => clearTimeout(t);
  }, [shown]);
  const W = 560, H = 310, pad = 46;
  const xs = scale([0, 0.45], [pad, W - pad]);
  const ys = scale([0, 0.22], [H - pad, pad]);
  return (
    <Frame
      title="Historical trade-off: more volatility, higher average return (large portfolios, 1926–2021, approximate)"
      controls={<button onClick={() => setShown(0)} className="rounded-md border border-zinc-300 px-3 py-1 hover:bg-zinc-50">Replay</button>}
      note="Each point is a diversified portfolio. For big portfolios the points line up: riskier classes earned more. Single stocks do NOT line up like this, which is the puzzle Chapter 11 ends on."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Volatility (SD of annual return)" yLabel="Average annual return" />
        {[0.1, 0.2, 0.3, 0.4].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        {[0.05, 0.1, 0.15, 0.2].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        {shown >= ASSETS.length && <line x1={xs(0.02)} y1={ys(0.03)} x2={xs(0.42)} y2={ys(0.2)} stroke="#f59e0b" strokeDasharray="6 4" strokeWidth={1.5} />}
        {ASSETS.slice(0, shown).map((a) => (
          <g key={a.name}>
            <circle cx={xs(a.sd)} cy={ys(a.r)} r={7} fill="#0ea5e9" opacity={0.9} />
            <text x={xs(a.sd) + 11} y={ys(a.r) + 4} fontSize={12} fill="#27272a">{a.name}</text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

export function Diversification() {
  const [n, setN] = useState(1);
  const [auto, setAuto] = useState(true);
  const sigma = 0.4, rho = 0.28;
  useEffect(() => {
    if (!auto || n >= 50) return;
    const t = setTimeout(() => setN(n + 1), 90);
    return () => clearTimeout(t);
  }, [n, auto]);
  const vol = (k: number) => Math.sqrt((sigma * sigma) / k + (1 - 1 / k) * rho * sigma * sigma);
  const floor = sigma * Math.sqrt(rho);
  const W = 560, H = 290, pad = 46;
  const xs = scale([1, 50], [pad, W - pad]);
  const ys = scale([0, 0.45], [H - pad, pad]);
  const pts = Array.from({ length: 50 }, (_, i) => `${xs(i + 1)},${ys(vol(i + 1))}`).join(" ");
  return (
    <Frame
      title="Diversification removes independent risk, not common risk"
      controls={<>
        <Slider label="Stocks in portfolio" value={n} min={1} max={50} onChange={(v) => { setAuto(false); setN(v); }} />
        <button onClick={() => { setN(1); setAuto(true); }} className="rounded-md border border-zinc-300 px-3 py-1 hover:bg-zinc-50">Replay</button>
      </>}
      note={<>Equal-weighted portfolio of stocks with 40 % volatility and average correlation 0.28. With {n} stock{n > 1 ? "s" : ""} volatility is <b>{pct(vol(n))}</b>. It can never fall below the systematic floor of {pct(floor)}: that is the risk the market pays you for.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Number of stocks" yLabel="Portfolio volatility" />
        {[10, 20, 30, 40, 50].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t}</text>)}
        {[0.1, 0.2, 0.3, 0.4].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        <rect x={pad} y={ys(floor)} width={W - 2 * pad} height={H - pad - ys(floor)} fill="#fee2e2" />
        <text x={W - pad - 4} y={ys(floor) + 16} fontSize={12} textAnchor="end" fill="#b91c1c">Common (systematic) risk: stays</text>
        <text x={W - pad - 4} y={ys(0.33)} fontSize={12} textAnchor="end" fill="#047857">Independent (firm-specific) risk: diversified away</text>
        <polyline points={pts} fill="none" stroke="#0369a1" strokeWidth={2.5} />
        <circle cx={xs(n)} cy={ys(vol(n))} r={7} fill="#0ea5e9" style={{ transition: "all .1s" }} />
      </svg>
    </Frame>
  );
}
