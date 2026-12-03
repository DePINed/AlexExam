import { type Maker, type Rng, NAMES, ansNum, ansPct, eur, num, numq, pc, pcq, round, sgn } from "./core";

const HOOK_TOTAL = "What it PAYS plus what it GAINS: total return = dividend yield + capital gain rate, both over the STARTING price.";
const HOOK_COMPOUND = "Multiply the (1 + R)s, then take the 1 back: returns compound, they are not added.";
const HOOK_AVG = "Arithmetic to forecast, geometric for the past: the arithmetic average estimates the expected return; the geometric average is what money actually earned per year, and it is lower whenever returns vary.";
const HOOK_VAR = "Spread, Square, Share, Square-root: deviations from the mean, square them, share them out by T − 1 (you lose one for the mean), square-root to get volatility. Volatility speaks % like returns do; variance (%²) does not.";
const HOOK_PI = "Two SDs cover 95: the 95% prediction interval is average ± 2 × SD.";
const HOOK_SE = "SD for one year, SE for the average: SE = SD/√T, and the 95% confidence interval for the true expected return is average ± 2 × SE.";
const HOOK_AB = "(a + b)² with a correlation knob: a = w₁σ₁, b = w₂σ₂, Var = a² + b² + 2ab × ρ. ρ = +1 gives (a + b)²; ρ = 0 kills the cross term; ρ = −1 gives (a − b)².";
const HOOK_RET_AVG = "Returns average, risk does not: the portfolio's expected return is the weighted average of expected returns; its volatility is below the weighted average unless ρ = +1.";
const HOOK_BETA = "Beta is how much it Bends with the market: β = ρ × σᵢ/σₘ = Cov(Rᵢ,Rₘ)/Var(Rₘ), the slope of stock return on market return. Market β = 1, T-bills β = 0.";
const HOOK_BETA_P = "Beta averages like returns do: portfolio beta is always the weighted average of betas (no correlation knob).";
const HOOK_CAPM = "Base + Beta × Bonus: E[R] = r_f + β × (E[R_Mkt] − r_f). Premium, not return: subtract r_f before multiplying.";

/** returns stated as whole or half percents in the question */
function pctList(rs: number[]): string {
  return rs.map((r) => pcq(r, 1)).join(", ");
}

// =============================================================================
// total-return (ch 11)
// =============================================================================
export const totalReturn: Maker = (rng: Rng) => {
  const sub = rng.pick(["total", "divyield", "capgain", "twoyear", "arith", "geo"] as const);
  const name = rng.pick(NAMES);

  if (sub === "total" || sub === "divyield" || sub === "capgain") {
    const p0 = rng.step(8, 150, 0.25);
    const g = rng.step(-0.25, 0.4, 0.01);
    const p1 = round(p0 * (1 + g), 2);
    const div = round(p0 * rng.step(0.01, 0.06, 0.005), 2);
    const dy = div / p0, cg = (p1 - p0) / p0, tot = dy + cg;
    const setup = `A year ago you bought one share of ${name} for ${eur(p0)}. During the year the company paid a dividend of ${eur(div)} per share, and today the share trades at ${eur(p1)}.`;
    const base = [
      `Dividend yield = Div₁ / P₀ = ${num(div)} / ${num(p0)} = ${num(dy, 4)} = ${pc(dy)}`,
      `Capital gain rate = (P₁ − P₀) / P₀ = (${num(p1)} − ${num(p0)}) / ${num(p0)} = ${sgn(p1 - p0, 2)} / ${num(p0)} = ${sgn(cg, 4)} = ${pc(cg)}`,
    ];
    if (sub === "total") {
      return {
        sub: "Realised total return",
        question: `${setup} What was your realised total return over the year?`,
        kind: "number", ...ansPct(tot),
        solution: {
          plan: "The question gives a start price, an end price and a dividend and asks for the return, so this is the total-return formula: R = (Div₁ + P₁ − P₀) / P₀ = dividend yield + capital gain rate.",
          steps: [...base, `Total return = ${pc(dy)} + ${sgn(cg * 100, 2)}% = ${pc(tot)}`, `Check in one line: (${num(div)} + ${num(p1)} − ${num(p0)}) / ${num(p0)} = ${sgn(div + p1 - p0, 2)} / ${num(p0)} = ${pc(tot)}`],
          evaluate: cg < 0 ? "The price fell, so the capital gain is negative and the dividend only partly offsets it; the sign of the total return follows whichever piece is larger." : "Both pieces are positive, so the total return is larger than either one; the denominator is always the price you paid, never the end price.",
          hook: HOOK_TOTAL,
        },
      };
    }
    if (sub === "divyield") {
      return {
        sub: "Dividend yield only",
        question: `${setup} What was the dividend yield?`,
        kind: "number", ...ansPct(dy),
        solution: {
          plan: "The question asks only for the dividend yield: the PAYS piece of the total return, dividend over the starting price.",
          steps: [base[0], `(For reference, the capital gain rate would be ${pc(cg)} and the total return ${pc(tot)}.)`],
          evaluate: "The end price is a distractor here; the yield is always measured against the price at the start of the period.",
          hook: HOOK_TOTAL,
        },
      };
    }
    return {
      sub: "Capital gain rate only",
      question: `${setup} What was the capital gain rate (capital gain yield)?`,
      kind: "number", ...ansPct(cg),
      solution: {
        plan: "The question asks only for the capital gain rate: the GAINS piece of the total return, price change over the starting price.",
        steps: [base[1], `(For reference, the dividend yield would be ${pc(dy)} and the total return ${pc(tot)}.)`],
        evaluate: cg < 0 ? "A fall in price gives a negative capital gain (a capital loss); do not add the dividend here, it belongs to the yield." : "The dividend is a distractor here; it belongs to the dividend yield, not to the capital gain.",
        hook: HOOK_TOTAL,
      },
    };
  }

  if (sub === "twoyear") {
    const r1 = rng.step(-0.2, 0.35, 0.01), r2 = rng.step(-0.2, 0.35, 0.01);
    const tot = (1 + r1) * (1 + r2) - 1;
    return {
      sub: "Two-year compound return",
      question: `Shares of ${name} returned ${pcq(r1)} in the first year and ${pcq(r2)} in the second year. What was the total return over the two years?`,
      kind: "number", ...ansPct(tot),
      solution: {
        plan: "Two consecutive yearly returns and a question about the whole period: multi-period returns compound, 1 + R = (1 + R₁)(1 + R₂).",
        steps: [
          `1 + R = (1 ${sgn(r1, 2).startsWith("−") ? "−" : "+"} ${num(Math.abs(r1), 2)}) × (1 ${r2 < 0 ? "−" : "+"} ${num(Math.abs(r2), 2)}) = ${num(1 + r1, 2)} × ${num(1 + r2, 2)} = ${num((1 + r1) * (1 + r2), 4)}`,
          `R = ${num((1 + r1) * (1 + r2), 4)} − 1 = ${sgn(tot, 4)} = ${pc(tot)}`,
          `Simply adding would give ${pcq(r1)} + ${pcq(r2)} = ${pc(r1 + r2)}; the difference ${sgn((tot - r1 - r2) * 100, 2)}% is the cross term ${pcq(r1)} × ${pcq(r2)}.`,
        ],
        evaluate: "€1 grows to " + num(1 + tot, 4) + " euros over the two years. The compound return differs from the simple sum by the product of the two returns, which is why returns are multiplied, not added.",
        hook: HOOK_COMPOUND,
      },
    };
  }

  // arithmetic vs geometric average of 3 to 5 returns
  const T = rng.int(3, 5);
  const rs = Array.from({ length: T }, () => rng.step(-0.2, 0.35, 0.01));
  const mean = rs.reduce((a, b) => a + b, 0) / T;
  const prod = rs.reduce((a, r) => a * (1 + r), 1);
  const geo = prod ** (1 / T) - 1;
  const list = pctList(rs);
  const prodStr = rs.map((r) => num(1 + r, 2)).join(" × ");
  if (sub === "arith") {
    return {
      sub: "Arithmetic average return",
      question: `Over the last ${T} years ${name} earned returns of ${list}. What is the average annual (arithmetic) return?`,
      kind: "number", ...ansPct(mean),
      solution: {
        plan: `A list of ${T} yearly returns and the words "average annual return": the arithmetic average, R̄ = (R₁ + … + R_T) / T. This is the estimate of the expected return.`,
        steps: [
          `Sum = ${rs.map((r) => sgn(r * 100, 0) + "%").join(" + ").replace(/\+ −/g, "− ")} = ${sgn(mean * T * 100, 0)}%`,
          `R̄ = ${sgn(mean * T * 100, 0)}% / ${T} = ${pc(mean)}`,
          `(The geometric average would be [${prodStr}]^(1/${T}) − 1 = ${pc(geo)}, lower than the arithmetic average.)`,
        ],
        evaluate: "The arithmetic average sits inside the range of the yearly returns and is the number to use as a forecast of next year's return.",
        hook: HOOK_AVG,
      },
    };
  }
  return {
    sub: "Geometric average (compound annual) return",
    question: `Over the last ${T} years ${name} earned returns of ${list}. What was the geometric average annual return (the compound annual growth rate)?`,
    kind: "number", ...ansPct(geo),
    solution: {
      plan: `A list of ${T} yearly returns and the words "geometric average": [(1 + R₁)(1 + R₂)…(1 + R_T)]^(1/T) − 1, the constant yearly return that produces the same ending value.`,
      steps: [
        `Product = ${prodStr} = ${num(prod, 4)}  (€1 became €${num(prod, 4)})`,
        `${T}th root: ${num(prod, 4)}^(1/${T}) = ${num(prod ** (1 / T), 4)}`,
        `Geometric average = ${num(prod ** (1 / T), 4)} − 1 = ${pc(geo)}`,
        `(The arithmetic average is ${pc(mean)}; the gap of ${num((mean - geo) * 100, 2)} percentage points is the price of variability.)`,
      ],
      evaluate: "The geometric average is below the arithmetic average whenever the returns vary, and equal to it only when every year is the same.",
      hook: HOOK_AVG,
    },
  };
};

// =============================================================================
// variance-volatility (ch 11)
// =============================================================================
export const varianceVolatility: Maker = (rng: Rng) => {
  const sub = rng.pick(["avg", "var", "sd", "sd", "pi-lo", "pi-hi", "se"] as const);
  const name = rng.pick(NAMES);
  const T = rng.int(4, 6);
  const rs = Array.from({ length: T }, () => rng.step(-0.2, 0.35, 0.01));
  const mean = rs.reduce((a, b) => a + b, 0) / T;
  const devs = rs.map((r) => r - mean);
  const sq = devs.map((d) => d * d);
  const ss = sq.reduce((a, b) => a + b, 0);
  const variance = ss / (T - 1);
  const sd = Math.sqrt(variance);
  const se = sd / Math.sqrt(T);
  const list = pctList(rs);
  const setup = `The yearly returns of ${name} over the last ${T} years were ${list}.`;

  const stepMean = `Average: R̄ = (${rs.map((r) => sgn(r * 100, 0)).join(" + ").replace(/\+ −/g, "− ")})% / ${T} = ${sgn(mean * T * 100, 0)}% / ${T} = ${pc(mean)}`;
  const stepSpread = `Spread (deviations R_t − R̄): ${devs.map((d) => sgn(d * 100, 2) + "%").join(", ")}`;
  const stepSquare = `Square (as decimals): ${sq.map((s) => num(s, 6)).join(" + ")} = ${num(ss, 6)}`;
  const stepShare = `Share by T − 1 = ${T - 1}: Var(R) = ${num(ss, 6)} / ${T - 1} = ${num(variance, 6)}  (that is ${num(variance * 1e4, 2)} %²)`;
  const stepRoot = `Square-root: SD(R) = √${num(variance, 6)} = ${num(sd, 4)} = ${pc(sd)}`;

  if (sub === "avg") {
    return {
      sub: "Average return of a series",
      question: `${setup} What was the average annual return?`,
      kind: "number", ...ansPct(mean),
      solution: {
        plan: "A list of yearly returns and the word average: the arithmetic mean, the sum divided by T.",
        steps: [stepMean, `(Carrying on: Var(R) = ${num(variance, 6)}, SD(R) = ${pc(sd)}.)`],
        evaluate: "The average is the centre of the series and the first thing to compute before any spread measure.",
        hook: HOOK_AVG,
      },
    };
  }
  if (sub === "var") {
    return {
      sub: "Sample variance (divide by T − 1)",
      question: `${setup} What is the variance of the returns? Give it as a decimal (for example 0.0150), or in %² (150).`,
      kind: "number", unit: "decimal", answer: variance, display: `${num(variance, 5)} (= ${num(variance * 1e4, 2)} %²)`, alt: [1e-4], absTol: 0.00002,
      solution: {
        plan: `Historical yearly returns and the word variance: the sample variance Var(R) = Σ(R_t − R̄)² / (T − 1), with T = ${T} observations.`,
        steps: [stepMean, stepSpread, stepSquare, stepShare, `(Volatility would be the square root: ${pc(sd)}.)`],
        evaluate: `Dividing by T = ${T} instead of T − 1 = ${T - 1} would give ${num(ss / T, 6)}, too small; you lose one degree of freedom for estimating the mean.`,
        hook: HOOK_VAR,
      },
    };
  }
  if (sub === "sd") {
    return {
      sub: "Volatility (standard deviation)",
      question: `${setup} What is the volatility (standard deviation) of the returns?`,
      kind: "number", ...ansPct(sd),
      solution: {
        plan: "Historical yearly returns and the word volatility: standard deviation = √(sample variance), with the variance divided by T − 1.",
        steps: [stepMean, stepSpread, stepSquare, stepShare, stepRoot],
        evaluate: "Volatility is in the same units as the returns (%), so it can be compared with the average directly; variance cannot.",
        hook: HOOK_VAR,
      },
    };
  }
  if (sub === "pi-lo" || sub === "pi-hi") {
    const lo = mean - 2 * sd, hi = mean + 2 * sd;
    const ans = sub === "pi-lo" ? lo : hi;
    return {
      sub: `95% prediction interval (${sub === "pi-lo" ? "lower" : "upper"} bound)`,
      question: `${setup} Assuming returns are normally distributed, what is the ${sub === "pi-lo" ? "lower" : "upper"} bound of the 95% prediction interval for next year's return?`,
      kind: "number", ...ansPct(ans),
      solution: {
        plan: "A return series plus the words 95% prediction interval: average ± 2 × SD. First the average, then the volatility, then two SDs either side.",
        steps: [
          stepMean, stepSpread, stepSquare, stepShare, stepRoot,
          `Lower bound = ${pc(mean)} − 2 × ${pc(sd)} = ${pc(mean)} − ${pc(2 * sd)} = ${pc(lo)}`,
          `Upper bound = ${pc(mean)} + 2 × ${pc(sd)} = ${pc(mean)} + ${pc(2 * sd)} = ${pc(hi)}`,
        ],
        evaluate: `About 95% of yearly outcomes should land between ${pc(lo)} and ${pc(hi)}; the interval is wide because a single year carries the full volatility.`,
        hook: HOOK_PI,
      },
    };
  }
  return {
    sub: "Standard error of the average",
    question: `${setup} What is the standard error of the estimate of the expected return?`,
    kind: "number", ...ansPct(se),
    solution: {
      plan: "A return series and the words standard error: SE = SD(R) / √T. Compute the volatility first, then divide by the square root of the number of years.",
      steps: [
        stepMean, stepSpread, stepSquare, stepShare, stepRoot,
        `SE = ${pc(sd)} / √${T} = ${pc(sd)} / ${num(Math.sqrt(T), 4)} = ${pc(se)}`,
        `(So the 95% confidence interval for the true expected return is ${pc(mean)} ± 2 × ${pc(se)} = ${pc(mean - 2 * se)} to ${pc(mean + 2 * se)}.)`,
      ],
      evaluate: "The standard error is smaller than the volatility: it measures how precisely the average is estimated, not how much a single year can swing.",
      hook: HOOK_SE,
    },
  };
};

// =============================================================================
// two-stock-volatility (ch 12)
// =============================================================================
export const twoStockVolatility: Maker = (rng: Rng) => {
  const sub = rng.pick(["vol", "vol", "cov", "rho1", "rho0", "rhoM1", "exp"] as const);
  const [n1, n2] = (() => { const a = rng.pick(NAMES); let b = rng.pick(NAMES); while (b === a) b = rng.pick(NAMES); return [a, b]; })();
  const s1 = rng.step(0.1, 0.5, 0.01), s2 = rng.step(0.1, 0.5, 0.01);
  const useEuro = rng.chance(0.35);
  let w1: number, weightText: string, weightStep: string;
  if (useEuro) {
    const a = rng.step(1000, 9000, 500), b = rng.step(1000, 9000, 500);
    w1 = a / (a + b);
    weightText = `You invest ${eur(a, 0)} in ${n1} and ${eur(b, 0)} in ${n2}.`;
    weightStep = `Weights: total = ${eur(a + b, 0)}; w₁ = ${num(a, 0)} / ${num(a + b, 0)} = ${num(w1, 4)}, w₂ = ${num(b, 0)} / ${num(a + b, 0)} = ${num(1 - w1, 4)} (they sum to 1).`;
  } else {
    w1 = rng.step(0.1, 0.9, 0.05);
    weightText = `You invest ${pcq(w1)} of your money in ${n1} and ${pcq(1 - w1)} in ${n2}.`;
    weightStep = `Weights: w₁ = ${num(w1, 2)}, w₂ = ${num(1 - w1, 2)} (they sum to 1).`;
  }
  const w2 = 1 - w1;
  const vols = `${n1} has a volatility of ${pcq(s1)} and ${n2} a volatility of ${pcq(s2)}`;

  if (sub === "exp") {
    const e1 = rng.step(0.04, 0.18, 0.005), e2 = rng.step(0.04, 0.18, 0.005);
    const rho = rng.step(-0.5, 0.9, 0.1);
    const er = w1 * e1 + w2 * e2;
    return {
      sub: "Portfolio expected return",
      question: `${weightText} ${n1} has an expected return of ${pcq(e1, 1)} and a volatility of ${pcq(s1)}; ${n2} has an expected return of ${pcq(e2, 1)} and a volatility of ${pcq(s2)}. The correlation between the two is ${numq(rho, 1)}. What is the expected return of your portfolio?`,
      kind: "number", ...ansPct(er),
      solution: {
        plan: "Weights and expected returns, asking for the portfolio's expected return: E[R_P] = w₁E[R₁] + w₂E[R₂]. The volatilities and the correlation are distractors for this question.",
        steps: [weightStep, `E[R_P] = ${num(w1, 4)} × ${pcq(e1, 1)} + ${num(w2, 4)} × ${pcq(e2, 1)} = ${pc(w1 * e1)} + ${pc(w2 * e2)} = ${pc(er)}`],
        evaluate: `The answer lies between ${pcq(Math.min(e1, e2), 1)} and ${pcq(Math.max(e1, e2), 1)}, closer to the stock with the larger weight. Correlation never enters the expected return.`,
        hook: HOOK_RET_AVG,
      },
    };
  }

  let rho: number, rhoText: string, covGiven: number | null = null;
  if (sub === "rho1") { rho = 1; rhoText = "The two stocks are perfectly positively correlated (ρ = +1)."; }
  else if (sub === "rho0") { rho = 0; rhoText = "The two stocks are uncorrelated (ρ = 0)."; }
  else if (sub === "rhoM1") { rho = -1; rhoText = "The two stocks are perfectly negatively correlated (ρ = −1)."; }
  else if (sub === "cov") {
    const r = rng.step(-0.4, 0.9, 0.1);
    covGiven = round(r * s1 * s2, 4);
    rho = covGiven / (s1 * s2);
    rhoText = `The covariance between their returns is ${numq(covGiven, 4)}.`;
  } else { rho = rng.step(-0.6, 0.9, 0.1); rhoText = `The correlation between their returns is ${numq(rho, 1)}.`; }

  const a = w1 * s1, b = w2 * s2;
  const cross = 2 * w1 * w2 * rho * s1 * s2;
  const variance = a * a + b * b + cross;
  const sd = Math.sqrt(Math.max(variance, 0));
  const steps = [weightStep];
  if (covGiven !== null) steps.push(`The covariance is given, so use the cross term 2w₁w₂Cov directly (or ρ = Cov / (σ₁σ₂) = ${numq(covGiven, 4)} / (${num(s1, 2)} × ${num(s2, 2)}) = ${num(rho, 4)}).`);
  steps.push(`a = w₁σ₁ = ${num(w1, 4)} × ${num(s1, 2)} = ${num(a, 4)};  b = w₂σ₂ = ${num(w2, 4)} × ${num(s2, 2)} = ${num(b, 4)}`);
  steps.push(`a² = ${num(a * a, 6)};  b² = ${num(b * b, 6)}`);
  if (rho === 0) steps.push("Cross term: 2ab × ρ = 0 because ρ = 0.");
  else if (covGiven !== null) steps.push(`Cross term: 2 × w₁ × w₂ × Cov = 2 × ${num(w1, 4)} × ${num(w2, 4)} × ${numq(covGiven, 4)} = ${sgn(cross, 6)}`);
  else steps.push(`Cross term: 2ab × ρ = 2 × ${num(a, 4)} × ${num(b, 4)} × ${numq(rho, 1)} = ${sgn(cross, 6)}`);
  steps.push(`Var(R_P) = ${num(a * a, 6)} + ${num(b * b, 6)} ${cross < 0 ? "−" : "+"} ${num(Math.abs(cross), 6)} = ${num(variance, 6)}`);
  steps.push(`SD(R_P) = √${num(variance, 6)} = ${num(sd, 4)} = ${pc(sd)}`);
  if (rho === 1) steps.push(`Shortcut for ρ = +1: SD = a + b = ${num(a, 4)} + ${num(b, 4)} = ${pc(a + b)} (the weighted average of the volatilities).`);
  if (rho === -1) steps.push(`Shortcut for ρ = −1: SD = |a − b| = |${num(a, 4)} − ${num(b, 4)}| = ${pc(Math.abs(a - b))}.`);
  const wavg = w1 * s1 + w2 * s2;
  return {
    sub: sub === "cov" ? "Portfolio volatility (covariance given)" : sub === "vol" ? "Portfolio volatility (correlation given)" : `Portfolio volatility, special case ρ = ${rho > 0 ? "+1" : rho === 0 ? "0" : "−1"}`,
    question: `${weightText} ${vols}. ${rhoText} What is the volatility (standard deviation) of your portfolio?`,
    kind: "number", ...ansPct(sd),
    solution: {
      plan: `Two volatilities, weights and a ${covGiven !== null ? "covariance" : "correlation"}, asking for the portfolio's volatility: the two-stock variance Var(R_P) = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρσ₁σ₂, then the square root.`,
      steps,
      evaluate: rho === 1
        ? `With ρ = +1 there is no diversification: the portfolio volatility equals the weighted average of the two volatilities, ${pc(wavg)}.`
        : `The weighted average of the volatilities would be ${pc(wavg)}; the portfolio is less volatile (${pc(sd)}) because ρ < 1. That gap is the diversification discount.`,
      hook: HOOK_AB,
    },
  };
};

// =============================================================================
// beta (ch 12)
// =============================================================================
export const beta: Maker = (rng: Rng) => {
  const sub = rng.pick(["cov-var", "cov-sd", "corr", "move", "two-obs", "portfolio", "multiplier"] as const);
  const name = rng.pick(NAMES);

  if (sub === "cov-var" || sub === "cov-sd") {
    const sm = rng.step(0.12, 0.3, 0.01);
    const varM = round(sm * sm, 4);
    const b = rng.step(0.3, 2.0, 0.1);
    const cov = round(b * varM, 4);
    const ans = cov / varM;
    const useVar = sub === "cov-var";
    return {
      sub: useVar ? "Beta from covariance and market variance" : "Beta from covariance and market volatility",
      question: `The covariance between the return of ${name} and the return of the market portfolio is ${numq(cov, 4)}. ${useVar ? `The variance of the market return is ${numq(varM, 4)}.` : `The volatility of the market return is ${pcq(sm)}.`} What is the beta of ${name}?`,
      kind: "number", ...ansNum(ans, 2, "β"),
      solution: {
        plan: `Covariance with the market and the market's ${useVar ? "variance" : "volatility"}: β = Cov(Rᵢ, R_Mkt) / Var(R_Mkt).${useVar ? "" : " The market volatility must be squared first."}`,
        steps: [
          ...(useVar ? [] : [`Var(R_Mkt) = SD(R_Mkt)² = ${num(sm, 2)}² = ${num(varM, 4)}`]),
          `β = ${numq(cov, 4)} / ${num(varM, 4)} = ${num(ans, 2)}`,
        ],
        evaluate: ans > 1 ? "Beta above 1: the stock amplifies market moves." : ans === 1 ? "Beta of 1: the stock moves one-for-one with the market." : "Beta below 1: the stock damps market moves.",
        hook: HOOK_BETA,
      },
    };
  }

  if (sub === "corr") {
    const si = rng.step(0.15, 0.6, 0.01), sm = rng.step(0.12, 0.3, 0.01), rho = rng.step(-0.3, 0.9, 0.1);
    const ans = rho * si / sm;
    return {
      sub: "Beta from correlation and two volatilities",
      question: `${name} has a volatility of ${pcq(si)} and a correlation of ${numq(rho, 1)} with the market portfolio. The market's volatility is ${pcq(sm)}. What is the beta of ${name}?`,
      kind: "number", ...ansNum(ans, 2, "β"),
      solution: {
        plan: "A stock volatility, a market volatility and a correlation: β = ρ × σᵢ / σ_Mkt (the stock's volatility that is common with the market, per unit of market volatility).",
        steps: [
          `β = ${numq(rho, 1)} × ${num(si, 2)} / ${num(sm, 2)}`,
          `  = ${sgn(rho * si, 4)} / ${num(sm, 2)} = ${num(ans, 2)}`,
        ],
        evaluate: si > sm && ans < 1 ? `The stock is more volatile than the market (${pcq(si)} vs ${pcq(sm)}) yet its beta is below 1: only the correlated part of its volatility is systematic.` : ans < 0 ? "A negative correlation gives a negative beta: the stock tends to move against the market." : "Beta rises with the correlation and with the stock's volatility relative to the market.",
        hook: HOOK_BETA,
      },
    };
  }

  if (sub === "move") {
    const m = rng.pick([-0.1, -0.08, -0.05, 0.04, 0.05, 0.08, 0.1, 0.12]);
    const b = rng.step(0.4, 2.0, 0.1);
    const s = round(m * b, 4);
    const ans = s / m;
    const dir = (x: number) => (x < 0 ? "fell" : "rose");
    return {
      sub: "Beta as a multiplier (one market move)",
      question: `Last month the market ${dir(m)} by ${pcq(Math.abs(m))} and ${name} ${dir(s)} by ${pcq(Math.abs(s))}. If this is typical of how the stock reacts to the market, what is the beta of ${name}?`,
      kind: "number", ...ansNum(ans, 2, "β"),
      solution: {
        plan: "A market move and the stock's move in the same period: beta is the stock's move divided by the market's move, β = ΔRᵢ / ΔR_Mkt.",
        steps: [`β = ${pcq(s)} / ${pcq(m)} = ${sgn(s * 100, 2)} / ${sgn(m * 100, 2)} = ${num(ans, 2)}`],
        evaluate: "Same sign on both moves gives a positive beta; the size tells you whether the stock amplifies (β > 1) or damps (β < 1) the market.",
        hook: HOOK_BETA,
      },
    };
  }

  if (sub === "two-obs") {
    const m1 = rng.step(0.06, 0.2, 0.01), m2 = rng.step(-0.15, 0.0, 0.01);
    const b = rng.step(0.4, 2.0, 0.1);
    const alpha = rng.step(-0.02, 0.02, 0.005);
    const s1 = round(alpha + b * m1, 4), s2 = round(alpha + b * m2, 4);
    const ans = (s1 - s2) / (m1 - m2);
    return {
      sub: "Beta from two observations (slope)",
      question: `In a year when the market returned ${pcq(m1)}, ${name} returned ${pcq(s1)}; in a year when the market returned ${pcq(m2)}, ${name} returned ${pcq(s2)}. What is the beta of ${name}?`,
      kind: "number", ...ansNum(ans, 2, "β"),
      solution: {
        plan: "Two market returns with the matching stock returns: beta is the slope of the stock on the market, the change in the stock's return over the change in the market's return.",
        steps: [
          `Change in stock return: ${pcq(s1)} − (${pcq(s2)}) = ${pc(s1 - s2)}`,
          `Change in market return: ${pcq(m1)} − (${pcq(m2)}) = ${pc(m1 - m2)}`,
          `β = ${pc(s1 - s2)} / ${pc(m1 - m2)} = ${num(ans, 2)}`,
        ],
        evaluate: "Use the differences, not the levels: beta is a slope, so any constant (alpha) in the stock's return cancels out.",
        hook: HOOK_BETA,
      },
    };
  }

  if (sub === "multiplier") {
    const b = rng.step(0.3, 2.0, 0.1);
    const m = rng.pick([-0.1, -0.08, -0.06, -0.05, 0.05, 0.06, 0.08, 0.1]);
    const ans = b * m;
    return {
      sub: "Expected stock move from beta",
      question: `${name} has a beta of ${numq(b, 1)}. If the market ${m < 0 ? "falls" : "rises"} by ${pcq(Math.abs(m))}, by how much would you expect the return of ${name} to change? (Give the change with its sign.)`,
      kind: "number", ...ansPct(ans),
      solution: {
        plan: "A beta and a market move, asking for the stock's move: beta is a multiplier, ΔRᵢ ≈ β × ΔR_Mkt.",
        steps: [`ΔRᵢ = ${numq(b, 1)} × (${pcq(m)}) = ${pc(ans)}`],
        evaluate: b > 1 ? "Beta above 1: the stock moves more than the market, in the same direction." : "Beta below 1: the stock moves less than the market, in the same direction.",
        hook: HOOK_BETA,
      },
    };
  }

  // portfolio beta
  const k = rng.int(2, 3);
  const names: string[] = [];
  while (names.length < k) { const c = rng.pick(NAMES); if (!names.includes(c)) names.push(c); }
  const betas = names.map(() => rng.step(0.2, 2.0, 0.1));
  const useEuro = rng.chance(0.4);
  let ws: number[], text: string, wStep: string;
  if (useEuro) {
    const amts = names.map(() => rng.step(1000, 8000, 500));
    const tot = amts.reduce((x, y) => x + y, 0);
    ws = amts.map((x) => x / tot);
    text = names.map((nm, i) => `${eur(amts[i], 0)} in ${nm} (β = ${numq(betas[i], 1)})`).join(", ");
    wStep = `Weights: total ${eur(tot, 0)}; ` + amts.map((x, i) => `w${i + 1} = ${num(x, 0)} / ${num(tot, 0)} = ${num(ws[i], 4)}`).join("; ");
  } else {
    if (k === 2) { const w = rng.step(0.2, 0.8, 0.05); ws = [w, 1 - w]; }
    else { const w1 = rng.step(0.2, 0.5, 0.05), w2 = rng.step(0.2, 0.4, 0.05); ws = [w1, w2, round(1 - w1 - w2, 4)]; }
    text = names.map((nm, i) => `${pcq(ws[i])} in ${nm} (β = ${numq(betas[i], 1)})`).join(", ");
    wStep = `Weights: ` + ws.map((w, i) => `w${i + 1} = ${num(w, 2)}`).join(", ") + " (sum = 1).";
  }
  const ans = ws.reduce((acc, w, i) => acc + w * betas[i], 0);
  return {
    sub: "Portfolio beta",
    question: `Your portfolio holds ${text}. What is the beta of the portfolio?`,
    kind: "number", ...ansNum(ans, 2, "β"),
    solution: {
      plan: "Weights (or amounts) and betas, asking for the portfolio beta: β_P = Σ wᵢ βᵢ, the weighted average of the betas.",
      steps: [
        wStep,
        `β_P = ${ws.map((w, i) => `${num(w, 4)} × ${numq(betas[i], 1)}`).join(" + ")}`,
        `   = ${ws.map((w, i) => num(w * betas[i], 4)).join(" + ")} = ${num(ans, 2)}`,
      ],
      evaluate: `The portfolio beta lies between the smallest (${numq(Math.min(...betas), 1)}) and largest (${numq(Math.max(...betas), 1)}) beta, pulled toward the holdings with more money.`,
      hook: HOOK_BETA_P,
    },
  };
};

// =============================================================================
// capm (ch 12)
// =============================================================================
export const capm: Maker = (rng: Rng) => {
  const sub = rng.pick(["er-mrp", "er-mkt", "beta", "mrp"] as const);
  const name = rng.pick(NAMES);
  const rf = rng.step(0.01, 0.05, 0.005);
  const mrp = rng.step(0.04, 0.08, 0.005);
  const rm = rf + mrp;
  const negative = rng.chance(0.15);
  const b = negative ? rng.step(-0.5, -0.1, 0.1) : rng.step(0.4, 2.0, 0.1);
  const er = rf + b * mrp;
  const mrpStep = `Market risk premium = E[R_Mkt] − r_f = ${pcq(rm, 1)} − ${pcq(rf, 1)} = ${pcq(mrp, 1)}`;

  if (sub === "er-mrp") {
    return {
      sub: "CAPM: expected return, premium given" + (negative ? " (negative beta)" : ""),
      question: `The risk-free rate is ${pcq(rf, 1)} and the market risk premium is ${pcq(mrp, 1)}. ${name} has a beta of ${numq(b, 1)}. According to the CAPM, what is the expected return of ${name}?`,
      kind: "number", ...ansPct(er),
      solution: {
        plan: "Risk-free rate, beta and the market risk premium, asking for the expected return: the CAPM, E[R] = r_f + β × MRP. The premium is given directly, so nothing to subtract.",
        steps: [
          `E[R] = ${pcq(rf, 1)} + ${numq(b, 1)} × ${pcq(mrp, 1)}`,
          `     = ${pcq(rf, 1)} ${b * mrp < 0 ? "−" : "+"} ${pc(Math.abs(b * mrp))} = ${pc(er)}`,
        ],
        evaluate: negative
          ? "A negative beta gives an expected return below the risk-free rate: the stock is insurance against market falls, and investors pay for that with a lower return."
          : b > 1 ? "Beta above 1, so the expected return is above the market's " + pcq(rm, 1) + "." : "Beta below 1, so the expected return sits between the risk-free rate and the market's " + pcq(rm, 1) + ".",
        hook: HOOK_CAPM,
      },
    };
  }
  if (sub === "er-mkt") {
    return {
      sub: "CAPM: expected return, market return given" + (negative ? " (negative beta)" : ""),
      question: `The risk-free rate is ${pcq(rf, 1)} and the expected return of the market portfolio is ${pcq(rm, 1)}. ${name} has a beta of ${numq(b, 1)}. What expected return does the CAPM give for ${name}?`,
      kind: "number", ...ansPct(er),
      solution: {
        plan: "Risk-free rate, beta and the market's expected RETURN: CAPM, but first turn the market return into the market risk premium by subtracting r_f.",
        steps: [
          mrpStep,
          `E[R] = ${pcq(rf, 1)} + ${numq(b, 1)} × ${pcq(mrp, 1)} = ${pcq(rf, 1)} ${b * mrp < 0 ? "−" : "+"} ${pc(Math.abs(b * mrp))} = ${pc(er)}`,
          `Trap check: multiplying beta by the whole market return would give ${pcq(rf, 1)} + ${numq(b, 1)} × ${pcq(rm, 1)} = ${pc(rf + b * rm)}, which is wrong.`,
        ],
        evaluate: negative
          ? "With a negative beta the expected return is below the risk-free rate; the stock hedges the market."
          : b > 1 ? `Beta above 1: the answer must exceed the market's ${pcq(rm, 1)}, and it does.` : `Beta below 1: the answer must lie between ${pcq(rf, 1)} and ${pcq(rm, 1)}, and it does.`,
        hook: HOOK_CAPM,
      },
    };
  }
  if (sub === "beta") {
    const giveMkt = rng.chance(0.5);
    return {
      sub: "CAPM solved for beta",
      question: `The risk-free rate is ${pcq(rf, 1)} and ${giveMkt ? `the expected return of the market is ${pcq(rm, 1)}` : `the market risk premium is ${pcq(mrp, 1)}`}. ${name} has an expected return of ${pcq(er, 2)}. What beta is consistent with the CAPM?`,
      kind: "number", ...ansNum(b, 2, "β"),
      solution: {
        plan: "An expected return is given and beta is asked: rearrange the CAPM, β = (E[R] − r_f) / (E[R_Mkt] − r_f): the stock's premium over the market's premium.",
        steps: [
          ...(giveMkt ? [mrpStep] : []),
          `Stock's risk premium = E[R] − r_f = ${pcq(er, 2)} − ${pcq(rf, 1)} = ${pc(er - rf)}`,
          `β = ${pc(er - rf)} / ${pcq(mrp, 1)} = ${num(b, 2)}`,
        ],
        evaluate: `Check forwards: ${pcq(rf, 1)} + ${num(b, 2)} × ${pcq(mrp, 1)} = ${pc(er)}. ${b > 1 ? "The stock earns more than the market, so its beta is above 1." : "The stock earns less than the market, so its beta is below 1."}`,
        hook: HOOK_CAPM,
      },
    };
  }
  return {
    sub: "CAPM solved for the market risk premium",
    question: `${name} has a beta of ${numq(b, 1)} and, according to the CAPM, an expected return of ${pcq(er, 2)}. The risk-free rate is ${pcq(rf, 1)}. What market risk premium is being assumed?`,
    kind: "number", ...ansPct(mrp),
    solution: {
      plan: "Expected return, beta and r_f are given and the premium is asked: rearrange the CAPM, MRP = (E[R] − r_f) / β.",
      steps: [
        `Stock's risk premium = ${pcq(er, 2)} − ${pcq(rf, 1)} = ${pc(er - rf)}`,
        `MRP = ${pc(er - rf)} / ${numq(b, 1)} = ${pc(mrp)}`,
        `(So the expected market return is ${pcq(rf, 1)} + ${pc(mrp)} = ${pc(rm)}.)`,
      ],
      evaluate: `Check forwards: ${pcq(rf, 1)} + ${numq(b, 1)} × ${pc(mrp)} = ${pc(er)}. Premium over beta gives the market premium; premium over premium would give beta.`,
      hook: HOOK_CAPM,
    },
  };
};
