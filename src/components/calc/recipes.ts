import { num, type KeyId } from "./engine";

export type Step = { keys: KeyId[]; say: string };
export type Recipe = {
  id: string;
  group: string;
  title: string;
  formula?: string;
  story: string;
  steps: Step[];
  answer: string;
  /** what the display must read at the end (checked by the test script) */
  expect: string;
  scientific: string;
  trap?: string;
};

const n = num;
const CLR: Step = { keys: ["2ND", "FV"], say: "Clear old TVM values: 2ND, then FV (CLR TVM). The calculator remembers the last question's numbers." };

export const RECIPES: Recipe[] = [
  {
    id: "setup",
    group: "Start",
    title: "First-time setup",
    story: "A real BA II Plus remembers its settings. Check these once before the exam, and again if someone else has used the calculator.",
    steps: [
      { keys: ["2ND", "IY"], say: "Open P/Y (payments per year): 2ND, then I/Y. It should read P/Y = 1.00." },
      { keys: [...n("1"), "ENTER"], say: "If it reads anything else, type 1 and press ENTER. With P/Y = 1, N and I/Y are per period, exactly as in the formula sheet." },
      { keys: ["2ND", "CPT"], say: "Leave the worksheet: 2ND, then CPT (QUIT)." },
      { keys: ["2ND", "DOT"], say: "Open FORMAT: 2ND, then the decimal point. DEC = 2 means two decimals on screen (the calculator still works with all of them)." },
      { keys: [...n("4"), "ENTER"], say: "Type 4 and ENTER for four decimals: easier for betas, weights and variances. Two is fine for prices." },
      { keys: ["2ND", "CPT"], say: "QUIT. On the real calculator also set AOS once: 2ND FORMAT, ↓ four times to “Chn”, 2ND SET until it reads “AOS”, then 2ND QUIT. Chain mode ignores × before + (3 + 1.4 × 6 gives 26.4, not 11.4). This simulator always uses AOS." },
      CLR,
    ],
    answer: "Ready: P/Y = 1, four decimals, AOS order, TVM memory cleared. The next examples start from a fresh calculator with two decimals.",
    expect: "0.0000",
    scientific: "A scientific calculator needs no setup for this course. Make sure it shows decimals, not fractions (on a Casio: SHIFT SETUP, Decimal or Norm).",
  },

  /* ---------------- Chapter 15 ---------------- */
  {
    id: "bond-price",
    group: "Chapter 15 · Debt",
    title: "Bond price, annual coupons",
    formula: "P = CPN × (1/y) × [1 − 1/(1+y)^N] + FV/(1+y)^N",
    story: "A 5-year bond with face value 1,000 pays a 6% coupon once a year. The yield to maturity is 8%. What is the price?",
    steps: [
      CLR,
      { keys: [...n("5"), "N"], say: "N = number of coupon periods: 5. Type 5, press N." },
      { keys: [...n("8"), "IY"], say: "I/Y = the yield per period, as a percent: 8 (not 0.08)." },
      { keys: [...n("60"), "PMT"], say: "PMT = the coupon: 6% × 1,000 = 60. Positive, because you receive it." },
      { keys: [...n("1000"), "FV"], say: "FV = face value, repaid at maturity: 1,000." },
      { keys: ["CPT", "PV"], say: "Compute the price: CPT, then PV." },
    ],
    answer: "PV = −920.15. The price is 920.15; the minus sign means money you pay. It is below 1,000 because the coupon (6%) is below the yield (8%): a discount bond.",
    expect: "-920.15",
    scientific: "60 × (1 − 1.08 ^ (−5)) ÷ 0.08 + 1000 ÷ 1.08 ^ 5 = 920.15",
    trap: "Typing 0.08 for I/Y gives 1,295.29: the calculator reads it as 0.08%.",
  },
  {
    id: "bond-semiannual",
    group: "Chapter 15 · Debt",
    title: "Bond price, semiannual coupons",
    formula: "Halve the coupon, halve the yield, double N",
    story: "A 10-year bond with face value 1,000 pays a 6% coupon twice a year. The yield to maturity is 5% (an annual rate). What is the price?",
    steps: [
      CLR,
      { keys: [...n("20"), "N"], say: "N = 10 years × 2 = 20 half-year periods." },
      { keys: [...n("2.5"), "IY"], say: "I/Y = yield per half-year: 5 ÷ 2 = 2.5." },
      { keys: [...n("30"), "PMT"], say: "PMT = coupon per half-year: 6% × 1,000 ÷ 2 = 30." },
      { keys: [...n("1000"), "FV"], say: "FV = 1,000." },
      { keys: ["CPT", "PV"], say: "CPT, PV." },
    ],
    answer: "PV = −1,077.95: a premium bond, because the 6% coupon rate is above the 5% yield.",
    expect: "-1,077.95",
    scientific: "30 × (1 − 1.025 ^ (−20)) ÷ 0.025 + 1000 ÷ 1.025 ^ 20 = 1,077.95",
    trap: "Halve, halve, double: changing only one of the three is the classic slip.",
  },
  {
    id: "ytm",
    group: "Chapter 15 · Debt",
    title: "Yield to maturity from a price",
    formula: "Find y so that the bond formula gives the price",
    story: "The same 5-year, 6% annual-coupon bond now sells for 950. What is its yield to maturity?",
    steps: [
      CLR,
      { keys: [...n("5"), "N"], say: "N = 5." },
      { keys: [...n("-950"), "PV"], say: "PV = the price you pay, so negative: type 950, then +|- (not the − key), then PV." },
      { keys: [...n("60"), "PMT"], say: "PMT = 60." },
      { keys: [...n("1000"), "FV"], say: "FV = 1,000." },
      { keys: ["CPT", "IY"], say: "CPT, I/Y." },
    ],
    answer: "I/Y = 7.23: the yield to maturity is 7.23% a year. The price is below face value, so the yield is above the 6% coupon.",
    expect: "7.23",
    scientific: "No direct key. Put trial rates into the price formula until it gives 950: 7% gives 959.00 and 7.5% gives 939.31, so the yield is between them. In a multiple-choice question, test each option.",
    trap: "“Error 5” means the signs are wrong: the price must have the opposite sign to the coupon and the face value.",
  },
  {
    id: "zero-yield",
    group: "Chapter 15 · Debt",
    title: "Yield of a zero-coupon bond",
    formula: "P = FV/(1+r)^n, so r = (FV/P)^(1/n) − 1",
    story: "A 3-year zero-coupon bond with face value 1,000 sells for 863.84. What is its yield?",
    steps: [
      CLR,
      { keys: [...n("3"), "N"], say: "N = 3 years." },
      { keys: [...n("-863.84"), "PV"], say: "PV = −863.84 (type it, +|-, PV)." },
      { keys: [...n("0"), "PMT"], say: "PMT = 0: a zero pays no coupons. Enter the 0 anyway, in case an old coupon is still in memory." },
      { keys: [...n("1000"), "FV"], say: "FV = 1,000." },
      { keys: ["CPT", "IY"], say: "CPT, I/Y." },
    ],
    answer: "I/Y = 5.00: the zero yields 5% a year.",
    expect: "5.00",
    scientific: "(1000 ÷ 863.84) ^ (1 ÷ 3) − 1 = 0.05, so 5%.",
  },
  {
    id: "ytc",
    group: "Chapter 15 · Debt",
    title: "Yield to call (the book's Example 15.1)",
    formula: "Same bond formula: N = years to the call, FV = call price",
    story: "A 5-year bond with an 8% annual coupon trades at 103 (per 100 of face value). It can be called in one year at par, 100. Find the yield to maturity, then the yield to call.",
    steps: [
      CLR,
      { keys: [...n("5"), "N"], say: "Yield to maturity first: N = 5." },
      { keys: [...n("-103"), "PV"], say: "PV = −103." },
      { keys: [...n("8"), "PMT"], say: "PMT = 8 (8% of 100)." },
      { keys: [...n("100"), "FV"], say: "FV = 100." },
      { keys: ["CPT", "IY"], say: "CPT, I/Y: the yield to maturity, 7.26%." },
      { keys: [...n("1"), "N"], say: "Yield to call: only N changes, to one year until the call. PV, PMT and FV stay in memory. (If the call price differed from 100, you would also change FV.)" },
      { keys: ["CPT", "IY"], say: "CPT, I/Y: the yield to call." },
    ],
    answer: "YTM = 7.26%, YTC = 4.85%, as in the book. The bond trades above par, so a call is likely and traders quote the lower number, the yield to worst: 4.85%.",
    expect: "4.85",
    scientific: "Yield to call: 108 ÷ 103 − 1 = 0.0485. The yield to maturity needs trial rates in the bond formula.",
  },

  /* ---------------- Chapter 11 ---------------- */
  {
    id: "total-return",
    group: "Chapter 11 · Risk and return",
    title: "Realised (total) return",
    formula: "R = (Div₁ + P₁ − P₀) ÷ P₀",
    story: "You bought a share at 40, received a dividend of 1.20 and sold the share at 43. What was your return, in percent?",
    steps: [
      { keys: ["LP", ...n("1.2"), "ADD", ...n("43"), "SUB", ...n("40"), "RP"], say: "Brackets first: dividend plus price change, 1.20 + 43 − 40 = 4.20." },
      { keys: ["DIV", ...n("40")], say: "Divide by the price you paid, 40." },
      { keys: ["MUL", ...n("100"), "EQ"], say: "Times 100 for a percentage, then =." },
    ],
    answer: "10.50: a 10.5% return, made of a 3% dividend yield and a 7.5% capital gain.",
    expect: "10.50",
    scientific: "Same keys: (1.2 + 43 − 40) ÷ 40 × 100 = 10.5",
    trap: "Without the brackets, 1.2 + 43 − 40 ÷ 40 = 43.2, because the division is done first.",
  },
  {
    id: "geometric",
    group: "Chapter 11 · Risk and return",
    title: "Geometric (compound annual) return",
    formula: "[(1+R₁)(1+R₂)…(1+R_T)]^(1/T) − 1",
    story: "Five yearly returns: +10%, −5%, +20%, +5%, −10%. What is the compound annual return?",
    steps: [
      { keys: [...n("1.1"), "MUL", ...n(".95"), "MUL", ...n("1.2"), "MUL", ...n("1.05"), "MUL", ...n(".9"), "EQ"], say: "Multiply the growth factors 1 + R (−5% becomes 0.95, −10% becomes 0.90). The product is 1.19 on screen (1.18503)." },
      { keys: ["POW", ...n("5"), "RECIP"], say: "Raise it to the power 1/5: yˣ, then 5, then 1/x turns the 5 into 0.2." },
      { keys: ["EQ"], say: "= gives 1.03 (1.034537)." },
      { keys: ["SUB", ...n("1"), "EQ"], say: "Take the 1 back off." },
      { keys: ["MUL", ...n("100"), "EQ"], say: "As a percentage." },
    ],
    answer: "3.45: the geometric average is 3.45% a year, below the arithmetic average of 4%. Arithmetic to forecast, geometric for the past.",
    expect: "3.45",
    scientific: "(1.1 × 0.95 × 1.2 × 1.05 × 0.9) ^ (1 ÷ 5) − 1 = 0.0345. Shortcut on the BA II Plus: N = 5, PV = −1, PMT = 0, FV = 1.18503, CPT I/Y gives 3.45 too.",
    trap: "yˣ raises the number before it to the power typed after it. Typing 5 first reverses the order.",
  },
  {
    id: "volatility",
    group: "Chapter 11 · Risk and return",
    title: "Average, volatility and variance (DATA and STAT)",
    formula: "Var = Σ(R − R̄)² ÷ (T − 1),  SD = √Var",
    story: "Yearly returns: 10%, −5%, 20%, 5%, −10%. Find the average, the volatility and the variance without writing out the deviations table.",
    steps: [
      { keys: ["2ND", "7"], say: "Open the DATA worksheet: 2ND, then 7. The screen shows X01." },
      { keys: ["2ND", "CE"], say: "Wipe old data: 2ND, then CE|C (CLR WORK). Always do this first." },
      { keys: [...n("10"), "ENTER"], say: "X01 = 10, then ENTER. Type the returns as percentages." },
      { keys: ["DOWN", "DOWN"], say: "↓ twice: past Y01 (leave the Y values alone) to X02." },
      { keys: [...n("-5"), "ENTER", "DOWN", "DOWN"], say: "X02 = −5: type 5, +|-, ENTER. Then ↓ ↓." },
      { keys: [...n("20"), "ENTER", "DOWN", "DOWN"], say: "X03 = 20, ENTER, ↓ ↓." },
      { keys: [...n("5"), "ENTER", "DOWN", "DOWN"], say: "X04 = 5, ENTER, ↓ ↓." },
      { keys: [...n("-10"), "ENTER"], say: "X05 = −10, ENTER." },
      { keys: ["2ND", "8"], say: "Open STAT: 2ND, then 8. The first screen names the method (LIN or 1-V); either works for a single list." },
      { keys: ["DOWN"], say: "n = 5 observations." },
      { keys: ["DOWN"], say: "x̄ = 4.00: the average return, 4%." },
      { keys: ["DOWN"], say: "Sx = 11.94: the sample standard deviation, dividing by T − 1. This is the volatility the course uses." },
      { keys: ["DOWN"], say: "σx = 10.68 divides by T instead. Not the course formula: do not use it." },
      { keys: ["UP", "SQ"], say: "↑ back to Sx and press x²: the variance." },
    ],
    answer: "Average 4%, volatility 11.94%, variance 142.50 (in %², which is 0.01425 in decimals).",
    expect: "142.50",
    scientific: "Most scientific calculators have a statistics mode: type the five returns, then read x̄ and sx (the n − 1 version), not σx. Or use the four moves: deviations, squares, sum ÷ (T − 1), square root.",
    trap: "Pressing ↓ before ENTER throws the typed number away. And read Sx, not σx.",
  },

  /* ---------------- Chapter 12 ---------------- */
  {
    id: "two-stock",
    group: "Chapter 12 · CAPM",
    title: "Volatility of a two-stock portfolio",
    formula: "SD(R_P) = √[w₁²σ₁² + w₂²σ₂² + 2·w₁·w₂·ρ·σ₁·σ₂]",
    story: "60% in stock A (volatility 30%), 40% in stock B (volatility 15%), correlation 0.3. What is the portfolio's volatility?",
    steps: [
      { keys: ["LP", ...n(".6"), "MUL", ...n(".3"), "RP", "SQ"], say: "a² = (w₁ × σ₁)² = (0.6 × 0.30)² = 0.03 (0.0324). Work in decimals." },
      { keys: ["ADD", "LP", ...n(".4"), "MUL", ...n(".15"), "RP", "SQ"], say: "+ b² = (0.4 × 0.15)² = 0.0036. The screen shows 0.00: too small for two decimals, but the calculator keeps every digit." },
      { keys: ["ADD", ...n("2"), "MUL", ...n(".6"), "MUL", ...n(".3"), "MUL", ...n(".4"), "MUL", ...n(".15"), "MUL", ...n(".3")], say: "+ the cross term 2 × w₁σ₁ × w₂σ₂ × ρ." },
      { keys: ["EQ"], say: "= the variance: 0.04 on screen (0.04248)." },
      { keys: ["SQRT"], say: "√x: the volatility, 0.21 (0.2061)." },
      { keys: ["MUL", ...n("100"), "EQ"], say: "As a percentage." },
    ],
    answer: "20.61%: lower than the 24% weighted average of the two volatilities, because the correlation is below 1.",
    expect: "20.61",
    scientific: "Same keys: (0.6 × 0.3)² + (0.4 × 0.15)² + 2 × 0.6 × 0.3 × 0.4 × 0.15 × 0.3, then √.",
    trap: "Forgetting the 2 in the cross term, or squaring whole percentages (30² = 900) and mixing units.",
  },
  {
    id: "beta-capm",
    group: "Chapter 12 · CAPM",
    title: "Beta, then the CAPM, using memory",
    formula: "β = Cov(R, R_Mkt) ÷ Var(R_Mkt);  E[R] = r_f + β × (E[R_Mkt] − r_f)",
    story: "A stock's covariance with the market is 0.03 and the market's volatility is 15%. The risk-free rate is 2% and the expected market return is 8%. Find beta and the expected return.",
    steps: [
      { keys: [...n(".03"), "DIV", ...n(".15"), "SQ", "EQ"], say: "β = 0.03 ÷ 0.15²: press x² straight after 0.15 so only 0.15 is squared. β = 1.33." },
      { keys: ["STO", "1"], say: "Store beta in memory 1 (STO, then 1) so you never retype a rounded number." },
      { keys: [...n("2"), "ADD", "RCL", "1", "MUL", "LP", ...n("8"), "SUB", ...n("2"), "RP", "EQ"], say: "CAPM: 2 + β × (8 − 2). RCL 1 brings beta back. The brackets take the risk-free rate off first: premium, not return." },
    ],
    answer: "β = 1.33 and the expected return (cost of equity) is 10.00%.",
    expect: "10.00",
    scientific: "Same keys. Most scientific calculators store with STO and a letter (STO A) and recall with that letter.",
    trap: "A real BA II Plus left in chain mode gives 20 here instead of 10. Set AOS once (see First-time setup) or bracket the product.",
  },

  /* ---------------- Chapter 14 ---------------- */
  {
    id: "funding-round",
    group: "Chapter 14 · Equity",
    title: "Post-money valuation and the investor's stake",
    formula: "Post = Pre + New;  stake = New ÷ Post",
    story: "A start-up's pre-money valuation is 6 million and a VC invests 2 million. What is the post-money valuation and the VC's stake?",
    steps: [
      { keys: [...n("6"), "ADD", ...n("2"), "EQ"], say: "Post = Pre + New = 8 (million)." },
      { keys: ["STO", "2"], say: "Store the post-money value in memory 2." },
      { keys: [...n("2"), "DIV", "RCL", "2", "MUL", ...n("100"), "EQ"], say: "Stake = New ÷ Post, as a percentage." },
    ],
    answer: "Post-money 8 million; the VC owns 25.00%.",
    expect: "25.00",
    scientific: "6 + 2 = 8, then 2 ÷ 8 × 100 = 25.",
    trap: "Dividing by the pre-money value (2 ÷ 6 = 33%) is the classic wrong answer.",
  },
  {
    id: "ipo-costs",
    group: "Chapter 14 · Equity",
    title: "IPO underpricing, money left on the table, fee",
    formula: "(P_close − P_offer) ÷ P_offer;  (P_close − P_offer) × shares;  spread × P_offer × shares",
    story: "Offer price 18, first-day close 24.30, 10 million shares sold, 7% spread. Find the underpricing, the money left on the table and the underwriting fee.",
    steps: [
      { keys: ["LP", ...n("24.3"), "SUB", ...n("18"), "RP", "DIV", ...n("18"), "MUL", ...n("100"), "EQ"], say: "Underpricing = (close − offer) ÷ offer, in percent." },
      { keys: ["LP", ...n("24.3"), "SUB", ...n("18"), "RP", "MUL", ...n("10000000"), "EQ"], say: "Money left on the table = 6.30 × 10,000,000 shares." },
      { keys: [...n(".07"), "MUL", ...n("18"), "MUL", ...n("10000000"), "EQ"], say: "Fee = 7% × offer price × shares." },
    ],
    answer: "Underpricing 35%; 63,000,000 left on the table; 12,600,000 in fees. The first-day pop costs the firm five times the fee.",
    expect: "12,600,000.00",
    scientific: "Same keys.",
    trap: "Divide by the offer price, not by the closing price.",
  },
  {
    id: "rights",
    group: "Chapter 14 · Equity",
    title: "Share price after a rights offer",
    formula: "(old value + new money) ÷ (old shares + new shares)",
    story: "1,000,000 shares trade at 50. The firm sells 250,000 new shares at 40 in a rights offer. What is the price per share afterwards?",
    steps: [
      { keys: ["LP", ...n("50"), "MUL", ...n("1000000"), "ADD", ...n("40"), "MUL", ...n("250000"), "RP"], say: "Total value afterwards: old value + new money = 60,000,000." },
      { keys: ["DIV", "LP", ...n("1000000"), "ADD", ...n("250000"), "RP", "EQ"], say: "Divided by all the shares afterwards, 1,250,000." },
    ],
    answer: "48.00 per share. A holder who takes up the rights loses nothing: the discount comes back to them.",
    expect: "48.00",
    scientific: "Same keys.",
  },
];
