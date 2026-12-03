"use client";
import { useState } from "react";
import { Axes, Frame, Slider, money, pct, scale } from "./Frame";

const BTN = "rounded-md border border-zinc-300 px-2 py-1 text-sm hover:border-zinc-500";
const SEL = "rounded-md border px-2 py-1 text-sm bg-zinc-900 text-white border-zinc-900";
const bondPrice = (c: number, y: number, N: number, F = 1000) => (c * F) * (y > 0 ? (1 / y) * (1 - 1 / (1 + y) ** N) : N) + F / (1 + y) ** N;

/* ---------------- debt-map ---------------- */
type Leaf = { n: string; d: string; sec?: boolean };
const GROUPS: { name: string; span: string; leaves: Leaf[] }[] = [
  { name: "Public debt (bonds sold to the public)", span: "col-span-12 sm:col-span-7", leaves: [
    { n: "Notes", d: "Unsecured corporate bonds with an original maturity under ten years (US usage); backed only by the firm’s general credit." },
    { n: "Debentures", d: "Unsecured corporate bonds, usually longer maturity; the holder is a general creditor with no specific collateral." },
    { n: "Mortgage bonds", sec: true, d: "Secured by real property (land, buildings). On default the bondholders can seize and sell the property." },
    { n: "Asset-backed bonds", sec: true, d: "Secured by specific assets other than real estate, such as equipment or receivables." },
    { n: "Bearer", d: "Whoever physically holds the certificate collects the coupons; no ownership record is kept. Rare today." },
    { n: "Registered", d: "The issuer keeps a register of owners and pays interest and principal directly to them. The norm today." },
    { n: "Domestic", d: "Issued by a local firm, in the local market, in the local currency." },
    { n: "Foreign (Yankee/Samurai/Bulldog)", d: "Issued by a foreign firm in a local market, in that market’s currency: Yankee (US, dollars), Samurai (Japan, yen), Bulldog (UK, pounds)." },
    { n: "Eurobond", d: "An international bond not denominated in the currency of the country where it is issued (e.g. a dollar bond issued in London)." },
    { n: "Global", d: "Offered for sale in several countries’ markets at the same time; combines domestic, foreign and Eurobond features." },
  ] },
  { name: "Sovereign debt (Treasuries)", span: "col-span-12 sm:col-span-5", leaves: [
    { n: "T-bills", d: "Zero-coupon government debt with maturity up to one year, sold at a discount to face value." },
    { n: "T-notes", d: "Coupon-paying government debt, original maturity of 2 to 10 years, semiannual coupons." },
    { n: "T-bonds", d: "Coupon-paying government debt with maturity over 10 years (20 or 30 years)." },
    { n: "TIPS", d: "Treasury Inflation-Protected Securities: the principal is adjusted with the CPI, so the fixed coupon rate is paid on a growing principal." },
    { n: "STRIPS", d: "Zero-coupon bonds created by separating each coupon and the principal of a Treasury into its own tradable security." },
  ] },
  { name: "Private debt (not publicly traded)", span: "col-span-12 sm:col-span-5", leaves: [
    { n: "Term loan", d: "A bank loan for a fixed term, repaid on a set schedule. Cheaper and faster than a public issue, no registration." },
    { n: "Syndicated loan", d: "One loan funded by a group of banks (the syndicate), arranged and administered by a lead bank. Used for very large amounts." },
    { n: "Revolving line of credit", d: "A committed credit limit the firm can draw, repay and redraw at will for a set period, paying a fee on the unused part." },
    { n: "Private placement", d: "A bond sold directly to a small group of investors (insurers, pension funds): no public registration, lower cost, but illiquid." },
  ] },
  { name: "Municipal bonds", span: "col-span-6 sm:col-span-3", leaves: [
    { n: "Revenue bonds", d: "Issued by a state or city and repaid only from the revenues of a specific project (toll road, utility, airport)." },
    { n: "General obligation", d: "Backed by the full faith and credit of the issuing state or city, i.e. its power to tax. Interest is often tax-exempt." },
  ] },
  { name: "Asset-backed securities", span: "col-span-6 sm:col-span-4", leaves: [
    { n: "MBS", sec: true, d: "Mortgage-backed security: a pool of mortgages whose interest and principal payments are passed through to the holders." },
    { n: "CDO", sec: true, d: "Collateralized debt obligation: repackages a pool of debt (often other asset-backed securities) into tranches of different seniority." },
  ] },
];
export function DebtMap() {
  const [sel, setSel] = useState<[number, number]>([0, 2]);
  const leaf = GROUPS[sel[0]].leaves[sel[1]];
  return (
    <Frame
      title="The debt menu: a clickable map of every kind of borrowing in the chapter"
      note={<>Amber = <b>secured</b> by specific collateral (the holder can seize it on default); grey = <b>unsecured</b>, a claim on the firm’s general credit. Click any box for its one-line definition.</>}
    >
      <div className="grid grid-cols-12 gap-2">
        {GROUPS.map((g, gi) => (
          <div key={g.name} className={`${g.span} rounded-md border border-zinc-200 bg-zinc-50 p-2`}>
            <div className="mb-1 text-xs font-semibold text-zinc-700">{g.name}</div>
            <div className="flex flex-wrap gap-1">
              {g.leaves.map((l, li) => {
                const on = sel[0] === gi && sel[1] === li;
                return <button key={l.n} onClick={() => setSel([gi, li])} style={{ transition: "all .2s" }} className={`rounded px-2 py-1 text-xs border ${on ? "bg-zinc-900 text-white border-zinc-900" : l.sec ? "bg-amber-100 text-amber-900 border-amber-300 hover:border-amber-500" : "bg-white text-zinc-700 border-zinc-300 hover:border-zinc-500"}`}>{l.n}</button>;
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-md border border-sky-200 bg-sky-50 p-3 text-sm text-zinc-800"><b>{leaf.n}</b> <span className={`ml-1 rounded px-1.5 text-xs ${leaf.sec ? "bg-amber-200 text-amber-900" : "bg-zinc-200 text-zinc-700"}`}>{leaf.sec ? "secured" : "unsecured"}</span> — {leaf.d}</div>
    </Frame>
  );
}

/* ---------------- bond-cashflows ---------------- */
export function BondCashflows() {
  const [c, setC] = useState(5);
  const [y, setY] = useState(6);
  const [N, setN] = useState(8);
  const F = 1000, cpn = (c / 100) * F, yy = y / 100;
  const pvC = yy > 0 ? (cpn / yy) * (1 - 1 / (1 + yy) ** N) : cpn * N, pvF = F / (1 + yy) ** N, price = pvC + pvF;
  const label = price > F + 0.005 ? "premium" : price < F - 0.005 ? "discount" : "par";
  const x = (t: number) => 60 + ((t - 0.5) / N) * 460, bw = Math.min(34, 380 / N), hh = (v: number) => (v / 1100) * 190;
  return (
    <Frame
      title="A bond is just a stream of cash flows; its price is the sum of their present values"
      controls={<>
        <Slider label="Coupon rate" value={c} min={0} max={10} step={0.5} onChange={setC} format={(v) => `${v.toFixed(1)}%`} />
        <Slider label="Yield" value={y} min={1} max={12} step={0.5} onChange={setY} format={(v) => `${v.toFixed(1)}%`} />
        <Slider label="Years" value={N} min={1} max={10} step={1} onChange={setN} format={(v) => `${v} yr`} />
      </>}
      note={<>Light bars are the promised cash flows (coupon = {c.toFixed(1)}% × 1,000 = €{cpn.toFixed(0)} a year, plus the €1,000 face at year {N}); the solid part of each bar is its present value at {y.toFixed(1)}%. The formula sheet’s Bond Value is exactly these two pieces: annuity of coupons + PV of face. Yield {y > c ? "above" : y < c ? "below" : "equal to"} the coupon rate → <b>{label}</b>.</>}
    >
      <svg viewBox="0 0 560 290" className="w-full h-auto">
        <line x1={40} y1={240} x2={530} y2={240} stroke="#a1a1aa" />
        {Array.from({ length: N }, (_, i) => i + 1).map((t) => {
          const cf = cpn + (t === N ? F : 0), pv = cf / (1 + yy) ** t;
          return (
            <g key={t} style={{ transition: "all .2s" }}>
              <rect x={x(t) - bw / 2} y={240 - hh(cf)} width={bw} height={hh(cf)} fill="#e0f2fe" stroke="#7dd3fc" />
              <rect x={x(t) - bw / 2} y={240 - hh(pv)} width={bw} height={hh(pv)} fill="#0369a1" />
              <text x={x(t)} y={234 - hh(cf)} fontSize={11} textAnchor="middle" fill="#18181b">{money(cf, 0)}</text>
              <text x={x(t)} y={256} fontSize={11} textAnchor="middle" fill="#52525b">{t}</text>
              <text x={x(t)} y={272} fontSize={10} textAnchor="middle" fill="#0369a1">{money(pv, 0)}</text>
            </g>
          );
        })}
        <text x={40} y={256} fontSize={11} textAnchor="end" fill="#52525b">year</text>
        <text x={40} y={272} fontSize={10} textAnchor="end" fill="#0369a1">PV</text>
        <text x={40} y={22} fontSize={12} fill="#18181b" fontWeight={600}>Price = Σ PV = <tspan fill="#0369a1">€{money(price)}</tspan> ({label})</text>
      </svg>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs text-zinc-700 sm:grid-cols-4">
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">Coupon</div>{c.toFixed(1)}% × 1,000 = <b>€{cpn.toFixed(0)}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">PV of coupons (annuity)</div>{cpn.toFixed(0)} × (1/{yy.toFixed(3)})(1 − 1/{(1 + yy).toFixed(3)}<sup>{N}</sup>) = <b>€{money(pvC)}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">PV of face</div>1,000 ÷ {(1 + yy).toFixed(3)}<sup>{N}</sup> = <b>€{money(pvF)}</b></div>
        <div className="rounded-md bg-zinc-50 p-2"><div className="text-zinc-500">Price</div>{money(pvC)} + {money(pvF)} = <b>€{money(price)}</b></div>
      </div>
    </Frame>
  );
}

/* ---------------- premium-par-discount ---------------- */
export function PremiumParDiscount() {
  const [y, setY] = useState(6);
  const price = bondPrice(0.05, y / 100, 10);
  const state = y < 5 ? "premium" : y > 5 ? "discount" : "par";
  const col = state === "premium" ? "#059669" : state === "discount" ? "#f59e0b" : "#52525b";
  const ang = Math.max(-20, Math.min(20, -(y - 5) * 4)), rad = (ang * Math.PI) / 180;
  const cx = 280, cy = 170, L = 200;
  const lx = cx - L * Math.cos(rad), ly = cy - L * Math.sin(rad), rx = cx + L * Math.cos(rad), ry = cy + L * Math.sin(rad);
  return (
    <Frame
      title="Premium, par or discount: compare the coupon rate with the yield and you know the answer before computing"
      controls={<Slider label="Yield" value={y} min={1} max={10} step={0.25} onChange={setY} format={(v) => `${v.toFixed(2)}%`} />}
      note={<>10-year bond, 5% coupon, €1,000 face. Yield {y.toFixed(2)}% is {y < 5 ? "below" : y > 5 ? "above" : "equal to"} the 5% coupon, so the price is <b>€{money(price)}</b>: {state === "par" ? "exactly par." : state === "premium" ? "above par, a premium (the coupon is generous for today’s rates, so investors pay up)." : "below par, a discount (the coupon is stingy for today’s rates, so the price must fall to deliver the yield)."} Memory hook: <b>coupon under yield, discount</b>.</>}
    >
      <svg viewBox="0 0 560 250" className="w-full h-auto">
        <polygon points={`${cx - 22},${cy + 60} ${cx + 22},${cy + 60} ${cx},${cy}`} fill="#d4d4d8" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#52525b" strokeWidth={6} strokeLinecap="round" style={{ transition: "all .2s" }} />
        <g style={{ transition: "all .2s" }}>
          <rect x={lx - 60} y={ly - 70} width={120} height={56} rx={6} fill={col} />
          <text x={lx} y={ly - 48} fontSize={11} textAnchor="middle" fill="#fff">Price</text>
          <text x={lx} y={ly - 26} fontSize={18} textAnchor="middle" fontWeight={700} fill="#fff">€{money(price, 0)}</text>
        </g>
        <g style={{ transition: "all .2s" }}>
          <rect x={rx - 50} y={ry - 70} width={100} height={56} rx={6} fill="#0369a1" />
          <text x={rx} y={ry - 48} fontSize={11} textAnchor="middle" fill="#fff">Yield</text>
          <text x={rx} y={ry - 26} fontSize={18} textAnchor="middle" fontWeight={700} fill="#fff">{y.toFixed(2)}%</text>
        </g>
        <text x={cx} y={cy + 50} fontSize={11} textAnchor="middle" fill="#fff" fontWeight={600}>5%</text>
        <text x={cx} y={cy + 78} fontSize={11} textAnchor="middle" fill="#52525b">pivot = coupon rate 5% (par €1,000)</text>
        <rect x={cx - 60} y={14} width={120} height={26} rx={13} fill={col} style={{ transition: "all .2s" }} />
        <text x={cx} y={32} fontSize={13} textAnchor="middle" fontWeight={700} fill="#fff">{state.toUpperCase()}</text>
        <text x={40} y={240} fontSize={11} fill="#52525b">yield down → price up</text>
        <text x={520} y={240} fontSize={11} textAnchor="end" fill="#52525b">yield up → price down</text>
      </svg>
    </Frame>
  );
}

/* ---------------- callable-bond ---------------- */
export function CallableBond() {
  const [y, setY] = useState(4);
  const call = 1030, k = 40;
  const straight = (yy: number) => bondPrice(0.06, yy, 10);
  const callable = (yy: number) => { const g = straight(yy) - call; return straight(yy) - k * Math.log(1 + Math.exp(g / k)); };
  const W = 560, H = 320, pad = 46;
  const xs = scale([0.02, 0.12], [pad, W - pad]), ys = scale([600, 1400], [H - pad, pad]);
  const line = (f: (v: number) => number) => Array.from({ length: 101 }, (_, i) => { const v = 0.02 + i * 0.001; return `${xs(v)},${ys(f(v))}`; }).join(" ");
  const yy = y / 100, ps = straight(yy), pc = callable(yy), gap = ps - pc;
  return (
    <Frame
      title="Callable bond: when rates fall the issuer calls, so the holder’s upside is capped near the call price"
      controls={<Slider label="Current yield" value={y} min={2} max={12} step={0.25} onChange={setY} format={(v) => `${v.toFixed(2)}%`} />}
      note={<>10-year 6% bond. At a yield of {y.toFixed(2)}% the straight bond is worth <b>€{money(ps)}</b>; the same bond callable at €1,030 after 3 years is worth about <b>€{money(pc)}</b>. The gap, €{money(gap)}, is the value of the call option the holder has given to the issuer. {gap > 20 ? "Rates are low: the company will refinance, so nobody pays much above €1,030." : "Rates are high: calling is unlikely, so the two bonds trade almost alike."} Because of this cap, a callable bond must offer a higher yield than an otherwise identical straight bond. Callable curve is stylised.</>}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        <Axes w={W} h={H} pad={pad} xLabel="Yield to maturity" yLabel="Bond price (€)" />
        {[0.02, 0.04, 0.06, 0.08, 0.1, 0.12].map((t) => <text key={t} x={xs(t)} y={H - pad + 16} fontSize={11} textAnchor="middle" fill="#52525b">{pct(t, 0)}</text>)}
        {[600, 800, 1000, 1200, 1400].map((t) => <text key={t} x={pad - 6} y={ys(t) + 4} fontSize={11} textAnchor="end" fill="#52525b">{t}</text>)}
        <line x1={pad} y1={ys(call)} x2={W - pad} y2={ys(call)} stroke="#e11d48" strokeDasharray="4 3" />
        <text x={W - pad} y={ys(call) - 6} fontSize={11} textAnchor="end" fill="#e11d48">Call price €1,030</text>
        <polyline points={line(straight)} fill="none" stroke="#0369a1" strokeWidth={2.5} />
        <polyline points={line(callable)} fill="none" stroke="#f59e0b" strokeWidth={2.5} />
        <text x={xs(0.025)} y={ys(straight(0.025)) - 10} fontSize={12} fill="#0369a1" fontWeight={600}>Straight bond</text>
        <text x={xs(0.021)} y={ys(callable(0.021)) + 24} fontSize={12} fill="#b45309" fontWeight={600}>Callable (stylised)</text>
        <line x1={xs(yy)} y1={ys(ps)} x2={xs(yy)} y2={ys(pc)} stroke="#7c3aed" strokeWidth={3} style={{ transition: "all .15s" }} />
        <circle cx={xs(yy)} cy={ys(ps)} r={6} fill="#0369a1" style={{ transition: "all .15s" }} />
        <circle cx={xs(yy)} cy={ys(pc)} r={6} fill="#f59e0b" style={{ transition: "all .15s" }} />
        <text x={W - pad} y={pad + 8} fontSize={12} textAnchor="end" fill="#7c3aed" fontWeight={600}>Gap = value of the call option: €{money(gap, 0)}</text>
      </svg>
    </Frame>
  );
}

/* ---------------- sinking-fund ---------------- */
const MODES = [
  { name: "Bullet (no sinking fund)", out: () => 10, rep: (t: number) => (t === 10 ? 10 : 0) },
  { name: "Sinking fund 10% a year", out: (t: number) => 10 - (t - 1), rep: () => 1 },
  { name: "Sinking fund 5% then balloon", out: (t: number) => 10 - 0.5 * (t - 1), rep: (t: number) => (t === 10 ? 5.5 : 0.5) },
];
export function SinkingFund() {
  const [m, setM] = useState(1);
  const md = MODES[m];
  const h = (v: number) => (v / 10) * 170, x0 = (t: number) => 50 + (t - 1) * 49;
  return (
    <Frame
      title="Sinking fund: repay a bond gradually instead of all at once, so maturity is not a cliff"
      controls={MODES.map((x, k) => <button key={x.name} onClick={() => setM(k)} className={k === m ? SEL : BTN}>{x.name}</button>)}
      note={<>€10m 10-year bond. Grey bars = principal still outstanding at the start of each year; amber = principal repaid that year. {m === 0 ? "A bullet bond repays the whole €10m in year 10: if the firm is short of cash that year, it defaults." : m === 1 ? "With a 10% sinking fund the firm pays €1m a year to a trustee, who retires bonds either by buying them in the market (when they trade below par) or by calling a lottery-chosen batch at par. Default risk at maturity is far lower." : "A 5% fund repays €0.5m a year, leaving a €5.5m balloon in year 10: cheaper cash drain early, but still a sizeable final payment."}</>}
    >
      <svg viewBox="0 0 560 280" className="w-full h-auto">
        <line x1={40} y1={230} x2={540} y2={230} stroke="#a1a1aa" />
        {Array.from({ length: 10 }, (_, i) => i + 1).map((t) => (
          <g key={t} style={{ transition: "all .2s" }}>
            <rect x={x0(t)} y={230 - h(md.out(t))} width={20} height={h(md.out(t))} fill="#a1a1aa" style={{ transition: "all .2s" }} />
            <rect x={x0(t) + 22} y={230 - h(md.rep(t))} width={20} height={h(md.rep(t))} fill="#f59e0b" style={{ transition: "all .2s" }} />
            <text x={x0(t) + 10} y={224 - h(md.out(t))} fontSize={10} textAnchor="middle" fill="#52525b">{md.out(t) % 1 === 0 ? md.out(t) : md.out(t).toFixed(1)}</text>
            {md.rep(t) > 0 && <text x={x0(t) + 32} y={224 - h(md.rep(t))} fontSize={10} textAnchor="middle" fill="#b45309" fontWeight={600}>{md.rep(t) % 1 === 0 ? md.rep(t) : md.rep(t).toFixed(1)}</text>}
            <text x={x0(t) + 21} y={246} fontSize={11} textAnchor="middle" fill="#52525b">yr {t}</text>
          </g>
        ))}
        <text x={40} y={24} fontSize={12} fontWeight={600} fill="#18181b">{md.name} · amounts in €m</text>
        <rect x={360} y={14} width={10} height={10} fill="#a1a1aa" /><text x={374} y={23} fontSize={11} fill="#52525b">outstanding</text>
        <rect x={450} y={14} width={10} height={10} fill="#f59e0b" /><text x={464} y={23} fontSize={11} fill="#52525b">repaid this year</text>
        <text x={290} y={272} fontSize={11} textAnchor="middle" fill="#71717a">{m === 0 ? "Final payment: €10m at once" : m === 1 ? "Final payment: €1m, like every other year" : "Final payment: €5.5m balloon"}</text>
      </svg>
    </Frame>
  );
}

/* ---------------- bond-markets ---------------- */
const CELLS = [
  { id: 0, name: "Domestic bond", x: 150, y: 70, w: 190, h: 90, col: "#0369a1", ex: "Philips issues a euro bond in Amsterdam. Local issuer, local market, local currency: a domestic bond." },
  { id: 1, name: "Foreign bond", x: 150, y: 170, w: 190, h: 90, col: "#059669", ex: "Toyota issues a dollar bond in New York: a Yankee bond. A US firm issuing a yen bond in Tokyo: Samurai. A sterling bond in London by a non-UK firm: Bulldog. Foreign issuer, local currency." },
  { id: 2, name: "Eurobond", x: 350, y: 70, w: 190, h: 190, col: "#7c3aed", ex: "Philips issues a dollar bond in London (a Eurodollar bond). The currency differs from the country of issue, whoever the issuer is; Eurobonds escape the local regulator and are usually bearer bonds." },
  { id: 3, name: "Global bond", x: 150, y: 270, w: 390, h: 40, col: "#f59e0b", ex: "Shell sells one dollar bond simultaneously in New York, London and Tokyo. Offered in several markets at once, it combines domestic, foreign and Eurobond features." },
];
export function BondMarkets() {
  const [c, setC] = useState(1);
  return (
    <Frame
      title="International bond markets: classify by where the bond is sold and in which currency"
      note={<><b>{CELLS[c].name}.</b> {CELLS[c].ex}</>}
    >
      <svg viewBox="0 0 560 320" className="w-full h-auto">
        <text x={245} y={22} fontSize={12} textAnchor="middle" fill="#3f3f46" fontWeight={600}>Bond’s currency is the market’s own</text>
        <text x={445} y={22} fontSize={12} textAnchor="middle" fill="#3f3f46" fontWeight={600}>Currency ≠ the market’s own</text>
        <text x={245} y={40} fontSize={11} textAnchor="middle" fill="#71717a">(euros in Frankfurt, dollars in New York)</text>
        <text x={445} y={40} fontSize={11} textAnchor="middle" fill="#71717a">(dollars in London, yen in Zurich)</text>
        <text x={10} y={108} fontSize={12} fill="#3f3f46" fontWeight={600}>Issuer is local</text>
        <text x={10} y={124} fontSize={11} fill="#71717a">to that market</text>
        <text x={10} y={208} fontSize={12} fill="#3f3f46" fontWeight={600}>Issuer is foreign</text>
        <text x={10} y={224} fontSize={11} fill="#71717a">to that market</text>
        <text x={10} y={294} fontSize={11} fill="#71717a">Several markets at once</text>
        {CELLS.map((k) => (
          <g key={k.id} onClick={() => setC(k.id)} style={{ cursor: "pointer" }}>
            <rect x={k.x} y={k.y} width={k.w} height={k.h} rx={8} fill={c === k.id ? k.col : "#fafafa"} stroke={k.col} strokeWidth={c === k.id ? 2 : 1.5} style={{ transition: "all .2s" }} />
            <text x={k.x + k.w / 2} y={k.y + k.h / 2 + (k.id === 1 ? -4 : k.id === 2 ? -4 : 5)} fontSize={14} textAnchor="middle" fontWeight={700} fill={c === k.id ? "#fff" : k.col}>{k.name}</text>
            {k.id === 1 && <text x={k.x + k.w / 2} y={k.y + k.h / 2 + 16} fontSize={11} textAnchor="middle" fill={c === k.id ? "#fff" : "#52525b"}>Yankee · Samurai · Bulldog</text>}
            {k.id === 2 && <text x={k.x + k.w / 2} y={k.y + k.h / 2 + 16} fontSize={11} textAnchor="middle" fill={c === k.id ? "#fff" : "#52525b"}>any issuer, e.g. Eurodollar bond</text>}
          </g>
        ))}
      </svg>
    </Frame>
  );
}

/* ---------------- covenant-tradeoff ---------------- */
const COVS = ["Limit on new debt (no more senior borrowing)", "Cap on dividends and buybacks", "Maintain minimum interest coverage", "Keep collateral insured and maintained", "No sale of major assets without consent", "Change-of-control put (repay if the firm is sold)"];
export function CovenantTradeoff() {
  const [n, setN] = useState(2);
  const yld = 8 - 0.3 * n, free = 100 - 14 * n;
  return (
    <Frame
      title="Covenants: the borrower trades freedom for a cheaper loan"
      controls={<Slider label="Covenants" value={n} min={0} max={6} step={1} onChange={setN} format={(v) => `${v}`} />}
      note={<>With {n} restrictive covenant{n === 1 ? "" : "s"} the lender’s risk is lower, so the yield demanded falls to <b>{yld.toFixed(1)}%</b> (stylised: 8% with none, 6.2% with all six), while management’s room to manoeuvre shrinks to {free}%. Breaking any covenant puts the loan in technical <b>default</b> even if every payment was made, which is why firms do not accept them lightly.</>}
    >
      <svg viewBox="0 0 560 250" className="w-full h-auto">
        <text x={60} y={22} fontSize={12} textAnchor="middle" fontWeight={600} fill="#18181b">Yield paid</text>
        <rect x={35} y={40} width={50} height={160} fill="#f4f4f5" stroke="#e4e4e7" />
        <rect x={35} y={40 + 160 - ((yld - 5) / 3.5) * 160} width={50} height={((yld - 5) / 3.5) * 160} fill="#0369a1" style={{ transition: "all .2s" }} />
        <text x={60} y={34 + 160 - ((yld - 5) / 3.5) * 160} fontSize={14} textAnchor="middle" fontWeight={700} fill="#0369a1" style={{ transition: "all .2s" }}>{yld.toFixed(1)}%</text>
        <text x={60} y={216} fontSize={11} textAnchor="middle" fill="#52525b">scale 5% to 8.5%</text>
        <text x={170} y={22} fontSize={12} textAnchor="middle" fontWeight={600} fill="#18181b">Freedom left</text>
        <rect x={145} y={40} width={50} height={160} fill="#f4f4f5" stroke="#e4e4e7" />
        <rect x={145} y={40 + 160 - free * 1.6} width={50} height={free * 1.6} fill="#f59e0b" style={{ transition: "all .2s" }} />
        <text x={170} y={34 + 160 - free * 1.6} fontSize={14} textAnchor="middle" fontWeight={700} fill="#b45309" style={{ transition: "all .2s" }}>{free}%</text>
        <text x={170} y={216} fontSize={11} textAnchor="middle" fill="#52525b">stylised index</text>
        <text x={250} y={22} fontSize={12} fontWeight={600} fill="#18181b">Restrictive covenants in the indenture</text>
        {COVS.map((cv, i) => {
          const on = i < n;
          return (
            <g key={cv} style={{ transition: "all .2s" }}>
              <rect x={250} y={36 + i * 30} width={300} height={24} rx={5} fill={on ? "#ecfdf5" : "#fafafa"} stroke={on ? "#059669" : "#e4e4e7"} style={{ transition: "all .2s" }} />
              <circle cx={264} cy={48 + i * 30} r={5} fill={on ? "#059669" : "#d4d4d8"} style={{ transition: "all .2s" }} />
              <text x={276} y={52 + i * 30} fontSize={11} fill={on ? "#065f46" : "#a1a1aa"}>{cv}</text>
            </g>
          );
        })}
        <text x={250} y={240} fontSize={11} fill="#71717a">Each covenant: about −0.3 pp of yield (stylised).</text>
      </svg>
    </Frame>
  );
}
