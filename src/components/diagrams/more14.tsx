"use client";
import { useState } from "react";
import { Frame, Slider, money, pct } from "./Frame";

const BTN = "rounded-md border border-zinc-300 px-2 py-1 text-sm hover:border-zinc-500";
const SEL = "rounded-md border px-2 py-1 text-sm bg-zinc-900 text-white border-zinc-900";

/* ---------------- financing-lifecycle ---------------- */
const HOLDERS = ["Founders", "Angels", "VC A", "VC B", "VC C", "Public"];
const HCOL = ["#0369a1", "#f59e0b", "#059669", "#7c3aed", "#e11d48", "#a1a1aa"];
const STAGES = [
  { name: "Founders", who: "The founders themselves (plus friends & family)", size: "Savings and sweat equity", gets: "Common stock", exit: "None yet: the company is private", own: [100] },
  { name: "Angels", who: "Wealthy individuals or angel groups", size: "Seed: €0.1 to 1m", gets: "Convertible preferred stock (or a convertible note)", exit: "Cash out at a later round, IPO or acquisition", own: [80, 20] },
  { name: "VC Series A", who: "A venture-capital fund (limited partners’ money)", size: "€2 to 15m", gets: "Convertible preferred stock, board seat, control rights", exit: "IPO or acquisition within ~5 to 7 years", own: [60, 15, 25] },
  { name: "Series B", who: "VC funds, often a new lead investor", size: "Tens of millions", gets: "Convertible preferred (senior to earlier rounds)", exit: "IPO or acquisition", own: [45, 11, 19, 25] },
  { name: "Series C", who: "Late-stage VC, growth funds, strategic investors", size: "Tens of millions", gets: "Convertible preferred", exit: "IPO or acquisition", own: [35, 9, 15, 19, 22] },
  { name: "IPO", who: "The public, through underwriters", size: "Hundreds of millions", gets: "Common stock (all preferred converts into common at the IPO)", exit: "This is the exit: early investors can now sell on the exchange", own: [25, 6, 11, 14, 16, 28] },
  { name: "SEO", who: "The public again (cash offer or rights offer)", size: "Any amount the firm needs", gets: "Common stock", exit: "Already public; a seasoned offering raises more capital", own: [22, 5, 10, 12, 14, 37] },
];

export function FinancingLifecycle() {
  const [s, setS] = useState(2);
  const st = STAGES[s];
  return (
    <Frame
      title="Financing lifecycle: each stage brings new investors, and the founders’ slice shrinks every time"
      controls={STAGES.map((x, k) => <button key={x.name} onClick={() => setS(k)} className={k === s ? SEL : BTN}>{x.name}</button>)}
      note={<>Each row is the cap table after that stage. Angels and VCs take <b>convertible preferred</b> stock (paid before common if things go badly, converts into common at the IPO); founders and the public hold <b>common</b>. Percentages are stylised.</>}
    >
      <svg viewBox="0 0 560 300" className="w-full h-auto">
        <line x1={40} y1={34} x2={520} y2={34} stroke="#d4d4d8" strokeWidth={3} />
        <line x1={40} y1={34} x2={40 + 80 * s} y2={34} stroke="#0369a1" strokeWidth={3} style={{ transition: "all .3s" }} />
        {STAGES.map((x, k) => (
          <g key={x.name} onClick={() => setS(k)} style={{ cursor: "pointer" }}>
            <circle cx={40 + 80 * k} cy={34} r={k === s ? 10 : 6} fill={k <= s ? "#0369a1" : "#fff"} stroke="#0369a1" strokeWidth={2} style={{ transition: "all .2s" }} />
            <text x={40 + 80 * k} y={62} fontSize={11} textAnchor="middle" fill={k === s ? "#18181b" : "#52525b"} fontWeight={k === s ? 600 : 400}>{x.name}</text>
          </g>
        ))}
        {STAGES.map((x, k) => {
          const y = 84 + k * 29;
          const starts = x.own.map((_, i) => x.own.slice(0, i).reduce((a, b) => a + b, 0));
          return (
            <g key={x.name} onClick={() => setS(k)} style={{ cursor: "pointer" }} opacity={k === s ? 1 : 0.55}>
              <text x={96} y={y + 15} fontSize={11} textAnchor="end" fill="#3f3f46" fontWeight={k === s ? 600 : 400}>{x.name}</text>
              {x.own.map((o, i) => (
                <g key={i}>
                  <rect x={104 + starts[i] * 4.3} y={y} width={o * 4.3} height={22} fill={HCOL[i]} />
                  {o >= 9 && <text x={104 + (starts[i] + o / 2) * 4.3} y={y + 15} fontSize={11} textAnchor="middle" fill="#fff" fontWeight={600}>{o}%</text>}
                </g>
              ))}
              {k === s && <rect x={103} y={y - 1} width={432} height={24} fill="none" stroke="#18181b" strokeWidth={1.5} />}
            </g>
          );
        })}
        {HOLDERS.map((h, i) => <g key={h}><rect x={104 + i * 72} y={289} width={10} height={10} fill={HCOL[i]} /><text x={118 + i * 72} y={298} fontSize={11} fill="#52525b">{h}</text></g>)}
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 rounded-md bg-zinc-50 p-3 text-xs text-zinc-700 sm:grid-cols-4">
        <div><div className="font-semibold text-zinc-500">Who invests</div>{st.who}</div>
        <div><div className="font-semibold text-zinc-500">Typical size</div>{st.size}</div>
        <div><div className="font-semibold text-zinc-500">Investor gets</div>{st.gets}</div>
        <div><div className="font-semibold text-zinc-500">Exit</div>{st.exit}</div>
      </div>
    </Frame>
  );
}

/* ---------------- dilution ---------------- */
export function Dilution() {
  const [pre, setPre] = useState(8);
  const [nw, setNw] = useState(2);
  const existing = 1_000_000;
  const post = pre + nw, price = (pre * 1e6) / existing, newShares = (nw * 1e6) / price, total = existing + newShares;
  const stake = nw / post;
  const fw = (1 - stake) * 520;
  return (
    <Frame
      title="Dilution: the investor’s stake is simply the cheque divided by the post-money valuation"
      controls={<>
        <Slider label="Pre-money" value={pre} min={1} max={20} step={0.5} onChange={setPre} format={(v) => `€${v.toFixed(1)}m`} />
        <Slider label="New money" value={nw} min={0.5} max={10} step={0.5} onChange={setNw} format={(v) => `€${v.toFixed(1)}m`} />
      </>}
      note={<>The <b>pre-money</b> valuation (€{pre.toFixed(1)}m) is what the founders’ company is worth before the cheque. The new slice is the cheque over the post: €{nw.toFixed(1)}m ÷ €{post.toFixed(1)}m = <b>{pct(stake)}</b>. Founders keep pre ÷ post = {pct(1 - stake)}. Both routes (money or shares) must agree.</>}
    >
      <svg viewBox="0 0 560 120" className="w-full h-auto">
        <rect x={20} y={20} width={fw} height={40} fill="#0369a1" rx={4} style={{ transition: "all .2s" }} />
        <rect x={20 + fw} y={20} width={520 - fw} height={40} fill="#f59e0b" rx={4} style={{ transition: "all .2s" }} />
        <text x={20 + fw / 2} y={45} fontSize={13} textAnchor="middle" fill="#fff" fontWeight={600}>Founders {pct(1 - stake)}</text>
        {stake > 0.09 && <text x={20 + fw + (520 - fw) / 2} y={45} fontSize={13} textAnchor="middle" fill="#fff" fontWeight={600}>Investor {pct(stake)}</text>}
        <text x={20 + fw / 2} y={82} fontSize={11} textAnchor="middle" fill="#52525b">{existing.toLocaleString()} shares · worth €{pre.toFixed(1)}m</text>
        <text x={20 + fw + (520 - fw) / 2} y={82} fontSize={11} textAnchor={stake > 0.2 ? "middle" : "end"} fill="#52525b">{Math.round(newShares).toLocaleString()} new shares · €{nw.toFixed(1)}m</text>
        <text x={280} y={108} fontSize={12} textAnchor="middle" fill="#18181b">Post-money = €{pre.toFixed(1)}m + €{nw.toFixed(1)}m = <tspan fontWeight={600}>€{post.toFixed(1)}m</tspan> · {Math.round(total).toLocaleString()} shares in total</text>
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-zinc-700 sm:grid-cols-4">
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">Price per share</div>€{pre.toFixed(1)}m ÷ 1,000,000 = <b>€{price.toFixed(2)}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">New shares</div>€{nw.toFixed(1)}m ÷ €{price.toFixed(2)} = <b>{Math.round(newShares).toLocaleString()}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">Stake, money route</div>{nw.toFixed(1)} ÷ {post.toFixed(1)} = <b>{pct(stake)}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">Stake, share route</div>{Math.round(newShares).toLocaleString()} ÷ {Math.round(total).toLocaleString()} = <b>{pct(newShares / total)}</b></div>
      </div>
    </Frame>
  );
}

/* ---------------- ipo-methods ---------------- */
export function IpoMethods() {
  const [weak, setWeak] = useState(true);
  const shares = 10, offer = 20, spread = 0.07, net = offer * (1 - spread); // €m shares, € per share
  const clear = weak ? 16 : 24, sold = weak ? 7 : 10;
  const cols = [
    { name: "Firm commitment", firm: shares * net, uw: weak ? shares * clear - shares * net : shares * offer * spread, uwLabel: weak ? "underwriter loss" : "underwriter spread", risk: ["Underwriter bears the risk:", "it already paid €186m for the shares."] },
    { name: "Best efforts", firm: sold * net, uw: sold * offer * spread, uwLabel: "underwriter fee", risk: ["Firm bears the risk:", weak ? "3m shares stay unsold." : "all shares sold this time."] },
    { name: "Auction", firm: shares * clear, uw: 0, uwLabel: "", risk: ["Price adjusts to the clearing bid;", "nobody is left holding unsold shares."] },
  ];
  const base = 200, sc = 0.48;
  return (
    <Frame
      title="IPO methods: who is left holding the bag when demand turns out weak"
      controls={<>
        <button onClick={() => setWeak(true)} className={weak ? SEL : BTN}>Demand turns out weak</button>
        <button onClick={() => setWeak(false)} className={!weak ? SEL : BTN}>Demand strong</button>
      </>}
      note={<>10m shares, offer price €20, 7% spread (firm nets €18.60 a share, €186m planned). {weak ? <>Weak demand: the market only clears at €16. <b>Firm commitment</b>: the underwriter bought everything at €18.60 and resells at €16, losing €26m; the firm still gets €186m. <b>Best efforts</b>: 3m shares go unsold and the firm’s proceeds drop to €130m. <b>Auction</b>: the price falls to the clearing bid, €160m is raised, nobody holds unsold stock.</> : <>Strong demand: every method sells out. Firm commitment and best efforts still raise only €186m at the fixed €20 (the pop goes to investors); the auction clears at €24 and raises €240m.</>}</>}
    >
      <svg viewBox="0 0 560 330" className="w-full h-auto">
        {cols.map((c, k) => {
          const x0 = 10 + k * 185;
          return (
            <g key={c.name}>
              <rect x={x0} y={4} width={175} height={322} rx={8} fill="#fafafa" stroke="#e4e4e7" />
              <text x={x0 + 87} y={26} fontSize={13} textAnchor="middle" fontWeight={600} fill="#18181b">{c.name}</text>
              <line x1={x0 + 12} y1={base} x2={x0 + 163} y2={base} stroke="#a1a1aa" />
              <rect x={x0 + 22} y={base - 186 * sc} width={50} height={186 * sc} fill="none" stroke="#a1a1aa" strokeDasharray="3 3" />
              <rect x={x0 + 22} y={base - c.firm * sc} width={50} height={c.firm * sc} fill={Math.round(c.firm) < 186 ? "#e11d48" : Math.round(c.firm) > 186 ? "#059669" : "#0369a1"} style={{ transition: "all .3s" }} />
              <text x={x0 + 47} y={base - Math.max(c.firm, 186) * sc - 6} fontSize={12} textAnchor="middle" fontWeight={600} fill="#18181b">€{c.firm.toFixed(0)}m</text>
              <text x={x0 + 47} y={base + 14} fontSize={11} textAnchor="middle" fill="#52525b">firm receives</text>
              {k < 2 ? <>
                <rect x={x0 + 100} y={c.uw >= 0 ? base - c.uw * sc : base} width={50} height={Math.abs(c.uw) * sc} fill={c.uw >= 0 ? "#059669" : "#e11d48"} style={{ transition: "all .3s" }} />
                <text x={x0 + 125} y={c.uw >= 0 ? base - c.uw * sc - 6 : base + Math.abs(c.uw) * sc + 14} fontSize={12} textAnchor="middle" fontWeight={600} fill={c.uw >= 0 ? "#059669" : "#e11d48"}>{c.uw >= 0 ? "+" : "−"}€{Math.abs(c.uw).toFixed(1)}m</text>
                <text x={x0 + 125} y={c.uw >= 0 ? base + 14 : base + 42} fontSize={11} textAnchor="middle" fill="#52525b">{c.uwLabel}</text>
              </> : <>
                <line x1={x0 + 100} y1={70} x2={x0 + 100} y2={base} stroke="#a1a1aa" />
                <line x1={x0 + 130} y1={70} x2={x0 + 130} y2={base} stroke="#52525b" strokeDasharray="3 3" />
                <text x={x0 + 130} y={62} fontSize={10} textAnchor="middle" fill="#52525b">10m shares</text>
                <line x1={x0 + 100} y1={weak ? 110 : 80} x2={x0 + 160} y2={weak ? 190 : 160} stroke="#f59e0b" strokeWidth={2} style={{ transition: "all .3s" }} />
                <circle cx={x0 + 130} cy={weak ? 150 : 120} r={5} fill="#f59e0b" style={{ transition: "all .3s" }} />
                <text x={x0 + 138} y={weak ? 146 : 116} fontSize={11} fill="#b45309" fontWeight={600}>€{clear}</text>
                <text x={x0 + 130} y={base + 14} fontSize={11} textAnchor="middle" fill="#52525b">demand → price</text>
              </>}
              <text x={x0 + 87} y={270} fontSize={11} textAnchor="middle" fill="#3f3f46" fontWeight={600}>{c.risk[0]}</text>
              <text x={x0 + 87} y={286} fontSize={11} textAnchor="middle" fill="#3f3f46">{c.risk[1]}</text>
              <text x={x0 + 87} y={312} fontSize={11} textAnchor="middle" fill="#71717a">{k === 0 ? "shares bought at €18.60, resold" : k === 1 ? "paid only for what is sold" : "fee usually smaller"}</text>
            </g>
          );
        })}
      </svg>
    </Frame>
  );
}

/* ---------------- underpricing-pop ---------------- */
export function UnderpricingPop() {
  const [offer, setOffer] = useState(20);
  const [pop, setPop] = useState(20);
  const [sh, setSh] = useState(10);
  const close = offer * (1 + pop / 100), left = (close - offer) * sh, spread = 0.07 * offer * sh;
  const h = (v: number) => (v / 80) * 150;
  return (
    <Frame
      title="Underpricing: the first-day pop is money the issuing firm left on the table"
      controls={<>
        <Slider label="Offer price" value={offer} min={10} max={40} step={1} onChange={setOffer} format={(v) => `€${v}`} />
        <Slider label="First-day pop" value={pop} min={-10} max={100} step={5} onChange={setPop} format={(v) => `${v > 0 ? "+" : ""}${v}%`} />
        <Slider label="Shares sold" value={sh} min={1} max={20} step={1} onChange={setSh} format={(v) => `${v}m`} />
      </>}
      note={<>Underpricing = (close − offer) ÷ offer = ({close.toFixed(2)} − {offer}) ÷ {offer} = <b>{pop}%</b>. Money left on the table = (€{close.toFixed(2)} − €{offer}) × {sh}m = <b>€{money(left, 1)}m</b>: the old shareholders sold shares for €{offer} that the market valued at €{close.toFixed(2)} the same day. That is a cost to them and a gift to the IPO investors who got an allocation. Compare it with the explicit 7% underwriter spread of €{money(spread, 1)}m.</>}
    >
      <svg viewBox="0 0 560 220" className="w-full h-auto">
        <line x1={40} y1={190} x2={300} y2={190} stroke="#a1a1aa" />
        <rect x={70} y={190 - h(offer)} width={70} height={h(offer)} fill="#a1a1aa" style={{ transition: "all .2s" }} />
        <text x={105} y={184 - h(offer)} fontSize={12} textAnchor="middle" fontWeight={600} fill="#18181b">€{offer}</text>
        <text x={105} y={206} fontSize={11} textAnchor="middle" fill="#52525b">offer price</text>
        <rect x={180} y={190 - h(close)} width={70} height={h(close)} fill={pop >= 0 ? "#0369a1" : "#e11d48"} style={{ transition: "all .2s" }} />
        <text x={215} y={184 - h(close)} fontSize={12} textAnchor="middle" fontWeight={600} fill="#18181b">€{close.toFixed(2)}</text>
        <text x={215} y={206} fontSize={11} textAnchor="middle" fill="#52525b">first-day close</text>
        {pop !== 0 && <>
          <line x1={180} y1={190 - h(offer)} x2={250} y2={190 - h(offer)} stroke="#f59e0b" strokeDasharray="3 3" />
          <text x={258} y={190 - h((offer + close) / 2) + 4} fontSize={11} fill="#b45309" fontWeight={600}>{pop > 0 ? "+" : ""}{pop}%</text>
        </>}
        <g fontSize={12} fill="#3f3f46">
          <text x={330} y={48}>Underpricing</text><text x={540} y={48} textAnchor="end" fontWeight={600} fill={pop >= 0 ? "#0369a1" : "#e11d48"}>{pop > 0 ? "+" : ""}{pop}%</text>
          <text x={330} y={96}>Money left on the table</text><text x={540} y={96} textAnchor="end" fontWeight={600} fill={left >= 0 ? "#e11d48" : "#059669"}>€{money(left, 1)}m</text>
          <text x={330} y={112} fontSize={11} fill="#71717a">(€{close.toFixed(2)} − €{offer}) × {sh}m shares</text>
          <text x={330} y={160}>Underwriter spread (7%)</text><text x={540} y={160} textAnchor="end" fontWeight={600}>€{money(spread, 1)}m</text>
          <text x={330} y={176} fontSize={11} fill="#71717a">7% × €{offer} × {sh}m shares</text>
          <line x1={330} y1={66} x2={540} y2={66} stroke="#e4e4e7" /><line x1={330} y1={130} x2={540} y2={130} stroke="#e4e4e7" />
        </g>
      </svg>
    </Frame>
  );
}

/* ---------------- winners-curse ---------------- */
export function WinnersCurse() {
  const [avg, setAvg] = useState(5);
  const good = avg + 15, bad = avg - 15, p = 20;
  const gProfit = 200 * p * good / 100, bProfit = 1000 * p * bad / 100, totalP = gProfit + bProfit, invested = 1200 * p;
  const ret = totalP / invested;
  const bw = (v: number) => (Math.abs(v) / 4000) * 110;
  const rows = [["Good IPO", gProfit, "#059669"], ["Bad IPO", bProfit, "#e11d48"], ["Both together", totalP, totalP >= 0 ? "#059669" : "#e11d48"]] as const;
  return (
    <Frame
      title="Winner’s curse: the uninformed investor gets all of the bad deals and only a sliver of the good ones"
      controls={<Slider label="Average pop" value={avg} min={0} max={25} step={1} onChange={setAvg} format={(v) => `+${v}%`} />}
      note={<>She asks for 1,000 shares at €{p} in every IPO. Good IPO (+{good}%): oversubscribed, she is rationed to 200 shares → 200 × €{p} × {good}% = a gain of €{gProfit.toLocaleString()}. Bad IPO ({bad}%): nobody else wants it, she gets all 1,000 → 1,000 × €{p} × {bad}% = {bProfit < 0 ? "a loss of" : "a gain of"} €{Math.abs(bProfit).toLocaleString()}. Across both: {totalP < 0 ? "−" : "+"}€{Math.abs(totalP).toLocaleString()} on €{invested.toLocaleString()} invested = <b>{ret < 0 ? "−" : "+"}{pct(Math.abs(ret))}</b>, even though the simple average pop is +{avg}%. She only breaks even once the average pop reaches +10%. Issuers must underprice on average to keep uninformed investors bidding.</>}
    >
      <svg viewBox="0 0 560 230" className="w-full h-auto">
        <text x={20} y={22} fontSize={12} fontWeight={600} fill="#18181b">Shares she actually receives (asked 1,000)</text>
        {[["Good IPO", 200, `+${good}%`, "#059669"], ["Bad IPO", 1000, `${bad}%`, "#e11d48"]].map(([n, got, popL, c], k) => (
          <g key={n}>
            <text x={20} y={56 + k * 50} fontSize={12} fill="#3f3f46">{n}</text>
            <text x={20} y={70 + k * 50} fontSize={11} fill={c as string} fontWeight={600}>{popL}</text>
            <rect x={100} y={42 + k * 50} width={200} height={26} fill="#f4f4f5" stroke="#d4d4d8" />
            <rect x={100} y={42 + k * 50} width={(got as number) / 5} height={26} fill={c as string} />
            <text x={got === 1000 ? 294 : 100 + (got as number) / 5 + 6} y={60 + k * 50} fontSize={11} fill={got === 1000 ? "#fff" : "#18181b"} textAnchor={got === 1000 ? "end" : "start"}>{(got as number).toLocaleString()} shares{got === 200 ? " (rationed)" : ""}</text>
          </g>
        ))}
        <text x={20} y={160} fontSize={12} fontWeight={600} fill="#18181b">Profit or loss in € (shares × €20 × pop)</text>
        {rows.map(([n, v, c], k) => (
          <g key={n}>
            <text x={20} y={183 + k * 16} fontSize={11} fill="#3f3f46">{n}</text>
            <rect x={v >= 0 ? 210 : 210 - bw(v)} y={174 + k * 16} width={bw(v)} height={12} fill={c} style={{ transition: "all .2s" }} />
            <text x={v >= 0 ? 214 + bw(v) : 206 - bw(v)} y={184 + k * 16} fontSize={11} textAnchor={v >= 0 ? "start" : "end"} fill={c} fontWeight={600}>{v >= 0 ? "+" : "−"}€{Math.abs(v).toLocaleString()}</text>
          </g>
        ))}
        <line x1={210} y1={170} x2={210} y2={226} stroke="#52525b" />
        <text x={540} y={60} fontSize={12} textAnchor="end" fill="#3f3f46">Her share-weighted return</text>
        <text x={540} y={92} fontSize={26} textAnchor="end" fontWeight={700} fill={ret >= 0 ? "#059669" : "#e11d48"} style={{ transition: "all .2s" }}>{ret >= 0 ? "+" : "−"}{pct(Math.abs(ret))}</text>
        <text x={540} y={112} fontSize={11} textAnchor="end" fill="#71717a">average pop in the market: +{avg}%</text>
      </svg>
    </Frame>
  );
}

/* ---------------- ipo-puzzles ---------------- */
const WAVE = [45, 65, 50, 30, 100, 80, 15, 12, 20, 35, 40, 38, 50, 8, 10, 25, 30, 32, 45, 70, 40, 25, 35, 40, 35, 50, 100, 25]; // 1995..2022, stylised index
const CAPS = [
  ["POP: IPOs jump on day one", "Average first-day return by period (approximate, after Ritter): about 7% in the 1980s, 15% in the 1990s, an extreme 65% in the 1999 to 2000 bubble, and around 15% since. Underpricing is persistent, not a one-off."],
  ["WAVES: IPO volume comes in cycles", "Hot markets (1999, 2007, 2014, 2021) see floods of IPOs; cold markets (2001 to 02, 2008 to 09) almost none. Volume tracks market valuations more than firms’ need for capital."],
  ["FEE: the 7% solution", "The underwriting spread clusters at 7% for mid-size deals regardless of issuer, and only falls for the very largest deals. Hard to explain with competition alone."],
  ["FADE: long-run underperformance", "A portfolio of IPO stocks held 3 to 5 years has tended to lag the market (and matched firms). Buy at the pop, and you buy at the top."],
];
export function IpoPuzzles() {
  const [q, setQ] = useState(0);
  const pos = [[5, 5], [285, 5], [5, 185], [285, 185]];
  const mkt = [100, 110, 121, 133, 146, 161], ipo = [100, 106, 110, 114, 120, 127];
  const ly = (v: number) => 165 - ((v - 90) / 80) * 95;
  return (
    <Frame
      title="Four IPO puzzles: underpricing, cycles, the 7% fee and long-run underperformance"
      controls={CAPS.map((c, k) => <button key={k} onClick={() => setQ(k)} className={k === q ? SEL : BTN}>{c[0].split(":")[0]}</button>)}
      note={<><b>{CAPS[q][0]}.</b> {CAPS[q][1]} Click a panel to read its caption.</>}
    >
      <svg viewBox="0 0 560 360" className="w-full h-auto">
        {pos.map(([px, py], k) => <rect key={k} x={px} y={py} width={270} height={170} rx={8} fill={k === q ? "#f0f9ff" : "#fafafa"} stroke={k === q ? "#0369a1" : "#e4e4e7"} strokeWidth={k === q ? 2 : 1} onClick={() => setQ(k)} style={{ cursor: "pointer", transition: "all .2s" }} />)}
        <g onClick={() => setQ(0)} style={{ cursor: "pointer" }}>
          <text x={17} y={26} fontSize={12} fontWeight={600} fill="#18181b">1 · POP: average first-day return</text>
          {[["1980s", 7], ["1990s", 15], ["1999–2000", 65], ["2001–20", 15]].map(([l, v], i) => (
            <g key={l}><rect x={32 + i * 62} y={150 - (v as number) * 1.6} width={40} height={(v as number) * 1.6} fill="#0369a1" />
              <text x={52 + i * 62} y={144 - (v as number) * 1.6} fontSize={11} textAnchor="middle" fill="#18181b">{v}%</text>
              <text x={52 + i * 62} y={165} fontSize={10} textAnchor="middle" fill="#52525b">{l}</text></g>
          ))}
        </g>
        <g onClick={() => setQ(1)} style={{ cursor: "pointer" }}>
          <text x={297} y={26} fontSize={12} fontWeight={600} fill="#18181b">2 · WAVES: IPO volume per year (stylised)</text>
          <polyline points={WAVE.map((v, i) => `${300 + i * 8.9},${140 - v * 0.98}`).join(" ")} fill="none" stroke="#7c3aed" strokeWidth={2} />
          {[["1999", 4], ["2007", 12], ["2014", 19], ["2021", 26]].map(([l, i]) => <text key={l} x={300 + (i as number) * 8.9} y={154} fontSize={10} textAnchor="middle" fill="#7c3aed" fontWeight={600}>{l}</text>)}
          {[["2001–02", 6.5], ["2008–09", 13.5]].map(([l, i]) => <text key={l} x={300 + (i as number) * 8.9} y={168} fontSize={10} textAnchor="middle" fill="#52525b">{l}</text>)}
        </g>
        <g onClick={() => setQ(2)} style={{ cursor: "pointer" }}>
          <text x={17} y={206} fontSize={12} fontWeight={600} fill="#18181b">3 · FEE: underwriting spread by deal size</text>
          {[["< €20m", 9], ["20–80m", 7], ["80–250m", 7], ["250m–1bn", 6.5], ["> €1bn", 4.5]].map(([l, v], i) => (
            <g key={l}><rect x={22 + i * 50} y={330 - (v as number) * 11} width={34} height={(v as number) * 11} fill={v === 7 ? "#f59e0b" : "#d4d4d8"} />
              <text x={39 + i * 50} y={324 - (v as number) * 11} fontSize={11} textAnchor="middle" fill="#18181b">{v}%</text>
              <text x={39 + i * 50} y={345} fontSize={9} textAnchor="middle" fill="#52525b">{l}</text></g>
          ))}
        </g>
        <g onClick={() => setQ(3)} style={{ cursor: "pointer" }}>
          <text x={297} y={206} fontSize={12} fontWeight={600} fill="#18181b">4 · FADE: €100 held for 5 years after the IPO</text>
          <polyline points={mkt.map((v, i) => `${310 + i * 44},${ly(v) + 180}`).join(" ")} fill="none" stroke="#a1a1aa" strokeWidth={2} />
          <polyline points={ipo.map((v, i) => `${310 + i * 44},${ly(v) + 180}`).join(" ")} fill="none" stroke="#e11d48" strokeWidth={2} />
          <text x={534} y={ly(161) + 176} fontSize={11} textAnchor="end" fill="#52525b">Market €161</text>
          <text x={534} y={ly(127) + 212} fontSize={11} textAnchor="end" fill="#e11d48">IPO portfolio €127</text>
          {[0, 1, 2, 3, 4, 5].map((i) => <text key={i} x={310 + i * 44} y={345} fontSize={10} textAnchor="middle" fill="#52525b">yr {i}</text>)}
        </g>
      </svg>
    </Frame>
  );
}

/* ---------------- seo-types ---------------- */
export function SeoTypes() {
  const [primary, setPrimary] = useState(true);
  const [rights, setRights] = useState(true);
  const after = (100 * 50 + 25 * 40) / 125; // 48
  const srcY = primary ? 40 : 100;
  return (
    <Frame
      title="Seasoned equity offerings: who sells the shares, and who gets to buy them"
      controls={<>
        <button onClick={() => setPrimary(true)} className={primary ? SEL : BTN}>Primary offering</button>
        <button onClick={() => setPrimary(false)} className={!primary ? SEL : BTN}>Secondary offering</button>
        <span className="text-zinc-300">|</span>
        <button onClick={() => setRights(false)} className={!rights ? SEL : BTN}>Cash offer</button>
        <button onClick={() => setRights(true)} className={rights ? SEL : BTN}>Rights offer</button>
      </>}
      note={<>{primary ? <><b>Primary</b>: the company issues new shares and the cash goes into the company (more shares outstanding).</> : <><b>Secondary</b>: insiders (founders, VCs) sell shares they already own; the company gets nothing and the share count is unchanged.</>} {rights ? <><b>Rights offer</b>: a holder of 100 shares at €50 (€5,000) gets the right to buy 1 new share per 4 held at €40. Value after = (5,000 + 25 × 40) ÷ 125 = <b>€{after}</b>. Exercising: 125 × 48 = €6,000 = 5,000 + the €1,000 paid in, so the holder is not harmed by the discount.</> : <><b>Cash offer</b>: the 25 discounted shares go to any investor. Price still falls to €48, but now the old holder keeps only 100 × 48 = €4,800: €200 of value moved to the new investors.</>}</>}
    >
      <svg viewBox="0 0 560 290" className="w-full h-auto">
        <rect x={20} y={20} width={150} height={40} rx={6} fill={primary ? "#0369a1" : "#f4f4f5"} stroke={primary ? "#0369a1" : "#d4d4d8"} style={{ transition: "all .2s" }} />
        <text x={95} y={45} fontSize={13} textAnchor="middle" fontWeight={600} fill={primary ? "#fff" : "#a1a1aa"}>Company</text>
        <rect x={20} y={80} width={150} height={40} rx={6} fill={!primary ? "#7c3aed" : "#f4f4f5"} stroke={!primary ? "#7c3aed" : "#d4d4d8"} style={{ transition: "all .2s" }} />
        <text x={95} y={105} fontSize={13} textAnchor="middle" fontWeight={600} fill={!primary ? "#fff" : "#a1a1aa"}>Insiders (founders, VCs)</text>
        <rect x={390} y={50} width={150} height={40} rx={6} fill="#f59e0b" />
        <text x={465} y={75} fontSize={13} textAnchor="middle" fontWeight={600} fill="#fff">{rights ? "Existing shareholders" : "Any investor"}</text>
        <line x1={175} y1={srcY - 8} x2={380} y2={56} stroke="#52525b" strokeWidth={2} markerEnd="url(#arr)" style={{ transition: "all .2s" }} />
        <line x1={380} y1={84} x2={175} y2={srcY + 8} stroke="#059669" strokeWidth={2} markerEnd="url(#arr)" style={{ transition: "all .2s" }} />
        <text x={278} y={(srcY - 8 + 56) / 2 - 6} fontSize={11} textAnchor="middle" fill="#3f3f46">{primary ? "new shares" : "existing shares"}</text>
        <text x={250} y={(srcY + 8 + 84) / 2 + 30} fontSize={11} textAnchor="middle" fill="#059669">cash {primary ? "to the company" : "to the insiders"}</text>
        <defs><marker id="arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#52525b" /></marker></defs>
        <line x1={20} y1={140} x2={540} y2={140} stroke="#e4e4e7" />
        <text x={20} y={162} fontSize={12} fontWeight={600} fill="#18181b">{rights ? "Rights offer: 1 new share per 4 held, at €40 (market €50)" : "Cash offer: 25 new shares sold to outsiders at €40 (market €50)"}</text>
        {[["Before", 100, 50, "#a1a1aa"], ["After", rights ? 125 : 100, after, rights ? "#059669" : "#e11d48"]].map(([l, n, p, c], k) => (
          <g key={l as string}>
            <text x={20} y={195 + k * 40} fontSize={12} fill="#3f3f46">{l}</text>
            <rect x={80} y={180 + k * 40} width={(n as number) * (p as number) / 22} height={24} fill={c as string} style={{ transition: "all .2s" }} />
            <text x={86 + (n as number) * (p as number) / 22} y={196 + k * 40} fontSize={11} fill="#18181b">{n} sh × €{p} = €{((n as number) * (p as number)).toLocaleString()}</text>
          </g>
        ))}
        <text x={20} y={272} fontSize={12} fill={rights ? "#059669" : "#e11d48"} fontWeight={600}>{rights ? "Holder’s wealth: 6,000 − 1,000 paid = 5,000. Unchanged." : "Holder’s wealth: 4,800. Lost €200 to the new investors."}</text>
      </svg>
    </Frame>
  );
}
