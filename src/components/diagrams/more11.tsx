"use client";
import { useEffect, useState } from "react";
import { Axes, Frame, money, pct, scale } from "./Frame";

const BTN = "rounded-md border border-zinc-300 px-2 py-1 text-sm hover:border-zinc-500";
const SEL = "rounded-md border border-zinc-900 bg-zinc-900 px-2 py-1 text-sm text-white";

/* ---------------- growth-of-100 ---------------- */
type Anchor = [number, number];
const SERIES: { name: string; color: string; wiggle: number; a: Anchor[] }[] = [
  { name: "Small stocks", color: "#7c3aed", wiggle: 0.07, a: [[1925, 100], [1929, 260], [1932, 26], [1936, 180], [1937, 90], [1945, 600], [1955, 2500], [1968, 18000], [1974, 5500], [1983, 70000], [1987, 60000], [1990, 50000], [1999, 450000], [2002, 280000], [2007, 1600000], [2008, 750000], [2020, 10323401]] },
  { name: "S&P 500", color: "#0369a1", wiggle: 0.05, a: [[1925, 100], [1929, 200], [1932, 40], [1936, 140], [1941, 100], [1945, 220], [1955, 750], [1968, 2600], [1972, 3300], [1974, 1700], [1982, 4200], [1987, 9500], [1990, 14000], [1999, 130000], [2002, 70000], [2007, 140000], [2008, 85000], [2020, 1273189]] },
  { name: "Corporate bonds", color: "#059669", wiggle: 0.015, a: [[1925, 100], [1940, 180], [1960, 320], [1980, 700], [1990, 2500], [2000, 7000], [2010, 15000], [2020, 26922]] },
  { name: "Treasury bills", color: "#f59e0b", wiggle: 0, a: [[1925, 100], [1940, 115], [1960, 190], [1980, 600], [1990, 1200], [2000, 1800], [2020, 2153]] },
  { name: "CPI (inflation)", color: "#a1a1aa", wiggle: 0, a: [[1925, 100], [1933, 75], [1945, 130], [1970, 280], [1980, 600], [2000, 1200], [2020, 1558]] },
];
const CRASHES: [number, number, string][] = [[1929, 1932, "1929–32"], [1973, 1974, "1973–74"], [2000, 2002, "2000–02"], [2008, 2009, "2008"]];
function logValue(a: Anchor[], year: number, wiggle: number, i: number) {
  const idx = a.findIndex(([y]) => y > year);
  const k = idx === -1 ? a.length - 2 : Math.max(0, idx - 1);
  const [y0, v0] = a[k], [y1, v1] = a[Math.min(k + 1, a.length - 1)];
  const t = y1 === y0 ? 0 : (year - y0) / (y1 - y0);
  const base = Math.log10(v0) + t * (Math.log10(v1) - Math.log10(v0));
  return base + wiggle * Math.sin(i * 2.3) * Math.sin(t * Math.PI); // wiggle vanishes at anchors
}

export function GrowthOf100() {
  const [on, setOn] = useState([true, true, true, true, true]);
  const W = 560, H = 340, pad = 46;
  const xs = scale([1925, 2020], [pad, W - pad]);
  const ys = scale([1.3, 7.3], [H - pad, pad]);
  const years = Array.from({ length: 96 }, (_, i) => 1925 + i);
  return (
    <Frame
      title="$100 invested at the end of 1925: the asset class that grew most also fell hardest along the way"
      controls={SERIES.map((s, i) => (
        <button key={s.name} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))} className={on[i] ? SEL : BTN} style={on[i] ? { background: s.color, borderColor: s.color } : {}}>{s.name}</button>
      ))}
      note="Stylised paths; the end values are the lecturer's slide figures from the textbook's Figure 11.1 (log scale: each gridline is 10× the one below). Small stocks ended above $10 million but lost about 90 % in 1929–32; T-bills never fell but barely beat inflation. Higher final value came with far bigger drops along the way."
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {CRASHES.map(([a, b, l], ci) => (
          <g key={l}><rect x={xs(a)} y={pad} width={Math.max(3, xs(b) - xs(a))} height={H - 2 * pad} fill="#fee2e2" />
            <text x={xs(a) + 2} y={ci === 3 ? pad + 10 : pad - 4} fontSize={10} fill="#be123c">{l}</text></g>
        ))}
        {[2, 3, 4, 5, 6, 7].map((e) => (
          <g key={e}><line x1={pad} y1={ys(e)} x2={W - pad} y2={ys(e)} stroke="#f4f4f5" />
            <text x={pad - 6} y={ys(e) + 4} fontSize={11} textAnchor="end" fill="#52525b">${e >= 6 ? `${10 ** (e - 6)}M` : e >= 3 ? `${10 ** (e - 3)}k` : "100"}</text></g>
        ))}
        <Axes w={W} h={H} pad={pad} xLabel="Year" yLabel="" />
        {[1940, 1960, 1980, 2000, 2020].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t}</text>)}
        {SERIES.map((s, si) => on[si] && (
          <polyline key={s.name} fill="none" stroke={s.color} strokeWidth={s.wiggle ? 2 : 1.8} strokeDasharray={si === 4 ? "4 3" : undefined}
            points={years.map((y, i) => `${xs(y).toFixed(1)},${ys(logValue(s.a, y, s.wiggle, i)).toFixed(1)}`).join(" ")} />
        ))}
        {SERIES.map((s, si) => (
          <g key={s.name} opacity={on[si] ? 1 : 0.3}>
            <rect x={pad + 8} y={pad + 12 + si * 16} width={14} height={4} fill={s.color} />
            <text x={pad + 28} y={pad + 18 + si * 16} fontSize={11} fill="#27272a">{s.name}: ${money(s.a[s.a.length - 1][1], 0)}</text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

/* ---------------- variance-steps ---------------- */
const RET = [10, -5, 20, 5, -10];
const MEAN = 4, DEV = RET.map((r) => r - MEAN), SQ = DEV.map((d) => d * d), SUM = 570, VAR = 142.5, SD = Math.sqrt(VAR);
const STEPS = ["Spread", "Square", "Share", "Square-root"];

export function VarianceSteps() {
  const [step, setStep] = useState(1);
  const W = 560, H = 320, pad = 46;
  const bx = (i: number) => 86 + i * 54;
  const ys = scale([-15, 25], [H - pad, pad]);
  const tx = [348, 392, 448, 512];
  return (
    <Frame
      title="Volatility in four moves: spread, square, share, square-root"
      controls={<>
        {STEPS.map((s, i) => <button key={s} onClick={() => setStep(i + 1)} className={step === i + 1 ? SEL : BTN}>{i + 1}. {s}</button>)}
        <button onClick={() => setStep(4)} className={BTN}>All</button>
      </>}
      note={<>
        {step === 1 && <>Five yearly returns, mean R̄ = {MEAN}.0 %. The amber segments are the deviations R − R̄; they always sum to zero, which is why we cannot just average them.</>}
        {step === 2 && <>Squaring makes every deviation positive and punishes big misses more: 16² = 256 counts for almost half the total.</>}
        {step === 3 && <>Add the squares (570) and divide by T − 1 = 4, not 5: the mean was estimated from the same data and used up one degree of freedom. Var = 142.5 %².</>}
        {step === 4 && <>Take the square root to get back to percent: SD = √142.5 = {SD.toFixed(2)} %. The shaded band is R̄ ± 1 SD. This is the volatility the exam asks for.</>}
      </>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {step >= 4 && <rect x={pad} y={ys(MEAN + SD)} width={290} height={ys(MEAN - SD) - ys(MEAN + SD)} fill="#fef3c7" />}
        <line x1={pad} y1={ys(0)} x2={330} y2={ys(0)} stroke="#a1a1aa" />
        <line x1={pad} y1={ys(MEAN)} x2={330} y2={ys(MEAN)} stroke="#0369a1" strokeDasharray="4 3" />
        <text x={318} y={ys(MEAN) + 13} fontSize={11} textAnchor="end" fill="#0369a1">R̄ = 4.0 %</text>
        {step >= 4 && <text x={300} y={ys(MEAN + SD) - 4} fontSize={10} textAnchor="end" fill="#b45309">+1 SD</text>}
        {step >= 4 && <text x={300} y={ys(MEAN - SD) + 11} fontSize={10} textAnchor="end" fill="#b45309">−1 SD</text>}
        {RET.map((r, i) => (
          <g key={i}>
            <rect x={bx(i) - 16} y={Math.min(ys(r), ys(0))} width={32} height={Math.abs(ys(r) - ys(0))} fill={r >= 0 ? "#0369a1" : "#e11d48"} opacity={0.75} />
            <text x={bx(i)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">Yr {i + 1}</text>
            <text x={bx(i)} y={r >= 0 ? ys(r) - 4 : ys(r) + 12} fontSize={11} textAnchor="middle" fill="#27272a">{r}%</text>
            <line x1={bx(i) + 20} y1={ys(MEAN)} x2={bx(i) + 20} y2={ys(r)} stroke="#f59e0b" strokeWidth={3} />
            <text x={bx(i) + 24} y={(ys(MEAN) + ys(r)) / 2 + 4} fontSize={10} fill="#b45309">{step >= 2 ? `${SQ[i]}` : (DEV[i] > 0 ? "+" : "") + DEV[i]}</text>
          </g>
        ))}
        {["Year", "R", "R − R̄", "(R − R̄)²"].map((h, c) => (c <= 1 || step >= c - 1) && <text key={h} x={tx[c]} y={62} fontSize={11} fontWeight={600} textAnchor="middle" fill="#52525b">{h}</text>)}
        {RET.map((r, i) => (
          <g key={i} fontSize={12} fill="#27272a">
            <text x={tx[0]} y={86 + i * 22} textAnchor="middle">{i + 1}</text>
            <text x={tx[1]} y={86 + i * 22} textAnchor="middle">{r}%</text>
            <text x={tx[2]} y={86 + i * 22} textAnchor="middle" fill="#b45309">{DEV[i] > 0 ? "+" : ""}{DEV[i]}</text>
            {step >= 2 && <rect x={tx[3] - 36} y={86 + i * 22 - 1 - Math.abs(DEV[i]) * 0.6} width={Math.abs(DEV[i]) * 1.2} height={Math.abs(DEV[i]) * 1.2} fill="#f59e0b" opacity={0.7} />}
            {step >= 2 && <text x={tx[3] + 10} y={86 + i * 22} textAnchor="middle">{SQ[i]}</text>}
          </g>
        ))}
        {step >= 3 && <line x1={330} y1={200} x2={540} y2={200} stroke="#d4d4d8" />}
        {step >= 3 && <text x={338} y={222} fontSize={12} fill="#27272a">Sum of squares = <tspan fontWeight={600}>{SUM}</tspan></text>}
        {step >= 3 && <text x={338} y={244} fontSize={12} fill="#27272a">÷ (T − 1) = ÷ 4 → Var = <tspan fontWeight={600}>{VAR}</tspan> %²</text>}
        {step >= 4 && <text x={338} y={270} fontSize={13} fill="#0369a1">√142.5 → SD = <tspan fontWeight={600}>{SD.toFixed(2)} %</tspan></text>}
      </svg>
    </Frame>
  );
}

/* ---------------- insurance-risk ---------------- */
const THEFT = [[37], [12], [88], [55], [71], [29]];
const QUAKE = [0, 0, 0, 100, 0, 0];

export function InsuranceRisk() {
  const [mode, setMode] = useState<"theft" | "quake">("theft");
  const [year, setYear] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setYear((y) => (y + 1) % 6), 1100);
    return () => clearInterval(t);
  }, [mode]);
  const hit = (i: number) => (mode === "theft" ? THEFT[year].includes(i) : QUAKE[year] === 100);
  const claims = (y: number) => (mode === "theft" ? THEFT[y].length : QUAKE[y]);
  const W = 560, H = 300, pad = 46;
  const ys = scale([0, 100], [H - pad, 60]);
  return (
    <Frame
      title="Same 1 % risk per house, yet the insurer's year is stable for theft and wild for earthquakes"
      controls={<>
        <button onClick={() => { setMode("theft"); setYear(0); }} className={mode === "theft" ? SEL : BTN}>Theft (independent)</button>
        <button onClick={() => { setMode("quake"); setYear(0); }} className={mode === "quake" ? SEL : BTN}>Earthquake (common)</button>
        <button onClick={() => setYear((year + 1) % 6)} className={BTN}>Next year →</button>
      </>}
      note={mode === "theft"
        ? <>Thefts are independent: about one house in 100 is hit each year, so claims are always ≈ 1 % of the portfolio. Pooling many independent risks makes the total almost certain: this risk is <b>diversifiable</b>.</>
        : <>An earthquake hits every house or none. Over a century the chance is still 1 % a year per house, but the insurer&apos;s claims swing between 0 % and 100 %: pooling does nothing. This is <b>common (systematic) risk</b>.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <text x={pad} y={40} fontSize={12} fill="#52525b">100 insured houses, year {year + 1}</text>
        {Array.from({ length: 100 }, (_, i) => (
          <rect key={i} x={pad + (i % 10) * 21} y={52 + Math.floor(i / 10) * 21} width={18} height={18} rx={2} fill={hit(i) ? "#e11d48" : "#e4e4e7"} style={{ transition: "all .2s" }} />
        ))}
        <text x={320} y={40} fontSize={12} fill="#52525b">Claims paid, % of houses insured</text>
        <line x1={320} y1={ys(0)} x2={W - pad + 10} y2={ys(0)} stroke="#a1a1aa" />
        {[0, 50, 100].map((t) => <text key={t} x={314} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{t}%</text>)}
        <line x1={320} y1={ys(1)} x2={W - pad + 10} y2={ys(1)} stroke="#0369a1" strokeDasharray="3 3" />
        <text x={W - pad + 8} y={ys(1) - 20} fontSize={10} textAnchor="end" fill="#0369a1">1 % expected every year</text>
        {QUAKE.map((_, y) => (
          <g key={y} opacity={y <= year ? 1 : 0.15}>
            <rect x={332 + y * 32} y={ys(claims(y)) - (claims(y) < 2 ? 2 : 0)} width={22} height={ys(0) - ys(claims(y)) + (claims(y) < 2 ? 2 : 0)} fill={y === year ? "#e11d48" : "#fda4af"} style={{ transition: "all .2s" }} />
            <text x={343 + y * 32} y={ys(claims(y)) - 6} fontSize={10} textAnchor="middle" fill="#27272a">{claims(y)}%</text>
            <text x={343 + y * 32} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">Y{y + 1}</text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

/* ---------------- volatility-vs-return ---------------- */
const PORTS = [["T-bills", 0.031, 0.034], ["Corporate bonds", 0.07, 0.064], ["S&P 500", 0.20, 0.12], ["Small stocks", 0.39, 0.18]] as const;
const STOCKS: [number, number][] = [[0.22, 0.09], [0.25, 0.13], [0.27, 0.06], [0.29, 0.095], [0.30, 0.11], [0.32, 0.08], [0.34, 0.14], [0.36, 0.07], [0.38, 0.12], [0.40, 0.05], [0.42, 0.10], [0.44, 0.15], [0.46, 0.08], [0.48, 0.06], [0.50, 0.12]];

export function VolatilityVsReturn() {
  const [view, setView] = useState<"ports" | "stocks" | "both">("ports");
  const W = 560, H = 320, pad = 46;
  const xs = scale([0, 0.55], [pad, W - pad]);
  const ys = scale([0, 0.22], [H - pad, pad]);
  const showP = view !== "stocks", showS = view !== "ports";
  return (
    <Frame
      title="Volatility is rewarded for large portfolios, not for individual stocks"
      controls={<>
        <button onClick={() => setView("ports")} className={view === "ports" ? SEL : BTN}>Portfolios</button>
        <button onClick={() => setView("stocks")} className={view === "stocks" ? SEL : BTN}>Individual stocks</button>
        <button onClick={() => setView("both")} className={view === "both" ? SEL : BTN}>Both</button>
      </>}
      note={showS && !showP
        ? "Fifteen large stocks (approximate, 1926–2020 style numbers): volatility 20–50 %, returns scattered 5–15 % with no trend. A single stock's volatility includes firm-specific risk that the market does not pay for."
        : showS ? "Put together: the portfolios line up, the single stocks do not. Only the part of volatility that survives diversification (systematic risk) earns a premium: the puzzle Chapter 12 solves with beta."
        : "Four diversified asset-class portfolios, 1926–2020 (approximate textbook figures): more volatility went with higher average return. T-bills 3.4 %, bonds 6.4 %, S&P 500 12 %, small stocks 18 %."}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Volatility (SD of annual return)" yLabel="Average annual return" />
        {[0.1, 0.2, 0.3, 0.4, 0.5].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        {[0.05, 0.1, 0.15, 0.2].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{pct(t, 0)}</text>)}
        {showP && <line x1={xs(0.01)} y1={ys(0.025)} x2={xs(0.43)} y2={ys(0.195)} stroke="#f59e0b" strokeDasharray="6 4" strokeWidth={1.5} />}
        {showS && STOCKS.map(([sd, r], i) => <circle key={i} cx={xs(sd)} cy={ys(r)} r={5} fill="#a1a1aa" opacity={0.9} />)}
        {showS && <line x1={xs(0.2)} y1={ys(0.097)} x2={xs(0.52)} y2={ys(0.097)} stroke="#52525b" strokeDasharray="3 3" />}
        {showS && <text x={xs(0.52)} y={ys(0.097) - 6} fontSize={11} textAnchor="end" fill="#52525b">single stocks: flat, ≈ 10 %</text>}
        {showP && PORTS.map(([n, sd, r]) => (
          <g key={n}><circle cx={xs(sd)} cy={ys(r)} r={7} fill="#0369a1" />
            <text x={xs(sd) + 10} y={ys(r) + 16} fontSize={12} fill="#27272a">{n}</text></g>
        ))}
      </svg>
    </Frame>
  );
}

/* ---------------- news-and-returns ---------------- */
const DRIFT = [0.10, 0.04, 0.16, -0.02, 0.08, 0.12, 0.00, 0.06];
const FREQ = [0.9, 1.3, 0.7, 1.1, 1.7, 0.8, 1.5, 1.0];
const COLORS = ["#7c3aed", "#0369a1", "#059669", "#f59e0b", "#a1a1aa", "#0ea5e9", "#52525b", "#d97706"];
const price = (s: number, t: number, news: string) => {
  const base = 100 * (1 + DRIFT[s] * t / 24) * (1 + 0.035 * Math.sin(t * FREQ[s] + s));
  const shock = t >= 12 ? (news === "market" ? 0.9 : news === "firm" && s === 0 ? 0.8 : 1) : 1;
  return base * shock;
};

export function NewsAndReturns() {
  const [news, setNews] = useState<"none" | "market" | "firm">("none");
  const W = 560, H = 380, pad = 46;
  const xs = scale([0, 24], [pad, W - pad]);
  const yTop = scale([75, 125], [200, pad]), yBot = scale([80, 120], [H - pad, 240]);
  const months = Array.from({ length: 25 }, (_, t) => t);
  const port = (t: number, n: string) => DRIFT.reduce((acc, _, s) => acc + price(s, t, n), 0) / 8;
  const drop = port(12, news) / port(12, "none") - 1;
  return (
    <Frame
      title="Common news moves the whole portfolio; firm-specific news is diluted across many stocks"
      controls={<>
        <button onClick={() => setNews("none")} className={news === "none" ? SEL : BTN}>No news</button>
        <button onClick={() => setNews("market")} className={news === "market" ? SEL : BTN}>Market-wide news</button>
        <button onClick={() => setNews("firm")} className={news === "firm" ? SEL : BTN}>Firm-specific news</button>
      </>}
      note={news === "none" ? "Eight stocks, 24 months, equal money in each. The lower panel is the equal-weighted portfolio. Press a button to release news in month 12."
        : news === "market" ? <>An interest-rate shock hits every stock by −10 % in month 12. The portfolio falls by the same <b>{pct(drop)}</b>: common risk cannot be diversified away.</>
        : <>One company loses a lawsuit and drops 20 % in month 12; the other seven are unchanged. The portfolio dips only <b>{pct(drop)}</b> (one eighth of 20 %): firm-specific risk is spread thin.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <text x={pad} y={pad - 14} fontSize={12} fill="#52525b">Eight stock prices (start = 100)</text>
        <line x1={xs(12)} y1={pad} x2={xs(12)} y2={H - pad} stroke="#e11d48" strokeDasharray="4 3" opacity={news === "none" ? 0.3 : 1} />
        <text x={xs(12) + 4} y={pad - 2} fontSize={11} fill="#e11d48">news, month 12</text>
        <line x1={pad} y1={200} x2={W - pad} y2={200} stroke="#a1a1aa" />
        {[80, 90, 100, 110, 120].map((v) => <text key={v} x={pad - 6} y={yTop(v) + 4} fontSize={11} textAnchor="end" fill="#52525b">{v}</text>)}
        {DRIFT.map((_, s) => (
          <polyline key={s} fill="none" stroke={COLORS[s]} strokeWidth={s === 0 && news === "firm" ? 2.5 : 1.5} style={{ transition: "all .2s" }}
            points={months.map((t) => `${xs(t).toFixed(1)},${yTop(price(s, t, news)).toFixed(1)}`).join(" ")} />
        ))}
        <text x={pad} y={232} fontSize={12} fill="#52525b">Equal-weighted portfolio (start = 100)</text>
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="#a1a1aa" />
        {[90, 100, 110].map((v) => <text key={v} x={pad - 6} y={yBot(v) + 4} fontSize={11} textAnchor="end" fill="#52525b">{v}</text>)}
        <polyline fill="none" stroke="#d4d4d8" strokeWidth={1.5} strokeDasharray="3 3" points={months.map((t) => `${xs(t).toFixed(1)},${yBot(port(t, "none")).toFixed(1)}`).join(" ")} />
        <polyline fill="none" stroke="#18181b" strokeWidth={2.5} style={{ transition: "all .2s" }} points={months.map((t) => `${xs(t).toFixed(1)},${yBot(port(t, news)).toFixed(1)}`).join(" ")} />
        {[0, 6, 12, 18, 24].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{t === 0 ? "month 0" : t}</text>)}
      </svg>
    </Frame>
  );
}
