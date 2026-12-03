"use client";
import { useState } from "react";
import { Frame, Slider, money, pct } from "./Frame";

const ROUNDS = [
  { name: "Founding", investor: "Founders", newShares: 1_000_000, price: 0.5 },
  { name: "Angel round", investor: "Angel", newShares: 500_000, price: 1 },
  { name: "Series A", investor: "VC fund A", newShares: 500_000, price: 3 },
  { name: "Series B", investor: "VC fund B", newShares: 1_000_000, price: 5 },
];
const COLORS = ["#0ea5e9", "#f59e0b", "#10b981", "#8b5cf6"];

export function FundingRounds() {
  const [step, setStep] = useState(0);
  const held = ROUNDS.slice(0, step + 1);
  const total = held.reduce((s, r) => s + r.newShares, 0);
  const r = ROUNDS[step];
  const pre = (total - r.newShares) * r.price, post = total * r.price;
  const widths = held.map((h) => (h.newShares / total) * 520);
  const starts = widths.map((_, i) => 20 + widths.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <Frame
      title="Funding rounds: each new round dilutes everyone who came before"
      controls={<>
        <button disabled={step === 0} onClick={() => setStep(step - 1)} className="rounded-md border border-zinc-300 px-3 py-1 disabled:opacity-40 hover:bg-zinc-50">← Previous</button>
        <span className="font-medium">{r.name}</span>
        <button disabled={step === ROUNDS.length - 1} onClick={() => setStep(step + 1)} className="rounded-md border border-zinc-300 px-3 py-1 disabled:opacity-40 hover:bg-zinc-50">Next round →</button>
      </>}
      note={step === 0
        ? <>Founders issue themselves 1,000,000 shares. No outside money yet.</>
        : <>{r.investor} buys {r.newShares.toLocaleString()} new shares at ${r.price.toFixed(2)}. Pre-money = {(total - r.newShares).toLocaleString()} × ${r.price.toFixed(2)} = <b>${money(pre, 0)}</b>. Post-money = {total.toLocaleString()} × ${r.price.toFixed(2)} = <b>${money(post, 0)}</b>. Founders now own {pct(1_000_000 / total)}.</>}
    >
      <svg viewBox="0 0 560 120" className="w-full h-auto">
        {held.map((h, i) => {
          const w = widths[i], x = starts[i];
          return (
            <g key={h.investor} style={{ transition: "all .5s" }}>
              <rect x={x} y={20} width={w} height={44} fill={COLORS[i]} rx={4} style={{ transition: "all .5s" }} />
              <text x={x + w / 2} y={47} fontSize={12} textAnchor="middle" fill="#fff" fontWeight={600}>{pct(h.newShares / total, 0)}</text>
              <text x={x + w / 2} y={84} fontSize={11} textAnchor="middle" fill="#3f3f46">{h.investor}</text>
            </g>
          );
        })}
        <text x={20} y={110} fontSize={12} fill="#52525b">Total shares: {total.toLocaleString()} · Price per share: ${r.price.toFixed(2)}</text>
      </svg>
    </Frame>
  );
}

const STEPS = [
  ["Choose underwriter(s)", "An investment bank leads; often a syndicate shares the risk. Firm commitment or best efforts is agreed."],
  ["Registration statement", "Filed with the regulator (SEC in the US). Contains the preliminary prospectus, the 'red herring'."],
  ["Valuation", "Underwriter values the firm (comparables, discounted cash flow) to set a price range."],
  ["Road show & book building", "Management pitches to institutional investors; the underwriter collects indications of interest."],
  ["Pricing", "Offer price set the night before trading. Final prospectus issued."],
  ["First day of trading", "Shares open on the exchange. Average first-day jump ('underpricing') historically ~17 %."],
  ["Stabilisation / greenshoe", "Underwriter may sell up to 15 % extra shares (over-allotment) and buy back to support the price."],
];

export function IpoTimeline() {
  const [i, setI] = useState(0);
  return (
    <Frame
      title="The IPO process, step by step"
      controls={<>
        <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-md border border-zinc-300 px-3 py-1 disabled:opacity-40 hover:bg-zinc-50">←</button>
        <span className="font-medium">Step {i + 1} of {STEPS.length}: {STEPS[i][0]}</span>
        <button disabled={i === STEPS.length - 1} onClick={() => setI(i + 1)} className="rounded-md border border-zinc-300 px-3 py-1 disabled:opacity-40 hover:bg-zinc-50">→</button>
      </>}
      note={STEPS[i][1]}
    >
      <svg viewBox="0 0 560 70" className="w-full h-auto">
        <line x1={30} y1={30} x2={530} y2={30} stroke="#d4d4d8" strokeWidth={3} />
        <line x1={30} y1={30} x2={30 + (500 * i) / (STEPS.length - 1)} y2={30} stroke="#0ea5e9" strokeWidth={3} style={{ transition: "all .4s" }} />
        {STEPS.map((s, k) => {
          const x = 30 + (500 * k) / (STEPS.length - 1);
          return (
            <g key={k} onClick={() => setI(k)} style={{ cursor: "pointer" }}>
              <circle cx={x} cy={30} r={k === i ? 11 : 7} fill={k <= i ? "#0ea5e9" : "#fff"} stroke="#0ea5e9" strokeWidth={2} style={{ transition: "all .3s" }} />
              <text x={x} y={58} fontSize={9} textAnchor="middle" fill="#52525b">{s[0].split(" ")[0]}</text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

export function RightsIssue() {
  const [sub, setSub] = useState(20);
  const [ratio, setRatio] = useState(4);
  const p = 28;
  const ex = (ratio * p + sub) / (ratio + 1);
  const right = p - ex;
  const W = 560, bar = (v: number) => (v / 32) * 300;
  return (
    <Frame
      title="Rights issue: why the share price drops on the ex-rights date"
      controls={<>
        <Slider label="Subscription price" value={sub} min={10} max={28} step={1} onChange={setSub} format={(v) => `$${v}`} />
        <Slider label="Rights per new share" value={ratio} min={1} max={8} onChange={setRatio} format={(v) => `${v} : 1`} />
      </>}
      note={<>Share trades at $28. Holders get 1 new share at ${sub} for every {ratio} held. Ex-rights price = ({ratio} × 28 + {sub}) / {ratio + 1} = <b>${ex.toFixed(2)}</b>. Value of one right = 28 − {ex.toFixed(2)} = ${right.toFixed(2)}. Shareholders who exercise lose nothing: the price drop is exactly offset by the cheap new shares.</>}
    >
      <svg viewBox={`0 0 ${W} 130`} className="w-full h-auto">
        {[["Price before (cum-rights)", p, "#71717a"], ["Ex-rights price", ex, "#0ea5e9"], ["Subscription price", sub, "#f59e0b"]].map(([label, v, c], k) => (
          <g key={k}>
            <text x={10} y={30 + k * 38} fontSize={12} fill="#3f3f46">{label as string}</text>
            <rect x={190} y={16 + k * 38} width={bar(v as number)} height={22} fill={c as string} rx={3} style={{ transition: "all .3s" }} />
            <text x={196 + bar(v as number)} y={32 + k * 38} fontSize={12} fill="#18181b">${(v as number).toFixed(2)}</text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}
