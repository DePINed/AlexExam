"use client";
import { useState } from "react";
import { Axes, Frame, Slider, money, pct, scale } from "./Frame";

const BTN = "rounded-md border border-zinc-300 px-2 py-1 text-sm hover:border-zinc-500";
const SEL = "rounded-md border border-zinc-900 bg-zinc-900 px-2 py-1 text-sm text-white";

/* ---------------- portfolio-weights ---------------- */
const HOLD = [{ name: "Shell", er: 0.08, color: "#0369a1" }, { name: "ASML", er: 0.14, color: "#f59e0b" }, { name: "Unilever", er: 0.06, color: "#7c3aed" }];

export function PortfolioWeights() {
  const [vals, setVals] = useState([10000, 5000, 5000]);
  const total = vals.reduce((a, b) => a + b, 0);
  const w = vals.map((v) => (total ? v / total : 0));
  const erp = w.reduce((acc, wi, i) => acc + wi * HOLD[i].er, 0);
  const W = 560, H = 230, x0 = 46, bw = 468;
  const starts = w.map((_, i) => w.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <Frame
      title="Portfolio weights are value shares: they always sum to 100 %, and E[R_P] is their weighted average return"
      controls={HOLD.map((h, i) => (
        <Slider key={h.name} label={`${h.name} (€)`} value={vals[i]} min={0} max={20000} step={1000} onChange={(v) => setVals(vals.map((x, j) => (j === i ? v : x)))} format={(v) => money(v, 0)} />
      ))}
      note={total === 0 ? "Put some money in at least one stock." : <>
        w<sub>i</sub> = value<sub>i</sub> / total = {vals.map((v, i) => `${money(v, 0)} / ${money(total, 0)} = ${pct(w[i], 0)}`).join(";  ")}.
        E[R<sub>P</sub>] = Σ w<sub>i</sub> E[R<sub>i</sub>] = {HOLD.map((h, i) => `${pct(w[i], 0)} × ${pct(h.er, 0)}`).join(" + ")} = {HOLD.map((h, i) => pct(w[i] * h.er)).join(" + ")} = <b>{pct(erp)}</b>.
        Move one slider: its weight rises and the others fall, because the total changes too.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <text x={x0} y={28} fontSize={12} fill="#52525b">Weights (share of total value €{money(total, 0)})</text>
        <rect x={x0} y={40} width={bw} height={36} fill="#f4f4f5" />
        {HOLD.map((h, i) => (
          <g key={h.name}>
            <rect x={x0 + starts[i] * bw} y={40} width={w[i] * bw} height={36} fill={h.color} style={{ transition: "all .2s" }} />
            {w[i] * bw > 44 && <text x={x0 + (starts[i] + w[i] / 2) * bw} y={63} fontSize={12} fontWeight={600} textAnchor="middle" fill="#fff" style={{ transition: "all .2s" }}>{pct(w[i], 0)}</text>}
          </g>
        ))}
        {["Holding", "Value", "Weight w", "E[R]", "w × E[R]"].map((t, c) => <text key={t} x={[x0, 170, 270, 370, 470][c]} y={108} fontSize={11} fontWeight={600} fill="#52525b">{t}</text>)}
        {HOLD.map((h, i) => (
          <g key={h.name} fontSize={12} fill="#27272a">
            <rect x={x0} y={122 + i * 24} width={10} height={10} fill={h.color} />
            <text x={x0 + 16} y={131 + i * 24}>{h.name}</text>
            <text x={170} y={131 + i * 24}>€{money(vals[i], 0)}</text>
            <text x={270} y={131 + i * 24}>{pct(w[i])}</text>
            <text x={370} y={131 + i * 24}>{pct(h.er, 0)}</text>
            <text x={470} y={131 + i * 24}>{pct(w[i] * h.er)}</text>
          </g>
        ))}
        <line x1={x0} y1={196} x2={W - 46} y2={196} stroke="#d4d4d8" />
        <g fontSize={12} fontWeight={600} fill="#18181b">
          <text x={x0} y={214}>Total</text>
          <text x={170} y={214}>€{money(total, 0)}</text>
          <text x={270} y={214}>{pct(w.reduce((a, b) => a + b, 0), 0)}</text>
          <text x={470} y={214} fill="#0369a1">E[R_P] = {pct(erp)}</text>
        </g>
      </svg>
    </Frame>
  );
}

/* ---------------- correlation-scatter ---------------- */
const ZA = [-0.3, 0.65, -0.26, -0.37, -1.13, -0.24, 1.39, 0.54, 1.3, 0.33, 0.51, 0.25, -2.04, 1.07, 0.64, 0.63, -2.07, -2.13, -1.08, -0.56, 0.4, -0.04, 0.66, -0.77, 0.4, 0.51, -0.8, 2.14, 0.71, 1.5, -0.75, -0.89, -0.41, -0.11, 0.8, 0.33, -0.53, -1.16, -0.62, 1.53];
const ZZ = [-0.63, 0.56, 0.55, -1.3, 0.02, 1.4, -1.45, 0.0, 0.36, -0.52, 0.77, 0.19, -1.61, 1.2, 0.97, 1.23, 1.16, 0.12, 0.1, -1.15, 0.87, -0.39, -0.1, -1.16, -0.65, -0.21, 1.27, -1.31, -1.05, 0.73, 1.43, 0.57, -1.7, -2.23, 0.7, -0.44, -0.98, 0.9, 1.13, 0.65];

export function CorrelationScatter() {
  const [rho, setRho] = useState(0.3);
  const sA = 0.20, sB = 0.25;
  const sdP = Math.sqrt(0.25 * sA * sA + 0.25 * sB * sB + 2 * 0.25 * rho * sA * sB);
  const avg = 0.5 * sA + 0.5 * sB;
  const W = 560, H = 320, pad = 46;
  const xs = scale([-0.7, 0.7], [pad, 286]), ys = scale([-0.7, 0.7], [H - pad, pad]);
  const bars = [["SD(A)", sA, "#a1a1aa"], ["SD(B)", sB, "#a1a1aa"], ["Avg", avg, "#d4d4d8"], ["SD(50/50 portfolio)", sdP, "#0369a1"]] as const;
  const by = scale([0, 0.3], [H - pad, pad]);
  return (
    <Frame
      title="Correlation decides how much of two stocks' volatility cancels out in a portfolio"
      controls={<Slider label="Correlation ρ" value={rho} min={-1} max={1} step={0.1} onChange={setRho} format={(v) => v.toFixed(1)} />}
      note={<>SD(A) = 20 %, SD(B) = 25 %, half in each. SD(R<sub>P</sub>) = √(0.5²·20² + 0.5²·25² + 2·0.5·0.5·ρ·20·25) = <b>{pct(sdP)}</b> vs the weighted average 22.5 %.
        Anchors: ρ = 1 → the portfolio bar equals the weighted average (nothing cancels); ρ = 0 → the cross term vanishes, SD = 16.0 %; ρ = −1 → SD falls to 2.5 % here, and to exactly zero with weights 56/44.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <line x1={pad} y1={ys(0)} x2={286} y2={ys(0)} stroke="#a1a1aa" />
        <line x1={xs(0)} y1={pad} x2={xs(0)} y2={H - pad} stroke="#a1a1aa" />
        <text x={286} y={ys(0) + 14} fontSize={11} textAnchor="end" fill="#52525b">return A</text>
        <text x={xs(0) + 5} y={pad - 4} fontSize={11} fill="#52525b">return B</text>
        {ZA.map((a, i) => <circle key={i} cx={xs(sA * a)} cy={ys(sB * (rho * a + Math.sqrt(1 - rho * rho) * ZZ[i]))} r={4} fill="#f59e0b" opacity={0.8} style={{ transition: "all .2s" }} />)}
        <text x={pad} y={H - pad + 16} fontSize={11} fill="#52525b">40 months, sample ρ = {rho.toFixed(1)}</text>
        <line x1={320} y1={by(0)} x2={W - pad + 10} y2={by(0)} stroke="#a1a1aa" />
        {[0.1, 0.2, 0.3].map((t) => <text key={t} x={314} y={by(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        <line x1={320} y1={by(avg)} x2={W - pad + 10} y2={by(avg)} stroke="#f59e0b" strokeDasharray="4 3" />
        {bars.map(([n, v, c], i) => (
          <g key={n}>
            <rect x={332 + i * 50} y={by(v)} width={36} height={by(0) - by(v)} fill={c} style={{ transition: "all .2s" }} />
            <text x={350 + i * 50} y={by(v) - 6} fontSize={11} textAnchor="middle" fill="#27272a" style={{ transition: "all .2s" }}>{pct(v)}</text>
            <text x={350 + i * 50} y={H - pad + 16} fontSize={10} textAnchor="middle" fill="#52525b">{i === 3 ? "SD(P)" : n}</text>
          </g>
        ))}
        <text x={350 + 3 * 50} y={H - pad + 28} fontSize={10} textAnchor="middle" fill="#0369a1">50/50 portfolio</text>
      </svg>
    </Frame>
  );
}

/* ---------------- portfolio-beta ---------------- */
export function PortfolioBeta() {
  const [w, setW] = useState(0.5);
  const bU = 0.6, bT = 1.5, sU = 0.20, sT = 0.40, rho = 0.3, rf = 0.03, mrp = 0.06;
  const bP = (1 - w) * bU + w * bT;
  const er = rf + bP * mrp;
  const volAvg = (1 - w) * sU + w * sT;
  const volP = Math.sqrt((1 - w) ** 2 * sU * sU + w * w * sT * sT + 2 * w * (1 - w) * rho * sU * sT);
  const W = 560, pad = 46;
  const bx = scale([0, 2], [pad, W - pad]), vx = scale([0, 0.5], [pad, W - pad]);
  return (
    <Frame
      title="Portfolio beta is a plain weighted average of the betas; portfolio volatility is not"
      controls={<Slider label="Weight in tech" value={w} min={0} max={1} step={0.05} onChange={setW} format={(v) => pct(v, 0)} />}
      note={<>β<sub>P</sub> = {pct(1 - w, 0)} × 0.6 + {pct(w, 0)} × 1.5 = <b>{bP.toFixed(2)}</b>, so CAPM gives E[R<sub>P</sub>] = 3 % + {bP.toFixed(2)} × 6 % = <b>{pct(er)}</b>.
        Beta slides in a straight line between 0.6 and 1.5. Volatility does not: with SD 20 % and 40 % and ρ = 0.3 the weighted average is {pct(volAvg)} but the actual portfolio SD is only <b>{pct(volP)}</b>, because some risk cancels.</>}
    >
      <svg viewBox={`0 0 ${W} 290`} className="w-full h-auto">
        <text x={pad} y={28} fontSize={12} fill="#52525b">Beta: averages exactly</text>
        <rect x={pad} y={44} width={W - 2 * pad} height={14} rx={7} fill="#f4f4f5" />
        <rect x={bx(bU)} y={44} width={bx(bT) - bx(bU)} height={14} fill="#e0f2fe" />
        {[0, 0.5, 1, 1.5, 2].map((t) => <text key={t} x={bx(t)} y={76} fontSize={11} textAnchor="middle" fill="#52525b">{t.toFixed(1)}</text>)}
        <line x1={bx(1)} y1={40} x2={bx(1)} y2={62} stroke="#a1a1aa" strokeDasharray="2 2" />
        <text x={bx(bU)} y={100} fontSize={11} textAnchor="middle" fill="#52525b">Utility β = 0.6</text>
        <text x={bx(bT)} y={100} fontSize={11} textAnchor="middle" fill="#52525b">Tech β = 1.5</text>
        <circle cx={bx(bU)} cy={51} r={5} fill="#52525b" /><circle cx={bx(bT)} cy={51} r={5} fill="#52525b" />
        <circle cx={bx(bP)} cy={51} r={8} fill="#0369a1" style={{ transition: "all .2s" }} />
        <text x={bx(bP)} y={36} fontSize={12} fontWeight={600} textAnchor="middle" fill="#0369a1" style={{ transition: "all .2s" }}>β_P = {bP.toFixed(2)}</text>
        <text x={pad} y={132} fontSize={13} fill="#27272a">β<tspan baselineShift="sub" fontSize={10}>P</tspan> = Σ w<tspan baselineShift="sub" fontSize={10}>i</tspan> β<tspan baselineShift="sub" fontSize={10}>i</tspan> = {pct(1 - w, 0)} × 0.6 + {pct(w, 0)} × 1.5 = <tspan fontWeight={600}>{bP.toFixed(2)}</tspan></text>
        <text x={pad} y={154} fontSize={13} fill="#27272a">E[R<tspan baselineShift="sub" fontSize={10}>P</tspan>] = r<tspan baselineShift="sub" fontSize={10}>f</tspan> + β<tspan baselineShift="sub" fontSize={10}>P</tspan> × MRP = 3 % + {bP.toFixed(2)} × 6 % = <tspan fontWeight={600} fill="#0369a1">{pct(er)}</tspan></text>
        <text x={pad} y={178} fontSize={12} fill="#52525b">Volatility: the weighted average overstates it</text>
        <rect x={pad} y={212} width={W - 2 * pad} height={14} rx={7} fill="#f4f4f5" />
        {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((t) => <text key={t} x={vx(t)} y={244} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        <circle cx={vx(sU)} cy={219} r={5} fill="#52525b" /><circle cx={vx(sT)} cy={219} r={5} fill="#52525b" />
        <text x={vx(sU)} y={266} fontSize={11} textAnchor="middle" fill="#52525b">Utility SD 20 %</text>
        <text x={vx(sT)} y={266} fontSize={11} textAnchor="middle" fill="#52525b">Tech SD 40 %</text>
        <circle cx={vx(volAvg)} cy={219} r={6} fill="none" stroke="#a1a1aa" strokeWidth={2} strokeDasharray="2 2" style={{ transition: "all .2s" }} />
        <circle cx={vx(volP)} cy={219} r={8} fill="#059669" style={{ transition: "all .2s" }} />
        <text x={vx(volP)} y={204} fontSize={12} fontWeight={600} textAnchor="middle" fill="#059669" style={{ transition: "all .2s" }}>actual {pct(volP)}</text>
        <text x={vx(volAvg) + (volAvg - volP < 0.04 ? 60 : 0)} y={282} fontSize={11} textAnchor="middle" fill="#a1a1aa" style={{ transition: "all .2s" }}>weighted avg {pct(volAvg)}</text>
      </svg>
    </Frame>
  );
}

/* ---------------- alpha-on-sml ---------------- */
const SML_STOCKS = [{ n: "A", beta: 0.8, er: 0.11 }, { n: "B", beta: 1.2, er: 0.09 }, { n: "C", beta: 1.6, er: 0.16 }, { n: "D", beta: 0.5, er: 0.05 }];

export function AlphaOnSml() {
  const [sel, setSel] = useState(0);
  const rf = 0.04, mrp = 0.06;
  const capm = (b: number) => rf + b * mrp;
  const s = SML_STOCKS[sel], alpha = s.er - capm(s.beta);
  const W = 560, H = 320, pad = 46;
  const xs = scale([0, 2], [pad, W - pad]), ys = scale([0, 0.2], [H - pad, pad]);
  return (
    <Frame
      title="Alpha is the distance from the Security Market Line: above means underpriced, below means overpriced"
      controls={SML_STOCKS.map((st, i) => <button key={st.n} onClick={() => setSel(i)} className={sel === i ? SEL : BTN}>Stock {st.n}</button>)}
      note={<>SML: E[R] = 4 % + β × 6 %. Stock {s.n} has β = {s.beta.toFixed(1)}, so CAPM requires {pct(capm(s.beta))}; investors expect {pct(s.er)}. α = {pct(s.er)} − {pct(capm(s.beta))} = <b style={{ color: alpha > 0 ? "#059669" : "#e11d48" }}>{alpha > 0 ? "+" : ""}{pct(alpha)}</b>: {alpha > 0 ? "its price is too low for its risk, so buy; buying pushes the price up until the expected return falls onto the line." : "its price is too high for its risk, so sell; selling pushes the price down until the expected return rises onto the line."} If the CAPM holds, every stock sits on the line.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Beta" yLabel="Expected return" />
        {[0.5, 1, 1.5, 2].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t.toFixed(1)}</text>)}
        {[0.05, 0.1, 0.15, 0.2].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        <line x1={xs(0)} y1={ys(rf)} x2={xs(2)} y2={ys(capm(2))} stroke="#0369a1" strokeWidth={2.5} />
        <text x={xs(2)} y={ys(capm(2)) + 44} fontSize={11} textAnchor="end" fill="#0369a1">SML: 4 % + β × 6 %</text>
        <circle cx={xs(0)} cy={ys(rf)} r={4} fill="#52525b" /><text x={xs(0) + 8} y={ys(rf) + 16} fontSize={11} fill="#52525b">r_f = 4 %</text>
        <line x1={xs(s.beta)} y1={ys(s.er)} x2={xs(s.beta)} y2={ys(capm(s.beta))} stroke={alpha > 0 ? "#059669" : "#e11d48"} strokeWidth={3} style={{ transition: "all .2s" }} />
        <circle cx={xs(s.beta)} cy={ys(capm(s.beta))} r={4} fill="#fff" stroke="#0369a1" strokeWidth={2} style={{ transition: "all .2s" }} />
        {SML_STOCKS.map((st, i) => {
          const a = st.er - capm(st.beta);
          return (
            <g key={st.n} onClick={() => setSel(i)} className="cursor-pointer">
              <circle cx={xs(st.beta)} cy={ys(st.er)} r={sel === i ? 9 : 6} fill={a > 0 ? "#059669" : "#e11d48"} opacity={sel === i ? 1 : 0.5} style={{ transition: "all .2s" }} />
              <text x={xs(st.beta) + 12} y={ys(st.er) + 4} fontSize={12} fill="#27272a">{st.n}</text>
            </g>
          );
        })}
        <rect x={pad + 8} y={pad + 2} width={256} height={30} rx={4} fill={alpha > 0 ? "#ecfdf5" : "#fff1f2"} stroke={alpha > 0 ? "#059669" : "#e11d48"} style={{ transition: "all .2s" }} />
        <text x={pad + 136} y={pad + 22} fontSize={12} fontWeight={600} textAnchor="middle" fill={alpha > 0 ? "#059669" : "#e11d48"}>
          Stock {s.n}: α = {alpha > 0 ? "+" : ""}{pct(alpha)} · {alpha > 0 ? "underpriced, buy" : "overpriced, sell"}
        </text>
      </svg>
    </Frame>
  );
}

/* ---------------- capm-builder ---------------- */
export function CapmBuilder() {
  const [rf, setRf] = useState(0.03);
  const [mrp, setMrp] = useState(0.06);
  const [beta, setBeta] = useState(1.2);
  const [givesMkt, setGivesMkt] = useState(false);
  const prem = beta * mrp, er = rf + prem;
  const W = 560, pad = 46;
  const xs = scale([-0.06, 0.32], [pad, W - pad]);
  const b10 = Math.round(beta * 10);
  const check = b10 === 0 ? "β = 0: no systematic risk, E[R] = r_f" : b10 === 10 ? "β = 1: same risk as the market, E[R] = E[R_Mkt]" : beta < 0 ? "β < 0: the stock hedges the market, so E[R] is below r_f" : beta > 1 ? "β > 1: more than the market premium" : "0 < β < 1: part of the market premium";
  return (
    <Frame
      title="CAPM builds an expected return from two blocks: the risk-free rate plus beta times the market risk premium"
      controls={<>
        <Slider label="Risk-free r_f" value={rf} min={0} max={0.06} step={0.005} onChange={setRf} format={(v) => pct(v)} />
        {givesMkt
          ? <Slider label="E[R_Mkt]" value={rf + mrp} min={rf + 0.02} max={rf + 0.1} step={0.005} onChange={(v) => setMrp(v - rf)} format={(v) => pct(v)} />
          : <Slider label="MRP" value={mrp} min={0.02} max={0.1} step={0.005} onChange={setMrp} format={(v) => pct(v)} />}
        <Slider label="Beta β" value={beta} min={-0.5} max={2.5} step={0.1} onChange={setBeta} format={(v) => v.toFixed(1)} />
        <button onClick={() => setGivesMkt(!givesMkt)} className={givesMkt ? SEL : BTN}>Question gives E[R_Mkt] instead of MRP</button>
      </>}
      note={<>Three checks that catch most slips: β = 0 gives r<sub>f</sub> ({pct(rf)}); β = 1 gives the market return ({pct(rf + mrp)}); β &lt; 0 gives less than r<sub>f</sub>. Now: <b>{check}</b>.
        {givesMkt && <> When the question gives E[R<sub>Mkt</sub>] rather than the premium, subtract r<sub>f</sub> first; using E[R<sub>Mkt</sub>] in place of the MRP is the classic trap.</>}</>}
    >
      <svg viewBox={`0 0 ${W} 250`} className="w-full h-auto">
        <text x={pad} y={28} fontSize={12} fill="#52525b">E[R] = base block + risk block</text>
        <line x1={xs(0)} y1={40} x2={xs(0)} y2={100} stroke="#a1a1aa" />
        <rect x={xs(0)} y={48} width={xs(rf) - xs(0)} height={30} fill="#a1a1aa" style={{ transition: "all .2s" }} />
        <rect x={xs(Math.min(rf, rf + prem))} y={48} width={Math.abs(xs(rf + prem) - xs(rf))} height={30} fill={prem >= 0 ? "#0369a1" : "#e11d48"} opacity={0.85} style={{ transition: "all .2s" }} />
        {[0, 0.1, 0.2, 0.3].map((t) => <text key={t} x={xs(t)} y={96} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        <text x={xs(0) + 2} y={42} fontSize={11} fill="#52525b">r_f = {pct(rf)}</text>
        {Math.abs(prem) > 0.004 && <text x={Math.max(xs(rf) + 4, xs(0) + 64)} y={42} fontSize={11} fill={prem >= 0 ? "#0369a1" : "#e11d48"} style={{ transition: "all .2s" }}>β × MRP = {pct(prem)}</text>}
        <line x1={xs(er)} y1={44} x2={xs(er)} y2={116} stroke="#f59e0b" strokeWidth={2} style={{ transition: "all .2s" }} />
        <text x={xs(er)} y={128} fontSize={12} fontWeight={600} textAnchor="middle" fill="#b45309" style={{ transition: "all .2s" }}>E[R] = {pct(er)}</text>
        {givesMkt && <text x={pad} y={166} fontSize={13} fill="#7c3aed">Step 1: MRP = E[R<tspan baselineShift="sub" fontSize={10}>Mkt</tspan>] − r<tspan baselineShift="sub" fontSize={10}>f</tspan> = {pct(rf + mrp)} − {pct(rf)} = <tspan fontWeight={600}>{pct(mrp)}</tspan></text>}
        <text x={pad} y={givesMkt ? 196 : 180} fontSize={15} fill="#18181b">{givesMkt ? "Step 2: " : ""}E[R] = r<tspan baselineShift="sub" fontSize={11}>f</tspan> + β × (E[R<tspan baselineShift="sub" fontSize={11}>Mkt</tspan>] − r<tspan baselineShift="sub" fontSize={11}>f</tspan>)</text>
        <text x={pad} y={givesMkt ? 224 : 208} fontSize={15} fill="#18181b">= <tspan fill="#52525b">{pct(rf)}</tspan> + <tspan fill="#0369a1">{beta.toFixed(1)} × {pct(mrp)}</tspan> = {pct(rf)} {prem >= 0 ? "+" : "−"} <tspan fill={prem >= 0 ? "#0369a1" : "#e11d48"}>{pct(Math.abs(prem))}</tspan> = <tspan fontWeight={600} fill="#b45309">{pct(er)}</tspan></text>
      </svg>
    </Frame>
  );
}
