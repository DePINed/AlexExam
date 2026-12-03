import { type Maker, type Rng, NAMES, ansEur, ansEurM, ansNum, ansPct, eur, millions, num, pc, pcq, round } from "./core";

const HOOK_POST = "Post = Pre + New. New investor's slice = New money ÷ Post. Price per share = pre-money ÷ existing shares = new money ÷ new shares. Founders are diluted every round.";
const HOOK_POP = "Pop × shares = the gift: money left on the table = (first-day close − offer price) × shares sold. Underpricing is the pop divided by the offer price (what the IPO buyer paid).";
const HOOK_7 = "7, 15, 180: the underwriting spread is about 7% of the offer price, the greenshoe allows 15% more shares, the lockup lasts 180 days. Net proceeds = offer × shares × (1 − spread).";
const HOOK_RIGHTS = "Old ÷ n = New; New × S = Cash; n old shares + one cheque = n + 1 shares at the ex-rights price. A rights offer protects existing shareholders: the discount comes back as the value of the right.";
const HOOK_BOND = "Yield up, price down. Coupon under yield, discount; coupon over yield, premium; equal, par. Price = PV of the coupon annuity + PV of the face value; coupon = coupon rate × face ÷ payments per year.";
const HOOK_SEMI = "Halve, Halve, Double: for a semiannual bond halve the coupon, halve the yield and double the number of periods, all three or none.";
const HOOK_ZERO = "A zero has no annuity: only the lump survives, P = Face / (1 + r)ⁿ. Flip it for the yield: (Face / Price)^(1/n) − 1.";
const HOOK_CONV = "Price = Face ÷ Ratio; Value = Ratio × share price; convert when the share price is above the conversion price. Callable = Company's choice; Convertible = Creditor's choice.";
const HOOK_YTC = "Yield to call: same bond formula, but N runs only to the call date and FV is the call price. Premium bond → YTC is the worst; yield to worst = the lower of YTC and YTM.";

function M(x: number) { return millions(x); }

// =============================================================================
// post-money (ch 14)
// =============================================================================
export const postMoney: Maker = (rng: Rng) => {
  const sub = rng.pick(["post", "price", "newshares", "stake", "founders", "implied-post", "implied-pre"] as const);
  const name = rng.pick(NAMES);

  if (sub === "implied-post" || sub === "implied-pre") {
    const x = rng.step(0.1, 0.4, 0.05);
    const y = rng.step(500_000, 8_000_000, 500_000);
    const post = y / x, pre = post - y;
    const askPost = sub === "implied-post";
    return {
      sub: askPost ? "Implied post-money valuation from a stake" : "Implied pre-money valuation from a stake",
      question: `A venture capital firm offers to invest ${M(y)} in ${name} in exchange for ${pcq(x)} of the company after the investment. What ${askPost ? "post-money" : "pre-money"} valuation does this imply?`,
      kind: "number", ...ansEurM(askPost ? post : pre),
      solution: {
        plan: "A cheque and the stake it buys: the new investor's slice = new money ÷ post-money, so post-money = new money ÷ fraction sold; then pre-money = post-money − new money.",
        steps: [
          `Post-money = ${M(y)} / ${num(x, 2)} = ${M(post)}`,
          `Pre-money = Post − New = ${M(post)} − ${M(y)} = ${M(pre)}`,
        ],
        evaluate: `Check: ${M(y)} / ${M(post)} = ${pc(y / post)} of the company, as offered. The founders keep ${pcq(1 - x)}, worth ${M(pre)} at this round's price.`,
        hook: HOOK_POST,
      },
    };
  }

  const price = rng.pick([0.5, 0.8, 1, 1.25, 1.6, 2, 2.5, 4, 5, 8, 10]);
  const shares = rng.pick([1, 2, 2.5, 4, 5, 8, 10]) * 1_000_000;
  const pre = price * shares;
  const newMoney = rng.step(500_000, Math.min(pre, 15_000_000), 500_000);
  const post = pre + newMoney;
  const newShares = newMoney / price;
  const stake = newMoney / post;
  const founders = pre / post;
  const setup = `${name} is raising a new funding round. The founders own all ${num(shares, 0)} existing shares. A venture capital firm agrees to invest ${M(newMoney)} at a pre-money valuation of ${M(pre)}.`;
  const sPrice = `Price per share = pre-money / existing shares = ${num(pre, 0)} / ${num(shares, 0)} = ${eur(price)}`;
  const sPost = `Post-money = Pre + New = ${M(pre)} + ${M(newMoney)} = ${M(post)}`;
  const sNew = `New shares = new money / price = ${num(newMoney, 0)} / ${num(price)} = ${num(newShares, 0)}`;
  const sStake = `Investor's stake = new money / post-money = ${M(newMoney)} / ${M(post)} = ${num(stake, 4)} = ${pc(stake)}  (or ${num(newShares, 0)} / ${num(shares + newShares, 0)} shares)`;
  const sFound = `Founders' stake = pre / post = ${M(pre)} / ${M(post)} = ${pc(founders)}  (= 1 − ${pc(stake)})`;

  if (sub === "post") return {
    sub: "Post-money valuation",
    question: `${setup} What is the post-money valuation?`,
    kind: "number", ...ansEurM(post),
    solution: { plan: "Pre-money and new money given, post-money asked: Post = Pre + New.", steps: [sPost, `(Then: ${sPrice.toLowerCase()}; investor's stake ${pc(stake)}.)`], evaluate: "Post-money is simply the value of the old company plus the cash that just came in; the shares route gives the same number: (old + new shares) × price.", hook: HOOK_POST },
  };
  if (sub === "price") return {
    sub: "Price per share of the round",
    question: `${setup} What price per share does the investor pay?`,
    kind: "number", ...ansEur(price),
    solution: { plan: "Pre-money valuation and the number of existing shares: the round's price = pre-money ÷ existing shares (the company before the cheque, at today's price).", steps: [sPrice, `Check via the new shares: ${num(newMoney, 0)} / ${num(newShares, 0)} new shares = ${eur(price)}.`], evaluate: "Divide the PRE-money by the OLD shares; dividing the post-money by the old shares would overstate the price.", hook: HOOK_POST },
  };
  if (sub === "newshares") return {
    sub: "Number of new shares issued",
    question: `${setup} How many new shares does the company issue to the investor?`,
    kind: "number", ...ansNum(newShares, 0, "shares"),
    solution: { plan: "New money and the round's price: new shares = new money ÷ price per share, where the price = pre-money ÷ existing shares.", steps: [sPrice, sNew, `Check: (${num(shares, 0)} + ${num(newShares, 0)}) × ${eur(price)} = ${M(post)} = post-money.`], evaluate: "What the VC pays, over the price per share, is what the VC gets.", hook: HOOK_POST },
  };
  if (sub === "stake") return {
    sub: "New investor's ownership stake",
    question: `${setup} What fraction of the company does the venture capital firm own after the round?`,
    kind: "number", ...ansPct(stake),
    solution: { plan: "Ownership after a round: the new investor's slice = new money ÷ post-money (or new shares ÷ total shares after the round; the denominator is always AFTER).", steps: [sPost, sStake], evaluate: `Dividing by the pre-money instead would give ${pc(newMoney / pre)}, which is wrong: the denominator must include the new shares.`, hook: HOOK_POST },
  };
  return {
    sub: "Founders' stake after the round",
    question: `${setup} What fraction of the company do the founders own after the round?`,
    kind: "number", ...ansPct(founders),
    solution: { plan: "Founders' ownership after a round: their shares over all shares after the round, which equals pre-money ÷ post-money (= 1 − investor's stake).", steps: [sPost, sStake, sFound], evaluate: `The founders held 100% and are diluted to ${pc(founders)}; the value of their stake, ${num(shares, 0)} × ${eur(price)} = ${M(pre)}, is unchanged by the round.`, hook: HOOK_POST },
  };
};

// =============================================================================
// underpricing (ch 14)
// =============================================================================
export const underpricing: Maker = (rng: Rng) => {
  const sub = rng.pick(["under", "table", "fee", "net", "netprice", "rights-ex", "rights-cash", "rights-value"] as const);
  const name = rng.pick(NAMES);

  if (sub.startsWith("rights")) {
    const N = rng.pick([4, 5, 8, 10, 12, 20]) * 1_000_000;
    const pcum = rng.step(10, 60, 0.5);
    const n = rng.int(2, 5);
    const S = round(pcum * rng.step(0.6, 0.9, 0.05), 2);
    const newShares = N / n;
    const cash = newShares * S;
    const pex = (n * pcum + S) / (n + 1);
    const right = pcum - pex;
    const setup = `${name} has ${num(N, 0)} shares outstanding trading at ${eur(pcum)}. It announces a rights issue: shareholders may buy one new share for every ${n} shares held, at a subscription price of ${eur(S)}.`;
    const sNew = `New shares = Old / n = ${num(N, 0)} / ${n} = ${num(newShares, 0)}`;
    const sCash = `Money raised = New × S = ${num(newShares, 0)} × ${eur(S)} = ${M(cash)}`;
    const sEx = `Ex-rights price = (n × P_cum + S) / (n + 1) = (${n} × ${num(pcum)} + ${num(S)}) / ${n + 1} = ${num(n * pcum + S)} / ${n + 1} = ${eur(pex)}`;
    const sExLong = `Same via totals: (${num(N, 0)} × ${num(pcum)} + ${num(cash, 0)}) / (${num(N, 0)} + ${num(newShares, 0)}) = ${num(N * pcum + cash, 0)} / ${num(N + newShares, 0)} = ${eur(pex)}`;
    if (sub === "rights-cash") return {
      sub: "Rights issue: money raised",
      question: `${setup} How much money does the company raise?`,
      kind: "number", ...ansEurM(cash),
      solution: { plan: "Old shares and terms (one new share per n held) with a subscription price: new shares = old ÷ n, cash = new shares × subscription price.", steps: [sNew, sCash], evaluate: "Never multiply the number of rights by the price; only the NEW shares bring in cash, and at the subscription price, not the market price.", hook: HOOK_RIGHTS },
    };
    if (sub === "rights-ex") return {
      sub: "Rights issue: ex-rights price",
      question: `${setup} What will the share price be after the issue (the ex-rights price), assuming everyone subscribes?`,
      kind: "number", ...ansEur(pex),
      solution: { plan: "Rights issue, asking for the price after: n old shares at the cum price plus one cheque S buy n + 1 shares, so P_ex = (n × P_cum + S) / (n + 1).", steps: [sEx, sExLong], evaluate: `The ex-rights price sits between the subscription price ${eur(S)} and the old price ${eur(pcum)}; the drop of ${eur(right)} is the value of one right, so holders lose nothing.`, hook: HOOK_RIGHTS },
    };
    return {
      sub: "Rights issue: value of one right",
      question: `${setup} What is the value of one right?`,
      kind: "number", ...ansEur(right),
      solution: { plan: "Value of a right = P_cum − P_ex = (P_cum − S) / (n + 1): the discount shared over n + 1 shares.", steps: [sEx, `Value of one right = ${num(pcum)} − ${num(pex)} = ${eur(right)}`, `Same via the discount: (${num(pcum)} − ${num(S)}) / ${n + 1} = ${num(pcum - S)} / ${n + 1} = ${eur(right)}`], evaluate: `Wealth check for a holder of ${n} shares: ${n} × ${num(pcum)} + ${num(S)} = ${num(n * pcum + S)} = ${n + 1} × ${num(pex)}. Nothing is lost.`, hook: HOOK_RIGHTS },
    };
  }

  const offer = rng.step(10, 40, 0.5);
  const pop = rng.chance(0.85) ? rng.step(0.02, 0.6, 0.01) : rng.step(-0.08, -0.01, 0.01);
  const close = round(offer * (1 + pop), 2);
  const Q = rng.step(2_000_000, 20_000_000, 500_000);
  const spread = rng.pick([0.05, 0.06, 0.07, 0.07, 0.07, 0.075]);
  const under = (close - offer) / offer;
  const table = (close - offer) * Q;
  const gross = offer * Q;
  const fee = spread * gross;
  const net = gross - fee;
  const setup = `${name} goes public, selling ${num(Q, 0)} shares at an offer price of ${eur(offer)}. The underwriting spread is ${pcq(spread)}. The shares close at ${eur(close)} on the first day of trading.`;
  const sGross = `Gross proceeds = offer × shares = ${num(offer)} × ${num(Q, 0)} = ${M(gross)}`;
  const sFee = `Underwriter fee (spread) = ${pcq(spread)} × ${M(gross)} = ${M(fee)}`;
  const sNet = `Net proceeds = gross × (1 − spread) = ${M(gross)} × ${num(1 - spread, 3)} = ${M(net)}`;

  if (sub === "under") return {
    sub: "Underpricing (first-day return)",
    question: `${setup} What was the underpricing (the first-day return)?`,
    kind: "number", ...ansPct(under),
    solution: { plan: "Offer price and first-day close, asking for underpricing: (P_close − P_offer) / P_offer, the pop as a return to the IPO buyer.", steps: [`Pop = ${num(close)} − ${num(offer)} = ${eur(close - offer)}`, `Underpricing = ${num(close - offer)} / ${num(offer)} = ${pc(under)}`], evaluate: under < 0 ? "A negative first-day return: the issue was overpriced, which happens in a minority of IPOs." : "Divide by the OFFER price (what the buyer paid), not by the closing price; the shares and the spread are distractors here.", hook: HOOK_POP },
  };
  if (sub === "table") return {
    sub: "Money left on the table",
    question: `${setup} How much money was left on the table?`,
    kind: "number", ...ansEurM(table),
    solution: { plan: "Offer price, closing price and shares sold, asking for money left on the table: (P_close − P_offer) × shares sold.", steps: [`Pop per share = ${num(close)} − ${num(offer)} = ${eur(close - offer)}`, `Money left on the table = ${num(close - offer)} × ${num(Q, 0)} = ${M(table)}`], evaluate: `Compared with the underwriter's fee of ${M(fee)}, the hidden cost of underpricing is ${table > fee ? "the larger" : "the smaller"} one here.`, hook: HOOK_POP },
  };
  if (sub === "fee") return {
    sub: "Underwriter fee",
    question: `${setup} How much does the underwriter earn in fees (the spread, in euros)?`,
    kind: "number", ...ansEurM(fee),
    solution: { plan: "Spread as a percentage and the gross proceeds: fee = spread × offer price × shares.", steps: [sGross, sFee], evaluate: "The spread is taken on the OFFER price, not on the first-day close; the closing price is a distractor here.", hook: HOOK_7 },
  };
  if (sub === "net") return {
    sub: "Net proceeds to the company",
    question: `${setup} What are the net proceeds to the company?`,
    kind: "number", ...ansEurM(net),
    solution: { plan: "Offer price, shares and spread, asking for net proceeds: offer × shares × (1 − spread).", steps: [sGross, sFee, sNet], evaluate: "The company receives the offer price less the spread on every share; the first-day pop goes to the IPO investors, not to the company.", hook: HOOK_7 },
  };
  return {
    sub: "Net price per share to the company",
    question: `${setup} How much does the company receive per share, net of the spread?`,
    kind: "number", ...ansEur(offer * (1 - spread)),
    solution: { plan: "Offer price and spread, asking per share: net price = offer × (1 − spread).", steps: [`Net price = ${num(offer)} × (1 − ${num(spread, 3)}) = ${num(offer)} × ${num(1 - spread, 3)} = ${eur(offer * (1 - spread))}`, `(Times ${num(Q, 0)} shares: ${M(net)} net proceeds.)`], evaluate: "Net price, not headline: the company never sees the full offer price, let alone the first-day close.", hook: HOOK_7 },
  };
};

// =============================================================================
// bond-price (ch 15)
// =============================================================================
function bondPrice(c: number, y: number, years: number, F: number, m: number) {
  const CPN = (c * F) / m, yp = y / m, N = years * m;
  const disc = (1 + yp) ** N;
  const af = yp === 0 ? N : (1 - 1 / disc) / yp;
  const pvC = CPN * af, pvF = F / disc;
  return { CPN, yp, N, disc, af, pvC, pvF, P: pvC + pvF };
}

function classify(c: number, y: number) {
  return c > y ? "premium" : c < y ? "discount" : "par";
}

function bondSteps(c: number, y: number, years: number, F: number, m: number) {
  const b = bondPrice(c, y, years, F, m);
  const steps: string[] = [];
  if (m === 2) steps.push(`Semiannual: CPN = ${pcq(c)} × ${num(F, 0)} / 2 = ${eur(b.CPN)}; y = ${pcq(y)} / 2 = ${pc(b.yp, 3)} per period; N = ${years} × 2 = ${b.N} periods`);
  else steps.push(`Annual: CPN = ${pcq(c)} × ${num(F, 0)} = ${eur(b.CPN)}; y = ${pcq(y)}; N = ${years}`);
  steps.push(`(1 + y)^N = ${num(1 + b.yp, 5)}^${b.N} = ${num(b.disc, 5)}`);
  steps.push(`Annuity factor = (1 − 1/${num(b.disc, 5)}) / ${num(b.yp, 5)} = (1 − ${num(1 / b.disc, 5)}) / ${num(b.yp, 5)} = ${num(b.af, 4)}`);
  steps.push(`PV of coupons = ${num(b.CPN)} × ${num(b.af, 4)} = ${eur(b.pvC)}`);
  steps.push(`PV of face = ${num(F, 0)} / ${num(b.disc, 5)} = ${eur(b.pvF)}`);
  steps.push(`Price = ${num(b.pvC)} + ${num(b.pvF)} = ${eur(b.P)}`);
  return { b, steps };
}

export const bondPriceMaker: Maker = (rng: Rng) => {
  const sub = rng.pick(["price", "price", "classify", "zero-price", "zero-yield", "coupon"] as const);
  const name = rng.pick(NAMES);
  const F = rng.pick([1000, 1000, 1000, 100]);
  const c = rng.step(0.02, 0.09, 0.005);
  const y = rng.chance(0.2) ? c : rng.step(0.015, 0.1, 0.005);
  const years = rng.pick([2, 3, 5, 7, 10, 15, 20, 30]);
  const m = rng.chance(0.5) ? 2 : 1;
  const freq = m === 2 ? "semiannual" : "annual";
  const kind = classify(c, y);
  const setup = `A bond issued by ${name} has a face value of ${eur(F, 0)}, a coupon rate of ${pcq(c)} with ${freq} coupons, and ${years} years to maturity. Its yield to maturity is ${pcq(y)}${m === 2 ? " (APR with semiannual compounding)" : ""}.`;

  if (sub === "price") {
    const { b, steps } = bondSteps(c, y, years, F, m);
    return {
      sub: `Coupon bond price (${freq})`,
      question: `${setup} What is the price of the bond?`,
      kind: "number", ...ansEur(b.P),
      solution: {
        plan: `Coupon rate, yield, maturity and face value, asking for the price: PV of the coupon annuity + PV of the face value. ${m === 2 ? "Semiannual, so halve the coupon, halve the yield and double the periods first." : "Annual coupons, so the inputs go in as given."}`,
        steps,
        evaluate: kind === "par" ? "Coupon rate equals the yield, so the bond trades at par: the price equals the face value." : kind === "premium" ? `Coupon ${pcq(c)} > yield ${pcq(y)}, so the bond trades at a premium (above ${eur(F, 0)}), as the answer shows.` : `Coupon ${pcq(c)} < yield ${pcq(y)}, so the bond trades at a discount (below ${eur(F, 0)}), as the answer shows.`,
        hook: m === 2 ? HOOK_SEMI + " " + HOOK_BOND : HOOK_BOND,
      },
    };
  }
  if (sub === "classify") {
    const { b, steps } = bondSteps(c, y, years, F, m);
    const options = ["At a premium (above face value)", "At par (equal to face value)", "At a discount (below face value)"];
    const idx = kind === "premium" ? 0 : kind === "par" ? 1 : 2;
    return {
      sub: "Premium, par or discount?",
      question: `${setup} Without computing the price, does the bond trade at a premium, at par, or at a discount?`,
      kind: "choice", unit: "", answer: idx, display: options[idx], options, answerIndex: idx,
      solution: {
        plan: "Compare the coupon rate with the yield: coupon over yield means premium, under means discount, equal means par. No arithmetic needed.",
        steps: [`Coupon rate ${pcq(c)} ${c > y ? ">" : c < y ? "<" : "="} yield ${pcq(y)} → ${kind}.`, `Confirmation by pricing: ${steps[steps.length - 1]}`],
        evaluate: `The computed price ${eur(b.P)} is ${kind === "par" ? "equal to" : kind === "premium" ? "above" : "below"} the face value ${eur(F, 0)}, confirming the classification.`,
        hook: HOOK_BOND,
      },
    };
  }
  if (sub === "zero-price") {
    const n = rng.pick([1, 2, 3, 5, 7, 10, 15, 20]);
    const r = rng.step(0.01, 0.08, 0.0025);
    const P = F / (1 + r) ** n;
    return {
      sub: "Zero-coupon bond price",
      question: `A zero-coupon bond issued by ${name} has a face value of ${eur(F, 0)} and matures in ${n} years. If the yield to maturity is ${pcq(r)} (annual compounding), what is its price?`,
      kind: "number", ...ansEur(P),
      solution: {
        plan: "Zero coupon: no annuity, only the face value discounted, P = Face / (1 + r)ⁿ.",
        steps: [`(1 + r)ⁿ = ${num(1 + r, 4)}^${n} = ${num((1 + r) ** n, 5)}`, `P = ${num(F, 0)} / ${num((1 + r) ** n, 5)} = ${eur(P)}`],
        evaluate: `A zero always trades at a discount (${eur(P)} < ${eur(F, 0)}); the whole return is the climb from price to face.`,
        hook: HOOK_ZERO,
      },
    };
  }
  if (sub === "zero-yield") {
    const n = rng.pick([1, 2, 3, 5, 7, 10]);
    const r0 = rng.step(0.01, 0.08, 0.0025);
    const P = round(F / (1 + r0) ** n, 2);
    const r = (F / P) ** (1 / n) - 1;
    return {
      sub: "Zero-coupon bond yield",
      question: `A zero-coupon bond issued by ${name} with a face value of ${eur(F, 0)} and ${n} years to maturity trades at ${eur(P)}. What is its yield to maturity (annual compounding)?`,
      kind: "number", ...ansPct(r),
      solution: {
        plan: "Zero coupon with price given, yield asked: flip the zero formula, r = (Face / Price)^(1/n) − 1.",
        steps: [`Face / Price = ${num(F, 0)} / ${num(P)} = ${num(F / P, 5)}`, `${n}th root: ${num(F / P, 5)}^(1/${n}) = ${num((F / P) ** (1 / n), 5)}`, `r = ${num((F / P) ** (1 / n), 5)} − 1 = ${pc(r)}`],
        evaluate: `Check: ${num(F, 0)} / ${num(1 + r, 5)}^${n} = ${eur(F / (1 + r) ** n)} ≈ the price.`,
        hook: HOOK_ZERO,
      },
    };
  }
  const CPN = (c * F) / m;
  return {
    sub: "Coupon payment",
    question: `${setup} How much is each coupon payment?`,
    kind: "number", ...ansEur(CPN),
    solution: {
      plan: "Coupon rate, face value and payment frequency: CPN = coupon rate × face value ÷ payments per year. The yield is a distractor.",
      steps: [`CPN = ${pcq(c)} × ${num(F, 0)} / ${m} = ${num(c * F)} / ${m} = ${eur(CPN)}`],
      evaluate: m === 2 ? "The coupon RATE is annual, so a semiannual bond pays half of it twice a year." : "Annual payments, so the coupon is the full rate times the face value once a year.",
      hook: HOOK_BOND,
    },
  };
};

// =============================================================================
// conversion (ch 15)
// =============================================================================
export const conversion: Maker = (rng: Rng) => {
  const sub = rng.pick(["conv-price", "conv-value", "convert", "ytc-N", "ytc-FV", "ytc-price"] as const);
  const name = rng.pick(NAMES);
  const F = 1000;

  if (sub === "conv-price" || sub === "conv-value" || sub === "convert") {
    const ratio = rng.pick([16, 20, 25, 32, 40, 50]);
    const convPrice = F / ratio;
    const S = round(convPrice * rng.step(0.6, 1.5, 0.05), 2);
    const convValue = ratio * S;
    const setup = `A convertible bond issued by ${name} has a face value of ${eur(F, 0)} and can be converted into ${ratio} shares. The share currently trades at ${eur(S)}.`;
    const sPrice = `Conversion price = Face / Ratio = ${num(F, 0)} / ${ratio} = ${eur(convPrice)}`;
    const sValue = `Conversion value = Ratio × share price = ${ratio} × ${num(S)} = ${eur(convValue)}`;
    if (sub === "conv-price") return {
      sub: "Conversion price",
      question: `${setup} What is the conversion price?`,
      kind: "number", ...ansEur(convPrice),
      solution: { plan: "Face value and conversion ratio, asking for the conversion price: Face ÷ Ratio, the share price at which converting breaks even against the face value.", steps: [sPrice, `(The current share price ${eur(S)} is ${S > convPrice ? "above" : "below"} it, so conversion is ${S > convPrice ? "" : "not "}in the money.)`], evaluate: "The share price given is a distractor for this question; the conversion price depends only on the face value and the ratio.", hook: HOOK_CONV },
    };
    if (sub === "conv-value") return {
      sub: "Conversion value",
      question: `${setup} What is the conversion value of the bond?`,
      kind: "number", ...ansEur(convValue),
      solution: { plan: "Conversion ratio and share price, asking for the conversion value: Ratio × share price, what the shares are worth if you convert today.", steps: [sValue, `(Conversion price for reference: ${eur(convPrice)}.)`], evaluate: convValue > F ? `Above the face value ${eur(F, 0)}: the option is in the money.` : `Below the face value ${eur(F, 0)}: the option is out of the money.`, hook: HOOK_CONV },
    };
    const call = rng.pick([1000, 1000, 1020, 1050, 1100]);
    const options = ["Convert into shares", "Take the call price (do not convert)"];
    const idx = convValue > call ? 0 : 1;
    return {
      sub: "Convert or not?",
      question: `${setup} The company has just called the bond at ${eur(call, 0)}. Should you convert into shares or accept the call price?`,
      kind: "choice", unit: "", answer: idx, display: options[idx], options, answerIndex: idx,
      solution: { plan: "Compare the conversion value with what the bond pays if you do not convert (here the call price): convert if Ratio × share price is larger.", steps: [sValue, sPrice, `Conversion value ${eur(convValue)} ${convValue > call ? ">" : "<"} call price ${eur(call, 0)} → ${options[idx]}.`], evaluate: idx === 0 ? `The share price ${eur(S)} is above the conversion price ${eur(convPrice)} (and the shares are worth more than the call price), so the holder converts; the company called precisely to force this.` : `The shares are worth less than the call price, so the holder takes ${eur(call, 0)} in cash.`, hook: HOOK_CONV },
    };
  }

  const c = rng.step(0.03, 0.09, 0.005);
  const years = rng.pick([10, 12, 15, 20]);
  const callYears = rng.pick([2, 3, 4, 5]);
  const callPrice = rng.pick([1000, 1020, 1030, 1050, 1080]);
  const m = rng.chance(0.5) ? 2 : 1;
  const y = rng.step(0.02, 0.08, 0.0025);
  const freq = m === 2 ? "semiannual" : "annual";
  const setup = `A bond issued by ${name} has a face value of ${eur(F, 0)}, a ${pcq(c)} coupon rate with ${freq} coupons and ${years} years to maturity. It is callable in ${callYears} years at ${eur(callPrice, 0)}.`;
  const N = callYears * m;

  if (sub === "ytc-N") return {
    sub: "Yield-to-call setup: N",
    question: `${setup} To compute the price assuming the bond is called at the first call date, how many periods N do you use in the bond formula?`,
    kind: "number", ...ansNum(N, 0, "periods"), absTol: 0.4,
    solution: { plan: "Yield to call uses the bond formula up to the call date: N = years to the call date × payments per year, not years to maturity.", steps: [`N = ${callYears} years × ${m} = ${N} periods`, `(FV would be the call price ${eur(callPrice, 0)}, not the face value; CPN = ${pcq(c)} × ${num(F, 0)} / ${m} = ${eur((c * F) / m)}.)`], evaluate: `Using the ${years} years to maturity would price the bond to maturity (the YTM), not to the call.`, hook: HOOK_YTC },
  };
  if (sub === "ytc-FV") return {
    sub: "Yield-to-call setup: FV",
    question: `${setup} To compute the price assuming the bond is called at the first call date, what final value FV do you put in the bond formula?`,
    kind: "number", ...ansEur(callPrice, 0),
    solution: { plan: "Yield to call: the lump sum at the end is what the company pays when it calls, the call price, not the face value.", steps: [`FV = call price = ${eur(callPrice, 0)}`, `(N would be ${callYears} × ${m} = ${N} periods; CPN = ${eur((c * F) / m)} per period.)`], evaluate: callPrice > F ? `The call price is above par by ${eur(callPrice - F, 0)}: the call premium compensates holders for losing the bond early.` : "This bond is callable at par, so FV happens to equal the face value; it is still the call price that goes in.", hook: HOOK_YTC },
  };
  const CPN = (c * F) / m, yp = y / m;
  const disc = (1 + yp) ** N;
  const af = (1 - 1 / disc) / yp;
  const pvC = CPN * af, pvF = callPrice / disc, P = pvC + pvF;
  return {
    sub: "Price to the call date",
    question: `${setup} Investors expect it to be called at the first call date and require a yield of ${pcq(y)}${m === 2 ? " (APR, semiannual compounding)" : ""}. What is the price of the bond today?`,
    kind: "number", ...ansEur(P),
    solution: {
      plan: "Price to the call date: the usual bond formula, but with N = periods to the call date and FV = the call price. The years to maturity are a distractor.",
      steps: [
        m === 2 ? `Semiannual: CPN = ${pcq(c)} × ${num(F, 0)} / 2 = ${eur(CPN)}; y = ${pcq(y)} / 2 = ${pc(yp, 3)}; N = ${callYears} × 2 = ${N}` : `Annual: CPN = ${pcq(c)} × ${num(F, 0)} = ${eur(CPN)}; y = ${pcq(y)}; N = ${callYears}`,
        `FV = call price = ${eur(callPrice, 0)}`,
        `(1 + y)^N = ${num(1 + yp, 5)}^${N} = ${num(disc, 5)}`,
        `Annuity factor = (1 − 1/${num(disc, 5)}) / ${num(yp, 5)} = ${num(af, 4)}`,
        `PV of coupons = ${num(CPN)} × ${num(af, 4)} = ${eur(pvC)}`,
        `PV of call price = ${num(callPrice, 0)} / ${num(disc, 5)} = ${eur(pvF)}`,
        `Price = ${num(pvC)} + ${num(pvF)} = ${eur(P)}`,
      ],
      evaluate: c > y ? `Coupon ${pcq(c)} > yield ${pcq(y)}: a premium bond, exactly the kind the company is likely to call, so pricing to the call is the realistic case.` : `Coupon ${pcq(c)} < yield ${pcq(y)}: a discount bond; the company would not normally call it, so in practice the yield to maturity is the one to quote.`,
      hook: HOOK_YTC,
    },
  };
};
