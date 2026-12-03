"use client";
import { useState } from "react";
import { Frame } from "./Frame";

/* Shared chip styling (house style: zinc border, selected = solid zinc-900) */
const chip = (on: boolean, offCls = "border-zinc-300 text-zinc-800", onCls = "bg-zinc-900 text-white border-zinc-900") =>
  `rounded-md border px-2.5 py-1.5 text-sm leading-tight transition-colors ${on ? onCls : `bg-white hover:border-zinc-500 ${offCls}`}`;

/* ───────────────────────── 1. SYMBOL DECODER ───────────────────────── */

type Sym = { s: string; name: string; means: string; unit: "%" | "€" | "years" | "pure number" | "periods"; from: string };

const SYMBOLS: Sym[] = [
  { s: "R", name: "Return", means: "What you earned on an investment over one period, as a fraction of what you paid.", unit: "%", from: "compute from prices and the dividend (ch 11), or given directly" },
  { s: "Rₜ", name: "Return in period t", means: "The return of one particular year (or month) t in a series of past returns.", unit: "%", from: "read from the table of past returns" },
  { s: "Div", name: "Dividend", means: "Cash paid per share during the period; Div₁ means paid at the end of year 1.", unit: "€", from: "given directly" },
  { s: "P₀", name: "Price today (start)", means: "The price you pay at the start of the period, the base of every return.", unit: "€", from: "given directly (the buying price)" },
  { s: "P₁", name: "Price at the end", means: "The price one period later, just after any dividend is paid.", unit: "€", from: "given directly (the selling price), or the unknown you solve for" },
  { s: "E[R]", name: "Expected return", means: "The return you expect on average next period; the CAPM gives it for a stock, probabilities give it for scenarios.", unit: "%", from: "compute (CAPM or probability-weighted), or given" },
  { s: "R̄", name: "Average return (R-bar)", means: "The arithmetic mean of past returns: add them up, divide by how many (T). Your best estimate of E[R].", unit: "%", from: "compute from the series of past returns" },
  { s: "Var", name: "Variance", means: "Average squared distance of the returns from their mean, divided by T − 1. Its unit is % squared, so it is never the final answer.", unit: "%", from: "compute from the series (then take the square root)" },
  { s: "SD (σ)", name: "Standard deviation = volatility", means: "The square root of the variance: the typical distance of a year's return from the average, in ordinary %.", unit: "%", from: "given as 'volatility', or compute as √Var" },
  { s: "T", name: "Number of observations", means: "How many past returns you have (5 years → T = 5). Divide by T for the mean, by T − 1 for the variance.", unit: "pure number", from: "count the returns in the question" },
  { s: "wᵢ / xᵢ", name: "Portfolio weight", means: "The fraction of the portfolio's value sitting in holding i; all weights add to 100 %.", unit: "%", from: "compute as value of holding ÷ total value, or given directly" },
  { s: "Cov", name: "Covariance", means: "How two returns move together, in % squared: positive when they rise together. Cov = ρ × σ₁ × σ₂.", unit: "%", from: "given directly, or compute from ρ and the two volatilities" },
  { s: "Corr (ρ)", name: "Correlation (rho)", means: "Covariance rescaled to lie between −1 and +1: +1 move in lockstep, 0 unrelated, −1 opposite.", unit: "pure number", from: "given directly (watch for 'perfectly negatively correlated' = −1)" },
  { s: "β", name: "Beta", means: "How much a stock moves for a 1 % move in the market: its sensitivity to systematic risk. The market itself has β = 1.", unit: "pure number", from: "given directly, or compute as Cov/Var_Mkt or ρ·σᵢ/σ_Mkt" },
  { s: "r_f", name: "Risk-free rate", means: "The return on a safe investment such as a Treasury bill; the starting point of the CAPM.", unit: "%", from: "given directly" },
  { s: "E[R_Mkt]", name: "Expected return on the market", means: "The return expected on the market portfolio of all risky assets. It is NOT the risk premium.", unit: "%", from: "given directly; subtract r_f to get the premium" },
  { s: "R_m − R_f", name: "Market risk premium (MRP)", means: "The extra return the market earns over the risk-free rate; the reward per unit of beta.", unit: "%", from: "given directly as 'market risk premium', or compute E[R_Mkt] − r_f" },
  { s: "CPN", name: "Coupon payment", means: "The cash a bond pays each period: coupon rate × face value ÷ payments per year.", unit: "€", from: "compute from the coupon rate and face value" },
  { s: "FV", name: "Face (par) value", means: "The amount the bond repays at maturity, usually 1,000. Also 'future value' in the time-value formulas.", unit: "€", from: "given directly (assume 1,000 if the question says 'par')" },
  { s: "y", name: "Yield to maturity", means: "The discount rate per period that makes the PV of a bond's cash flows equal to its price: the return a buyer earns by holding to maturity.", unit: "%", from: "given directly as 'yield' or 'investors require', or the unknown" },
  { s: "N", name: "Number of coupon periods", means: "Years to maturity × payments per year. A 4-year semiannual bond has N = 8.", unit: "periods", from: "compute from years to maturity and the coupon frequency" },
  { s: "n", name: "Number of periods (zero-coupon / FV formulas)", means: "How many compounding periods separate the two cash flows: (1 + r)ⁿ.", unit: "periods", from: "given as the time to maturity" },
  { s: "C", name: "Cash flow", means: "A single payment C, or the level payment of an annuity (then it plays the role of CPN).", unit: "€", from: "given directly" },
  { s: "r", name: "Discount rate / interest rate", means: "The rate per period used to move money through time; for a bond it is the yield, for equity the cost of equity.", unit: "%", from: "given directly, or the unknown you solve for" },
  { s: "PV", name: "Present value", means: "What a future cash flow is worth today: divide by (1 + r)ⁿ. A bond's price is the PV of its coupons and face value.", unit: "€", from: "compute" },
  { s: "g", name: "Growth rate", means: "The constant rate at which a dividend or cash flow grows each year in the growing-perpetuity formula C/(r − g).", unit: "%", from: "given directly" },
];

export function SymbolDecoder() {
  const [sel, setSel] = useState(0);
  const d = SYMBOLS[sel];
  return (
    <Frame
      title="Symbol decoder: every letter on the official formula sheet, in plain words"
      note={<>Tap any symbol as it is printed on the sheet. The unit tells you what kind of number you are looking for; the last line tells you where in the question it hides.</>}
    >
      <div className="flex flex-wrap gap-1.5">
        {SYMBOLS.map((x, i) => (
          <button key={x.s} type="button" onClick={() => setSel(i)} className={`font-mono text-base ${chip(i === sel)}`}>{x.s}</button>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-sky-200 bg-sky-50 p-4" style={{ transition: "all .2s" }}>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="font-mono text-3xl font-semibold text-sky-800">{d.s}</span>
          <span className="text-lg font-semibold text-zinc-800">{d.name}</span>
        </div>
        <p className="mt-2 text-base leading-relaxed text-zinc-800">{d.means}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="rounded-md bg-white px-2 py-1 text-zinc-700 ring-1 ring-zinc-200"><span className="text-zinc-500">Unit:</span> <b>{d.unit}</b></span>
          <span className="rounded-md bg-white px-2 py-1 text-zinc-700 ring-1 ring-zinc-200"><span className="text-zinc-500">Where it comes from:</span> {d.from}</span>
        </div>
      </div>
    </Frame>
  );
}

/* ───────────────────────── 2. FORMULA FINDER ───────────────────────── */

const GIVES = [
  ["prices", "start and end price"], ["dividend", "dividend"], ["series", "a series of past returns"], ["weights", "weights / values of holdings"],
  ["corr", "correlation or covariance"], ["vols", "volatilities"], ["beta", "beta"], ["rf", "risk-free rate"], ["mkt", "market return or market risk premium"],
  ["shares", "number of shares"], ["sharePrice", "current share price"], ["pre", "pre-money valuation"], ["new", "new money invested"],
  ["offerClose", "offer price and first-day close"], ["cpnRate", "coupon rate"], ["yield", "yield"], ["years", "years to maturity"], ["face", "face value"],
  ["ratio", "conversion ratio"], ["call", "call price"],
] as const;
type Give = (typeof GIVES)[number][0];

const ASKS = [
  ["return", "a return"], ["average", "an average"], ["vol", "a volatility"], ["range", "a 95 % range"], ["pret", "a portfolio return"],
  ["pvol", "a portfolio volatility"], ["beta", "a beta"], ["er", "an expected return / cost of equity"], ["weights", "weights or a market cap"],
  ["post", "a post-money valuation or ownership %"], ["under", "underpricing or money left on the table"], ["rights", "a share price after a rights issue"],
  ["price", "a bond price"], ["yield", "a yield"], ["coupon", "a coupon"], ["conv", "a conversion price / value"],
] as const;
type Ask = (typeof ASKS)[number][0];

type Answer = { n: number; title: string; ch: 11 | 12 | 14 | 15; gives: Give[]; asks: Ask[]; formula: string; first: string; trap: string };

/* The heart of the tool: every exam formula, keyed by what the question gives and asks. Notation mirrors the official sheet. */
const ANSWERS: Answer[] = [
  { n: 1, title: "Total (realized) return", ch: 11, gives: ["prices", "dividend"], asks: ["return"],
    formula: "Rₜ = Div₁ / P₀ + (P₁ − P₀) / P₀\n   = dividend yield + capital gain yield",
    first: "R = (Div₁ + P₁ − P₀) / P₀, with P₀ = the price you paid",
    trap: "Divide by the price you PAID, never by the selling price. The dividend is the one paid at the END of the holding period." },
  { n: 2, title: "Average return (arithmetic and geometric)", ch: 11, gives: ["series"], asks: ["average"],
    formula: "R̄ = (R₁ + R₂ + … + R_T) / T          (arithmetic)\nGeometric = [(1+R₁)(1+R₂)…(1+R_T)]^(1/T) − 1",
    first: "Write the T returns as decimals, then ΣR = …  and  R̄ = ΣR / T",
    trap: "A negative return of −6 % becomes 0.94 in the geometric product, not 1.06. Geometric ≤ arithmetic whenever returns vary; the exponent is 1/T, not 1/(T−1)." },
  { n: 3, title: "Variance and volatility (standard deviation)", ch: 11, gives: ["series"], asks: ["vol"],
    formula: "Var(R) = Σ (Rₜ − R̄)² / (T − 1)\nSD(R) = σ = √Var(R)",
    first: "R̄ = ΣR / T = … ; then one column of (Rₜ − R̄) and one of (Rₜ − R̄)²",
    trap: "Divide by T − 1 (the mean used up one degree of freedom), then take the square root. If you work in percentage points, 142.5 is in %², so SD = 11.9 %." },
  { n: 4, title: "95 % prediction interval and standard error", ch: 11, gives: ["series", "vols"], asks: ["range"],
    formula: "95 % range for next year ≈ R̄ ± 2 × SD(R)\nSE = SD(R) / √T      (precision of the average R̄)",
    first: "Lower = R̄ − 2·SD = … ;  Upper = R̄ + 2·SD = …",
    trap: "The 95 % range uses the SD itself; the standard error SD/√T is only for the accuracy of the average. Use 2 (or 1.96), not 1." },
  { n: 5, title: "Portfolio return", ch: 12, gives: ["weights", "series"], asks: ["pret"],
    formula: "R_P = w₁R₁ + w₂R₂ + … + wₙRₙ\nwᵢ = Value of investment i / Total value of portfolio",
    first: "w_A = value_A / (value_A + value_B) = … ;  w_B = 1 − w_A",
    trap: "Weights must add to 100 %. If you are given shares and prices, value = shares × price at the START; the portfolio return is then (end value − start value) / start value." },
  { n: 6, title: "Two-stock portfolio volatility", ch: 12, gives: ["weights", "corr", "vols"], asks: ["pvol"],
    formula: "Var(R_P) = w₁²σ₁² + w₂²σ₂² + 2 w₁w₂ ρ σ₁σ₂\nSD(R_P) = √Var(R_P)\nCov(R₁, R₂) = ρ σ₁ σ₂",
    first: "Var = (w₁σ₁)² + (w₂σ₂)² + 2·w₁·w₂·ρ·σ₁·σ₂, all σ as decimals",
    trap: "Do not forget the 2 in the cross term, and do not forget the square root at the end. If covariance is given, use 2w₁w₂Cov; do not multiply by σ₁σ₂ again. The weighted average of the σ's is right only when ρ = +1." },
  { n: 7, title: "Beta of a stock", ch: 12, gives: ["corr", "vols", "mkt"], asks: ["beta"],
    formula: "βᵢ = Cov(Rᵢ, R_Mkt) / Var(R_Mkt) = ρᵢ,Mkt × σᵢ / σ_Mkt\nor βᵢ = Δ(stock return) / Δ(market return)",
    first: "β = ρ × σ_stock / σ_market   (or Cov ÷ σ_market²)",
    trap: "Divide by the MARKET's volatility (or variance), never by the stock's. Beta has no unit. 'The market rises 2 % more than expected' → the stock rises β × 2 %." },
  { n: 8, title: "Portfolio beta", ch: 12, gives: ["weights", "beta"], asks: ["beta"],
    formula: "β_P = w₁β₁ + w₂β₂ + … + wₙβₙ",
    first: "β_P = Σ wᵢβᵢ with weights from values (equal weights = 0.5 each)",
    trap: "Beta averages, volatility does not. For the expected return you may either plug β_P into the CAPM or average the two CAPM returns: same answer." },
  { n: 9, title: "CAPM: expected return / cost of equity", ch: 12, gives: ["beta", "rf", "mkt"], asks: ["er", "beta"],
    formula: "E[Rᵢ] = r_f + βᵢ × (E[R_Mkt] − r_f)\nRearranged: βᵢ = (E[Rᵢ] − r_f) / (E[R_Mkt] − r_f)\nMRP = E[R_Mkt] − r_f",
    first: "MRP = E[R_Mkt] − r_f = …  (skip this line if the premium is given directly)",
    trap: "'Expected return on the market 8 %' is NOT the premium: subtract r_f first. 'Market risk premium 5 %' IS the premium: use it as is. For a project, use the beta of comparable firms in that business, not the company's own." },
  { n: 10, title: "Market capitalisation and value weights", ch: 12, gives: ["shares", "sharePrice"], asks: ["weights"],
    formula: "Market cap = shares outstanding × price per share\nwᵢ = market capᵢ / Σ market caps   (value-weighted)",
    first: "Cap_A = N_A × P_A = … ;  Cap_B = … ;  total = …",
    trap: "A value-weighted (market) portfolio uses market caps, not an equal split and not the share counts alone. After a price move the weights change by themselves without trading." },
  { n: 11, title: "Post-money valuation, price per share, ownership", ch: 14, gives: ["pre", "new", "shares"], asks: ["post"],
    formula: "Post-money = Pre-money + New money\nInvestor's stake = New money / Post-money\nPrice per share = Pre-money / existing shares\nNew shares = New money / price per share",
    first: "Post = pre + new = …   or, from a share deal: Post = price × (old + new shares)",
    trap: "The stake is new money over POST, not over pre. If the round is quoted as shares and a price, the post-money is the price × ALL shares after the round, and the pre-money is that price × the old shares." },
  { n: 12, title: "IPO underpricing, money left on the table, proceeds", ch: 14, gives: ["offerClose", "shares"], asks: ["under"],
    formula: "Underpricing = (P_close − P_offer) / P_offer\nMoney left on the table = (P_close − P_offer) × shares sold\nNet proceeds = P_offer × shares × (1 − spread)",
    first: "Gap per share = close − offer = …",
    trap: "Money left on the table uses the shares SOLD in the IPO, not all shares outstanding. The spread (7 %) comes off the offer price; the first-day close never reaches the company." },
  { n: 13, title: "Rights issue: price per share afterwards", ch: 14, gives: ["shares", "sharePrice", "new"], asks: ["rights"],
    formula: "P_after = (old value + new money) / (old shares + new shares)\nold value = old shares × P_old ; new money = new shares × P_sub\nValue of one right (per old share) = P_old − P_after",
    first: "New shares = old shares / rights needed per new share ;  cash raised = new shares × subscription price",
    trap: "Weight by share counts; never average the two prices 50/50. A holder who exercises is not harmed: the price drop is exactly offset by the cheap new shares (a 4-rights-for-1 at €19 with P_old = €24 gives €23)." },
  { n: 14, title: "Bond price and coupon payment", ch: 15, gives: ["cpnRate", "yield", "years", "face"], asks: ["price", "coupon"],
    formula: "CPN = Coupon rate × Face value / payments per year\nBond value = CPN × (1/y)[1 − 1/(1+y)^N] + FV / (1+y)^N",
    first: "CPN = … ;  y = yield per period ;  N = number of periods",
    trap: "Semiannual: halve the coupon rate AND the yield, double N. The coupon rate only sets the coupon; the yield does the discounting. Coupon rate > yield → premium (price above face)." },
  { n: 15, title: "Zero-coupon bond: price and yield", ch: 15, gives: ["face", "years", "sharePrice"], asks: ["yield", "price"],
    formula: "P = FV / (1 + r)ⁿ\nso  r = (FV / P)^(1/n) − 1",
    first: "(1 + r)ⁿ = FV / P = …",
    trap: "Take the n-th ROOT, do not divide by n. A zero always trades at a discount; its only cash flow is the face value at maturity." },
  { n: 16, title: "Convertible bond and yield to call", ch: 15, gives: ["ratio", "sharePrice", "face", "call"], asks: ["conv", "yield"],
    formula: "Conversion price = Face value / Conversion ratio\nConversion value = Conversion ratio × share price\nYield to call: bond value formula with FV = call price\n  and N = periods to the call date, solve for y",
    first: "Conversion price = 1,000 / ratio = … ;  compare with today's share price",
    trap: "When the company calls, convert only if conversion value > call price. The conversion price is a threshold set at issue, not today's share price. YTC uses the call price as the final payment." },
];

export function FormulaFinder() {
  const [gives, setGives] = useState<Give[]>([]);
  const [ask, setAsk] = useState<Ask | null>(null);
  const toggle = (g: Give) => setGives((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));
  const nothing = gives.length === 0 && ask === null;
  const overlap = (a: Answer) => gives.filter((g) => a.gives.includes(g)).length;
  const byAsk = ask ? ANSWERS.filter((a) => a.asks.includes(ask)) : ANSWERS;
  const found = nothing ? [] : (ask ? byAsk : byAsk.filter((a) => gives.every((g) => a.gives.includes(g)))).slice().sort((a, b) => overlap(b) - overlap(a));
  const chColor: Record<number, string> = { 11: "bg-emerald-600", 12: "bg-sky-700", 14: "bg-violet-600", 15: "bg-amber-500" };
  return (
    <Frame
      title="Formula finder: tick what the question gives, pick what it asks, read off the formula"
      controls={<button type="button" onClick={() => { setGives([]); setAsk(null); }} className="rounded-md border border-zinc-300 px-2 py-1 text-sm hover:border-zinc-500">Clear</button>}
      note={<>Step 1 may be several chips; step 2 is one. If several formulas appear, the one that uses most of your chips is on top. The &ldquo;first line&rdquo; is what to write on paper before you touch the calculator.</>}
    >
      <div className="text-sm font-semibold text-zinc-700">Step 1 &middot; What does the question GIVE you? <span className="font-normal text-zinc-500">(tick all that apply)</span></div>
      <div className="mt-1.5 flex flex-wrap gap-1.5" data-step="gives">
        {GIVES.map(([id, label]) => <button key={id} type="button" onClick={() => toggle(id)} className={chip(gives.includes(id))}>{label}</button>)}
      </div>
      <div className="mt-4 text-sm font-semibold text-zinc-700">Step 2 &middot; What does it ASK for? <span className="font-normal text-zinc-500">(pick one)</span></div>
      <div className="mt-1.5 flex flex-wrap gap-1.5" data-step="asks">
        {ASKS.map(([id, label]) => <button key={id} type="button" onClick={() => setAsk(ask === id ? null : id)} className={chip(ask === id, undefined, "bg-sky-700 text-white border-sky-700")}>{label}</button>)}
      </div>
      <div className="mt-4 space-y-3" data-step="answers">
        {nothing && <div className="rounded-lg border border-dashed border-zinc-300 p-4 text-center text-base text-zinc-500">Start by ticking the numbers the question hands you.</div>}
        {!nothing && found.length === 0 && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-base text-rose-700">
            <b>Re-read the question: what number is unknown?</b> No single formula uses all of those together. Untick a chip, or pick what the question asks for in step 2.
          </div>
        )}
        {found.map((a) => (
          <div key={a.n} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4" data-answer={a.n}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded px-1.5 py-0.5 text-xs font-semibold text-white ${chColor[a.ch]}`}>Chapter {a.ch}</span>
              <span className="text-base font-semibold text-zinc-800">{a.title}</span>
            </div>
            <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-md border border-zinc-200 bg-white p-3 font-mono text-sm leading-relaxed text-sky-900">{a.formula}</pre>
            <div className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
              <div className="rounded-md border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-900"><div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">First line on paper</div><div className="mt-0.5 font-mono">{a.first}</div></div>
              <div className="rounded-md border border-rose-200 bg-rose-50 p-2.5 text-rose-900"><div className="text-xs font-semibold uppercase tracking-wide text-rose-700">Classic trap</div><div className="mt-0.5">{a.trap}</div></div>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────────────────── 3. QUESTION MAP ───────────────────────── */

type QType = { label: string; ex: string };
type Chapter = { ch: number; name: string; color: string; theory: QType[]; calc: QType[] };

const MAP: Chapter[] = [
  { ch: 14, name: "Raising Equity Capital", color: "border-violet-300 bg-violet-50",
    theory: [
      { label: "Define", ex: "A pension fund commits €50m to a venture capital fund as a limited partner. Which best describes the pension fund?" },
      { label: "Compare", ex: "Which of the following is NOT an advantage of taking a company public through an IPO?" },
      { label: "True / false", ex: "True or false? In a best-efforts IPO the underwriter guarantees that the entire issue will be sold at the offer price." },
      { label: "Which is NOT", ex: "Which of the following is not one of the four sources of outside equity for a private company?" },
    ],
    calc: [
      { label: "Post-money & ownership", ex: "A VC invests $3.3m for 550,000 new shares; 450,000 shares already exist. What is the post-money valuation and the VC's stake?" },
      { label: "Underpricing & proceeds", ex: "8 million shares sold at $18.00 close the first day at $22.50. How much money was left on the table? With a 7 % spread, what did the firm receive?" },
      { label: "Rights issue price", ex: "10m shares at €24; four rights plus €19 buy one new share. What is the share price after the issue, and the value of a right?" },
    ] },
  { ch: 15, name: "Debt Financing", color: "border-amber-300 bg-amber-50",
    theory: [
      { label: "Define", ex: "A German firm issues yen bonds in Japan to Japanese investors. Which term describes this bond? (Samurai: a foreign bond)" },
      { label: "Compare", ex: "A mortgage bond, a senior debenture and a subordinated debenture have the same maturity. Which should carry the highest yield, and why?" },
      { label: "True / false", ex: "True or false? A sinking fund lets the issuer retire part of the issue before maturity, reducing the amount due at maturity." },
      { label: "Which is NOT", ex: "Which feature would RAISE rather than lower the yield a new bond must offer: a call provision, collateral, a sinking fund, or a covenant?" },
    ],
    calc: [
      { label: "Bond price", ex: "Face €1,000, 6 % annual coupon, 5 years, investors require 4 %. What is the bond worth, and does it sell at a premium or a discount?" },
      { label: "Coupon / sinking-fund payment", ex: "€400m of 6 % bonds; the sinking fund retires 12.5 % at par each year. What is the total payment on the first coupon date?" },
      { label: "Conversion price / value", ex: "Face $1,000, conversion ratio 40, shares at $22. What is the conversion price, and should a holder convert if the bond is called at $1,020?" },
      { label: "Zero-coupon yield / YTC", ex: "A zero-coupon bond with face 1,000 and 5 years to maturity sells for 820. What is its yield to maturity?" },
    ] },
  { ch: 11, name: "Risk and Return in Capital Markets", color: "border-emerald-300 bg-emerald-50",
    theory: [
      { label: "Define", ex: "Which of the following risks is diversifiable (unsystematic): a recession, an interest-rate rise, or a product recall at one firm?" },
      { label: "Compare", ex: "Over 1926–2021, which US asset class had the highest average return AND the highest volatility?" },
      { label: "True / false", ex: "True or false? Holding a large, well-diversified portfolio eliminates systematic risk as well as firm-specific risk." },
      { label: "Which is NOT", ex: "Which of the following is NOT an example of systematic (common) risk?" },
    ],
    calc: [
      { label: "Realized return", ex: "Bought at €42.00; a year later a €0.60 dividend is paid and the share is sold for €45.50. What was the realized return?" },
      { label: "Average (arithmetic / geometric)", ex: "Returns of 20 %, −10 %, 15 %, −5 %, 10 %. Compute the arithmetic average and the geometric average return." },
      { label: "Volatility (Var, SD)", ex: "Returns of 8 %, −6 %, 15 %, 11 % over four years. What is the variance and the standard deviation?" },
      { label: "95 % prediction interval", ex: "Average return 9 %, standard deviation 18 %. Give the 95 % prediction interval for next year's return." },
    ] },
  { ch: 12, name: "Systematic Risk and the Equity Risk Premium", color: "border-sky-300 bg-sky-50",
    theory: [
      { label: "Define", ex: "Which of the following best describes what a stock's beta measures?" },
      { label: "Compare", ex: "For two stocks, the portfolio volatility equals the weighted average of the two volatilities only when … (correlation = +1)." },
      { label: "True / false", ex: "True or false? According to the CAPM a stock with a beta of zero has an expected return equal to the risk-free rate." },
      { label: "Which is NOT", ex: "A stock plots ABOVE the security market line. According to the CAPM it is: overpriced / underpriced / correctly priced / risk-free?" },
    ],
    calc: [
      { label: "Portfolio return", ex: "€20,000 in A (expected 8 %) and €30,000 in B (expected 13 %). What is the expected return of the portfolio?" },
      { label: "Portfolio volatility", ex: "60 % in X (σ 30 %) and 40 % in Y (σ 20 %), correlation 0.25. What is the portfolio's standard deviation?" },
      { label: "Beta / portfolio beta", ex: "Stock A has β 0.8 and stock B β 1.4. What is the beta of an equally weighted portfolio, and its CAPM expected return?" },
      { label: "CAPM expected return", ex: "r_f = 3 %, expected market return 8 %, β = 1.3. What expected return does the CAPM give?" },
    ] },
];

export function QuestionMap() {
  const [pick, setPick] = useState<{ ch: number; kind: "theory" | "calc"; i: number }>({ ch: 11, kind: "calc", i: 0 });
  const cur = MAP.find((c) => c.ch === pick.ch)!;
  const q = cur[pick.kind][pick.i];
  return (
    <Frame
      title="Question map: the whole exam on one screen, by chapter and by question type"
      note={<>Every exam question is one of these boxes. Theory questions are 2 marks each and quick; calculation questions are 3 to 6 marks and are where the formula sheet earns its keep. Tap a type to see what its stem looks like.</>}
    >
      <div className="flex items-center gap-3 text-sm">
        <span className="w-28 shrink-0 text-zinc-600">Past-mock mix</span>
        <div className="flex h-7 flex-1 overflow-hidden rounded-md text-xs font-semibold text-white">
          <div className="flex items-center justify-center bg-zinc-600" style={{ width: "60%" }}>Theory ≈ 60 %</div>
          <div className="flex items-center justify-center bg-sky-700" style={{ width: "40%" }}>Calculation ≈ 40 %</div>
        </div>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {MAP.map((c) => (
          <div key={c.ch} className={`rounded-lg border p-3 ${c.color}`}>
            <div className="text-sm font-semibold text-zinc-800"><span className="text-zinc-500">Ch {c.ch}</span> {c.name}</div>
            {(["theory", "calc"] as const).map((kind) => (
              <div key={kind} className="mt-2">
                <div className={`text-[11px] font-semibold uppercase tracking-wide ${kind === "theory" ? "text-zinc-500" : "text-sky-700"}`}>{kind === "theory" ? "Theory" : "Calculation"}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {c[kind].map((t, i) => {
                    const on = pick.ch === c.ch && pick.kind === kind && pick.i === i;
                    return <button key={t.label} type="button" onClick={() => setPick({ ch: c.ch, kind, i })} className={chip(on, kind === "calc" ? "border-sky-300 text-sky-900" : undefined)}>{t.label}</button>;
                  })}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-lg border border-zinc-300 bg-white p-4" style={{ transition: "all .2s" }}>
        <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Example stem &middot; Ch {cur.ch} &middot; {pick.kind === "theory" ? "Theory" : "Calculation"} &middot; {q.label}</div>
        <p className="mt-1 text-base leading-relaxed text-zinc-800">{q.ex}</p>
      </div>
    </Frame>
  );
}
