"use client";
import { useState } from "react";
import { Axes, Frame, Slider, pct, scale } from "./Frame";

export function TwoStock() {
  const [rho, setRho] = useState(0.3);
  const [w, setW] = useState(0.5);
  const sA = 0.30, sB = 0.15, rA = 0.14, rB = 0.07;
  const volP = (wa: number, r: number) => Math.sqrt(wa * wa * sA * sA + (1 - wa) ** 2 * sB * sB + 2 * wa * (1 - wa) * r * sA * sB);
  const retP = (wa: number) => wa * rA + (1 - wa) * rB;
  const W = 560, H = 300, pad = 46;
  const xs = scale([0, 0.35], [pad, W - pad]);
  const ys = scale([0.04, 0.16], [H - pad, pad]);
  const curve = (r: number) => Array.from({ length: 101 }, (_, i) => { const wa = i / 100; return `${xs(volP(wa, r))},${ys(retP(wa))}`; }).join(" ");
  return (
    <Frame
      title="Two-stock portfolio: correlation decides how much risk you can diversify away"
      controls={<>
        <Slider label="Correlation ρ" value={rho} min={-1} max={1} step={0.1} onChange={setRho} format={(v) => v.toFixed(1)} />
        <Slider label="Weight in A" value={w} min={0} max={1} step={0.05} onChange={setW} format={(v) => pct(v, 0)} />
      </>}
      note={<>A: E[R] 14 %, SD 30 %. B: E[R] 7 %, SD 15 %. With weight {pct(w, 0)} in A and ρ = {rho.toFixed(1)}: E[R<sub>P</sub>] = {pct(retP(w))}, SD(R<sub>P</sub>) = <b>{pct(volP(w, rho))}</b>. The faint lines show ρ = +1 (no diversification, straight line) and ρ = −1 (risk can reach zero).</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Portfolio volatility" yLabel="Portfolio expected return" />
        {[0.1, 0.2, 0.3].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        {[0.06, 0.08, 0.1, 0.12, 0.14].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        <polyline points={curve(1)} fill="none" stroke="#d4d4d8" strokeWidth={1.5} strokeDasharray="4 3" />
        <polyline points={curve(-1)} fill="none" stroke="#d4d4d8" strokeWidth={1.5} strokeDasharray="4 3" />
        <polyline points={curve(rho)} fill="none" stroke="#0369a1" strokeWidth={2.5} style={{ transition: "all .2s" }} />
        <circle cx={xs(sB)} cy={ys(rB)} r={6} fill="#71717a" /><text x={xs(sB) + 10} y={ys(rB) + 4} fontSize={12}>B</text>
        <circle cx={xs(sA)} cy={ys(rA)} r={6} fill="#71717a" /><text x={xs(sA) + 10} y={ys(rA) + 4} fontSize={12}>A</text>
        <circle cx={xs(volP(w, rho))} cy={ys(retP(w))} r={7} fill="#f59e0b" style={{ transition: "all .2s" }} />
      </svg>
    </Frame>
  );
}

const MKT = [-0.12, -0.08, -0.05, -0.02, 0.01, 0.03, 0.05, 0.08, 0.11, 0.14, 0.17, -0.15, 0.2, 0.06, -0.03];
const NOISE = [0.03, -0.02, 0.04, -0.03, 0.02, -0.04, 0.01, 0.03, -0.02, 0.04, -0.03, 0.02, -0.01, -0.04, 0.03];

export function Beta() {
  const [beta, setBeta] = useState(1.2);
  const W = 560, H = 300, pad = 46;
  const xs = scale([-0.2, 0.25], [pad, W - pad]);
  const ys = scale([-0.4, 0.45], [H - pad, pad]);
  return (
    <Frame
      title="Beta is the slope: how much the stock moves for a 1 % move in the market"
      controls={<Slider label="Beta β" value={beta} min={0} max={2.5} step={0.1} onChange={setBeta} format={(v) => v.toFixed(1)} />}
      note={<>Each dot is one month: market excess return on the x-axis, stock excess return on the y-axis. The best-fit line has slope β = {beta.toFixed(1)}: when the market rises 10 %, this stock tends to rise {(beta * 10).toFixed(0)} %. The scatter around the line is firm-specific risk, which beta ignores.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <line x1={pad} y1={ys(0)} x2={W - pad} y2={ys(0)} stroke="#a1a1aa" />
        <line x1={xs(0)} y1={pad} x2={xs(0)} y2={H - pad} stroke="#a1a1aa" />
        <text x={W - pad} y={ys(0) + 16} fontSize={12} textAnchor="end" fill="#52525b">Market return</text>
        <text x={xs(0) + 6} y={pad} fontSize={12} fill="#52525b">Stock return</text>
        {[-0.1, 0.1, 0.2].map((t) => <text key={t} x={xs(t)} y={ys(0) + 14} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        <line x1={xs(-0.2)} y1={ys(-0.2 * beta)} x2={xs(0.25)} y2={ys(0.25 * beta)} stroke="#0369a1" strokeWidth={2.5} style={{ transition: "all .2s" }} />
        {MKT.map((m, i) => <circle key={i} cx={xs(m)} cy={ys(beta * m + NOISE[i])} r={5} fill="#f59e0b" opacity={0.85} style={{ transition: "all .2s" }} />)}
      </svg>
    </Frame>
  );
}

export function SML() {
  const [beta, setBeta] = useState(1.0);
  const [rf, setRf] = useState(0.03);
  const [mrp, setMrp] = useState(0.06);
  const er = rf + beta * mrp;
  const W = 560, H = 300, pad = 46;
  const xs = scale([0, 2.2], [pad, W - pad]);
  const ys = scale([0, 0.22], [H - pad, pad]);
  return (
    <Frame
      title="The Security Market Line: CAPM in one picture"
      controls={<>
        <Slider label="Beta β" value={beta} min={0} max={2.2} step={0.1} onChange={setBeta} format={(v) => v.toFixed(1)} />
        <Slider label="Risk-free rate" value={rf} min={0} max={0.08} step={0.005} onChange={setRf} format={(v) => pct(v)} />
        <Slider label="Market risk premium" value={mrp} min={0.02} max={0.1} step={0.005} onChange={setMrp} format={(v) => pct(v)} />
      </>}
      note={<>E[R] = r<sub>f</sub> + β × (E[R<sub>Mkt</sub>] − r<sub>f</sub>) = {pct(rf)} + {beta.toFixed(1)} × {pct(mrp)} = <b>{pct(er)}</b>. β = 0 earns the risk-free rate, β = 1 earns the market return, β = 2 earns twice the premium.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Beta" yLabel="Expected return" />
        {[0.5, 1, 1.5, 2].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t.toFixed(1)}</text>)}
        {[0.05, 0.1, 0.15, 0.2].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        <line x1={xs(0)} y1={ys(rf)} x2={xs(2.2)} y2={ys(rf + 2.2 * mrp)} stroke="#0369a1" strokeWidth={2.5} style={{ transition: "all .2s" }} />
        <circle cx={xs(0)} cy={ys(rf)} r={5} fill="#71717a" /><text x={xs(0) + 8} y={ys(rf) - 8} fontSize={12}>Risk-free</text>
        <circle cx={xs(1)} cy={ys(rf + mrp)} r={5} fill="#71717a" style={{ transition: "all .2s" }} /><text x={xs(1) + 8} y={ys(rf + mrp) + 16} fontSize={12}>Market (β = 1)</text>
        <line x1={xs(beta)} y1={ys(er)} x2={xs(beta)} y2={H - pad} stroke="#f59e0b" strokeDasharray="4 3" style={{ transition: "all .2s" }} />
        <line x1={xs(beta)} y1={ys(er)} x2={pad} y2={ys(er)} stroke="#f59e0b" strokeDasharray="4 3" style={{ transition: "all .2s" }} />
        <circle cx={xs(beta)} cy={ys(er)} r={7} fill="#f59e0b" style={{ transition: "all .2s" }} />
      </svg>
    </Frame>
  );
}
