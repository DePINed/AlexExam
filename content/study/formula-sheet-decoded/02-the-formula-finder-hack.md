# The formula-finder hack: pick the right formula in ten seconds

The hard part of a calculation question is rarely the arithmetic. It is the first decision: *which* formula. Here is a method that makes that decision mechanical, a clue-word table that covers every calculation type in the four chapters, and an interactive finder to drill it.

## The method: Asked, Given, Match

<div class="key">

**Step 1. Underline what is ASKED and write its symbol.** "What is the volatility of the portfolio?" becomes $\mathrm{SD}(R_P)$. "What return should investors require?" becomes $E[R]$ (CAPM). "How much of the company does the VC own after the round?" becomes "stake = new ÷ post".

**Step 2. Circle every number GIVEN and label each with its symbol.** $0.6$ next to "60% in stock A" becomes $w_A$. "Correlation of 0.3" becomes $\rho$. "Risk-free rate 3%" becomes $r_f$. A number you cannot label is either a distractor or a sign that you are missing a concept.

**Step 3. MATCH.** Find the formula whose left side is the asked symbol and whose right side uses only your circled symbols. On the sheet, scan the right-hand sides for your symbols. If exactly one symbol is missing, the question is a two-step chain: compute the missing symbol first with another formula.

</div>

<div class="memo">

**The missing symbol tells you the chain.** Asked $E[R]$, given $\beta$, $r_f$ and the *market return*: the CAPM wants the market *premium*, so the first step is $E[R_{Mkt}] - r_f$. Asked $\mathrm{SD}(R_P)$, given volatilities and a *covariance*: the sheet formula wants correlation, so either convert ($\rho = \mathrm{Cov}/(\sigma_1\sigma_2)$) or use the covariance form of the cross term, $2w_1w_2\,\mathrm{Cov}$. Asked $\beta$, given a series of returns: first average, then covariance and variance, then divide.

</div>

## The clue-word table

Read the question; find the clue; reach for the formula; write the first line.

| If the question says... | It is asking for | Formula (chapter) | First line on paper |
|---|---|---|---|
| "bought at ... sold at ... paid a dividend of ..." / "return over the year" | realised (total) return | $R = \frac{Div_1}{P_0} + \frac{P_1 - P_0}{P_0}$ (11) | $R = \frac{Div}{P_0} + \frac{P_1-P_0}{P_0}$ |
| "dividend yield" / "capital gain" separately | the two pieces of the return | $\frac{Div_1}{P_0}$ and $\frac{P_1 - P_0}{P_0}$ (11) | split the return |
| "average return" / "expected return based on history" + a list of returns | arithmetic average | $\overline{R} = \frac{1}{T}\sum R_t$ (11) | add, divide by $T$ |
| "compound annual return" / "how much did money grow per year" / "geometric" | geometric average | $[(1+R_1)\cdots(1+R_T)]^{1/T} - 1$ (11) | multiply the $(1+R)$'s |
| "volatility" / "standard deviation" / "risk" of ONE stock + a list of returns | sample volatility | $\mathrm{Var} = \frac{\sum (R_t - \overline{R})^2}{T-1}$, $\mathrm{SD} = \sqrt{\mathrm{Var}}$ (11) | mean first, then a deviations table |
| "95%" / "range" / "interval" / "two standard deviations" | prediction interval | $\overline{R} \pm 2\,\mathrm{SD}$ (11) | mean, SD, then ± |
| "standard error" / "how accurate is the estimate" / "confidence interval of the average" | SE and its interval | $SE = \mathrm{SD}/\sqrt{T}$; $\overline{R} \pm 2\,SE$ (11) | $SE = SD/\sqrt{T}$ |
| "$n$ independent / uncorrelated stocks, equal amounts, each with volatility σ" | diversified volatility | $\mathrm{SD}(R_P) = \sigma/\sqrt{n}$ (11) | $\sigma/\sqrt{n}$ |
| "invested € ... in A and € ... in B" / "weights" | portfolio weights | $w_i = \frac{\text{value}_i}{\text{total}}$ (12) | total, then each ÷ total |
| "expected return of the portfolio" | portfolio expected return | $E[R_P] = \sum w_i E[R_i]$ (12) | weighted average |
| "volatility of the portfolio" + two stocks + a correlation (or covariance) | two-stock volatility | $w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$, then $\sqrt{}$ (12) | $a = w_1\sigma_1$, $b = w_2\sigma_2$ |
| "covariance" given, "correlation" asked (or reverse) | convert | $\mathrm{Corr} = \frac{\mathrm{Cov}}{\sigma_1\sigma_2}$ (12) | one division |
| "market capitalisation" / "weight in the market portfolio" | value weights | cap = shares × price; $w = $ cap ÷ total cap (12) | caps first |
| "beta" + covariance with the market and market variance, or correlation and volatilities | beta from statistics | $\beta = \frac{\mathrm{Cov}}{\mathrm{Var}_{Mkt}} = \frac{\rho\,\sigma_i}{\sigma_{Mkt}}$ (12) | pick the version that matches the givens |
| "when the market rises 10% the stock rises 15%" | beta from moves | $\beta = \Delta R_i/\Delta R_{Mkt}$ (12) | $15/10$ |
| "beta of the portfolio" | portfolio beta | $\beta_P = \sum w_i\beta_i$ (12) | weighted average |
| "expected return" / "cost of equity" / "required return" / "fair return" + beta | CAPM | $E[R] = r_f + \beta\,(E[R_{Mkt}] - r_f)$ (12) | premium first if a market *return* is given |
| "what beta is implied" / "what market risk premium is implied" | CAPM rearranged | $\beta = \frac{E[R] - r_f}{MRP}$; $MRP = \frac{E[R]-r_f}{\beta}$ (12) | subtract $r_f$ from both |
| "weights to reach a target beta" | mixing two betas | $x = \frac{\beta_{target} - \beta_2}{\beta_1 - \beta_2}$ (12) | solve the average |
| "pre-money" / "post-money" / "invests € ... for ... % " / "price per share in the round" | funding-round arithmetic | post = pre + new; stake = new ÷ post; price = pre ÷ existing shares (14) | Post = Pre + New |
| "offer price ... closed the first day at ..." | underpricing / money left on the table | $\frac{P_{close}-P_{offer}}{P_{offer}}$; $(P_{close} - P_{offer}) \times$ shares (14) | difference first |
| "underwriting spread of 7%" / "net proceeds" | proceeds | offer × shares × (1 − spread) (14) | gross, then × 0.93 |
| "rights offer: one new share for every ... held at a price of ..." | price after the rights issue | $\frac{\text{old value} + \text{new money}}{\text{old shares} + \text{new shares}}$ (14) | total value ÷ total shares |
| "coupon rate ... yield ... years ... face" / "price of the bond" / "value of the bond" | bond price | $CPN \times \frac{1}{y}\left[1 - \frac{1}{(1+y)^N}\right] + \frac{FV}{(1+y)^N}$ (15) | $CPN$ first, then annuity + lump |
| "coupon payment" / "pays semi-annually" | coupon per period | $CPN = \frac{\text{rate} \times FV}{\text{payments per year}}$ (15) | rate × face ÷ 2 |
| "zero-coupon" / "no coupons" / "yield of a zero" | zero price or yield | $P = \frac{FV}{(1+r)^n}$; $r = (FV/P)^{1/n} - 1$ (15) | one power |
| "trades above / below par" / "premium or discount" (no price asked) | the rule | coupon < yield → discount; > → premium; = → par (15) | compare the two rates |
| "conversion ratio" / "conversion price" / "convert when" | convertible arithmetic | price = face ÷ ratio; value = ratio × share price (15) | face ÷ ratio |
| "callable at ... in ... years" / "yield to call" | YTC | bond formula with call price as $FV$ and years to call as $N$ (15) | swap $FV$ and $N$ |

<div class="tip">

**Drill the table, not the formulas.** Cover the right three columns, read a clue, say the formula. Five minutes a day from Day 3 onward and the "which formula" step disappears from the exam.

</div>

## Try it: the formula finder

Tick what the question gives you, pick what it asks, and the finder shows the formula, the chapter, the first line to write and the trap to avoid. Use it with the mock questions: before you solve, predict the formula here.

<div data-diagram="formula-finder"></div>

## Chains you will meet

Most questions are one step. These are the multi-step chains that appear in the mocks and the class exercises; recognise the shape and the steps follow.

| Shape of the question | Steps |
|---|---|
| A table of prices and dividends; asked for volatility | returns for each year → average → deviations squared → ÷ (T − 1) → square root |
| Two stocks with values held, volatilities and correlation; asked for portfolio volatility | weights → $a = w_1\sigma_1$, $b = w_2\sigma_2$ → $a^2 + b^2 + 2ab\rho$ → square root |
| Beta given, market return and risk-free rate given; asked for cost of equity | premium = market return − $r_f$ → CAPM |
| Covariance with the market and market volatility; asked for expected return | $\beta = \mathrm{Cov}/\sigma_{Mkt}^2$ → CAPM |
| Pre-money valuation, new money, existing shares; asked for the founders' stake after | post = pre + new → founders = pre ÷ post (or 1 − new ÷ post) |
| Offer price, first-day close, shares sold, spread; asked for the total cost of the IPO | money left on the table = (close − offer) × shares; fee = spread × offer × shares; add |
| Coupon rate, semi-annual, yield, years; asked for price | per-period $CPN$, $y/2$, $2N$ → annuity + lump |
| Convertible: face, ratio, share price; asked whether to convert | conversion price = face ÷ ratio → compare to share price → conversion value = ratio × price |

<div class="recall">

1. A question gives a stock's covariance with the market (0.03) and the market's volatility (15%), the risk-free rate (2%) and the expected market return (8%). What is asked, what chain, what is the answer?
2. "Shares were offered at 20 and closed at 26; 5 million shares were sold with a 7% spread." Name the two costs and compute both.
3. Which formula do you reach for when you read "one new share for every four held, at 40"?

<details class="solution"><summary>Show answers</summary>

1. Asked: $E[R]$. Chain: $\beta = 0.03 / 0.15^2 = 0.03/0.0225 = 1.3333$; premium $= 8\% - 2\% = 6\%$; $E[R] = 2\% + 1.3333 \times 6\% = 10\%$.
2. Money left on the table $= (26 - 20) \times 5\text{m} = 30\text{m}$; spread $= 0.07 \times 20 \times 5\text{m} = 7\text{m}$. Total cost 37m, of which the pop is the larger part.
3. The rights-offer price-after formula: (old value + new money) ÷ (old shares + new shares).

</details>
</div>
