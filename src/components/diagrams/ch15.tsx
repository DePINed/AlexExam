"use client";
import { useState } from "react";
import { Axes, Frame, Slider, money, pct, scale } from "./Frame";

export function BondPriceYield() {
  const [y, setY] = useState(0.06);
  const [callable, setCallable] = useState(false);
  const c = 0.06, N = 10, F = 1000, call = 1050;
  const price = (yy: number) => { const C = c * F; return (C / yy) * (1 - 1 / (1 + yy) ** N) + F / (1 + yy) ** N; };
  const shown = (yy: number) => (callable ? Math.min(price(yy), call) : price(yy));
  const W = 560, H = 310, pad = 46;
  const xs = scale([0.01, 0.12], [pad, W - pad]);
  const ys = scale([500, 1500], [H - pad, pad]);
  const pts = Array.from({ length: 111 }, (_, i) => { const yy = 0.01 + i * 0.001; return `${xs(yy)},${ys(shown(yy))}`; }).join(" ");
  return (
    <Frame
      title="Bond price falls as yield rises; a call provision caps the upside"
      controls={<>
        <Slider label="Yield to maturity" value={y} min={0.01} max={0.12} step={0.0025} onChange={setY} format={(v) => pct(v, 2)} />
        <label className="flex items-center gap-2"><input type="checkbox" checked={callable} onChange={(e) => setCallable(e.target.checked)} className="accent-sky-600" /> Callable at $1,050</label>
      </>}
      note={<>10-year bond, 6 % annual coupon, $1,000 face. At YTM {pct(y, 2)} the price is <b>${money(shown(y))}</b>. Yield = coupon rate → price = par. Yield below coupon → premium. {callable && "When the price would exceed the call price the issuer calls the bond, so investors never pay much above $1,050."}</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Yield to maturity" yLabel="Bond price ($)" />
        {[0.02, 0.04, 0.06, 0.08, 0.1, 0.12].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        {[600, 800, 1000, 1200, 1400].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{t}</text>)}
        <line x1={pad} y1={ys(1000)} x2={W - pad} y2={ys(1000)} stroke="#d4d4d8" strokeDasharray="4 3" />
        <text x={W - pad} y={ys(1000) - 6} fontSize={11} textAnchor="end" fill="#71717a">Par</text>
        {callable && <line x1={pad} y1={ys(call)} x2={W - pad} y2={ys(call)} stroke="#f43f5e" strokeDasharray="4 3" />}
        <polyline points={pts} fill="none" stroke="#0369a1" strokeWidth={2.5} />
        <circle cx={xs(y)} cy={ys(shown(y))} r={7} fill="#f59e0b" style={{ transition: "all .15s" }} />
      </svg>
    </Frame>
  );
}

const CLAIMS = [
  { name: "Senior secured (mortgage bonds)", amount: 30, color: "#0369a1" },
  { name: "Senior unsecured (debentures, notes)", amount: 30, color: "#0ea5e9" },
  { name: "Subordinated debt", amount: 20, color: "#f59e0b" },
  { name: "Equity (residual)", amount: 20, color: "#a1a1aa" },
];

export function Seniority() {
  const [assets, setAssets] = useState(55);
  const paidList = CLAIMS.reduce<number[]>((acc, cl) => {
    const used = acc.reduce((a, b) => a + b, 0);
    acc.push(Math.max(0, Math.min(cl.amount, assets - used)));
    return acc;
  }, []);
  return (
    <Frame
      title="Seniority: who gets paid first when the firm is liquidated"
      controls={<Slider label="Assets recovered" value={assets} min={0} max={100} step={5} onChange={setAssets} format={(v) => `$${v}m`} />}
      note="Claims total $100m. Secured and senior creditors are paid in full before anyone junior sees a cent. Equity gets only what is left, which is why debt is safer than equity and why subordinated debt demands a higher yield."
    >
      <svg viewBox="0 0 560 170" className="w-full h-auto">
        {CLAIMS.map((cl, i) => {
          const paid = paidList[i];
          const y = 12 + i * 38;
          return (
            <g key={cl.name}>
              <text x={10} y={y + 15} fontSize={12} fill="#3f3f46">{cl.name}</text>
              <rect x={250} y={y} width={cl.amount * 6.5} height={22} fill="#f4f4f5" stroke="#e4e4e7" rx={3} />
              <rect x={250} y={y} width={paid * 6.5} height={22} fill={cl.color} rx={3} style={{ transition: "width .4s" }} />
              <text x={258 + cl.amount * 6.5} y={y + 16} fontSize={12} fill="#18181b">{paid === cl.amount ? "paid in full" : paid === 0 ? "nothing" : `${pct(paid / cl.amount, 0)} recovered`}</text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

export function Convertible() {
  const [s, setS] = useState(40);
  const ratio = 20, floor = 900, face = 1000;
  const conv = (p: number) => ratio * p;
  const value = (p: number) => Math.max(floor, conv(p)) + 60 * Math.exp(-((p - floor / ratio) ** 2) / 300);
  const W = 560, H = 310, pad = 46;
  const xs = scale([10, 80], [pad, W - pad]);
  const ys = scale([0, 1700], [H - pad, pad]);
  const line = (f: (p: number) => number) => Array.from({ length: 71 }, (_, i) => `${xs(10 + i)},${ys(f(10 + i))}`).join(" ");
  return (
    <Frame
      title="Convertible bond: a straight bond with a built-in call option on the shares"
      controls={<Slider label="Share price" value={s} min={10} max={80} onChange={setS} format={(v) => `$${v}`} />}
      note={<>Face ${face}, conversion ratio {ratio} shares → conversion price = {face}/{ratio} = $50. At share price ${s}: conversion value = {ratio} × {s} = <b>${conv(s).toLocaleString()}</b>; straight-bond value ≈ ${floor}. The convertible is worth at least the higher of the two. Convert when the conversion value clearly exceeds the bond value.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Share price ($)" yLabel="Value ($)" />
        {[20, 40, 60, 80].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t}</text>)}
        {[500, 1000, 1500].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{t}</text>)}
        <polyline points={line(() => floor)} fill="none" stroke="#71717a" strokeDasharray="5 4" strokeWidth={1.5} />
        <text x={xs(12)} y={ys(floor) - 8} fontSize={11} fill="#52525b">Straight bond value</text>
        <polyline points={line(conv)} fill="none" stroke="#f59e0b" strokeDasharray="5 4" strokeWidth={1.5} />
        <text x={xs(56)} y={ys(conv(56)) + 18} fontSize={11} fill="#b45309">Conversion value</text>
        <polyline points={line(value)} fill="none" stroke="#0369a1" strokeWidth={2.5} />
        <text x={xs(30)} y={ys(value(30)) - 12} fontSize={11} fill="#0369a1">Convertible bond</text>
        <circle cx={xs(s)} cy={ys(value(s))} r={7} fill="#0ea5e9" style={{ transition: "all .15s" }} />
      </svg>
    </Frame>
  );
}
