# Putting it together: CAPM for portfolios, solving backwards, and reading questions

This lesson collects the ways the exam combines the pieces: portfolios inside the CAPM, solving the CAPM for a missing input, building a portfolio with a target beta, and judging a realised return against the CAPM. These are the slides' Example 12.8 and textbook problems 32, 33, 36 and 37.

## 1. Expected return of a portfolio under the CAPM: two routes, same answer

Because both the CAPM and the portfolio beta are linear, you can go either way:

- **Route A:** CAPM for each stock (Eq. 12.6), then weighted average of the expected returns (Eq. 12.3).
- **Route B:** weighted average of the betas (Eq. 12.7), then CAPM once for the portfolio (Eq. 12.6).

Watch Route B happen below: slide the weight, read off the portfolio beta, and see the CAPM return it implies.

<div data-diagram="portfolio-beta"></div>

Because the portfolio beta is a straight weighted average and the CAPM is a straight line, the portfolio's expected return is also exactly the weighted average of the two stocks' CAPM returns; that is why Route A and Route B can never disagree.

<div class="memo">

**Two roads up the same hill.** Average the returns (Route A) or average the betas (Route B): because both the CAPM and the portfolio beta are straight-line (linear) formulas, the order does not matter and the answers must match to the last decimal. If they differ, one route has an arithmetic slip; this is a free self-check.

</div>

<div class="key">

**Worked example (Example 12.8 from the slides).** Pfizer $\beta = 0.7$, Mastercard $\beta = 1.2$, $r_f = 3\%$, market risk premium 6%. Equally weighted portfolio.

**Route A.**
$E[R_{PFE}] = 3\% + 0.7 \times 6\% = 7.2\%$; $\quad E[R_{MA}] = 3\% + 1.2 \times 6\% = 10.2\%$.
$E[R_P] = 0.5 \times 7.2\% + 0.5 \times 10.2\% = 3.6\% + 5.1\% = 8.7\%$.

**Route B.**
$\beta_P = 0.5 \times 0.7 + 0.5 \times 1.2 = 0.35 + 0.60 = 0.95$.
$E[R_P] = 3\% + 0.95 \times 6\% = 3\% + 5.7\% = 8.7\%$.

Either way you get 8.7%. In the exam, do one route for the answer and the other as a check if you have time. (The older edition pairs Pfizer with Google, $\beta = 0.9$: $7.2\%$ and $8.4\%$ average to $7.8\%$, and $\beta_P = 0.8$ gives $3\% + 0.8 \times 6\% = 7.8\%$.)

</div>

<div class="key">

**Second example (textbook problem 32).** Intel $\beta = 0.95$, Boeing $\beta = 2.2$, $r_f = 4\%$, expected market return 10%; portfolio 60% Intel, 40% Boeing.

Market risk premium $= 10\% - 4\% = 6\%$.
(a) $E[R_{Intel}] = 4\% + 0.95 \times 6\% = 9.7\%$.
(b) $E[R_{Boeing}] = 4\% + 2.2 \times 6\% = 17.2\%$.
(c) $\beta_P = 0.6 \times 0.95 + 0.4 \times 2.2 = 0.57 + 0.88 = 1.45$.
(d) $E[R_P] = 4\% + 1.45 \times 6\% = 12.7\%$, or $0.6 \times 9.7\% + 0.4 \times 17.2\% = 5.82\% + 6.88\% = 12.7\%$.

</div>

*Study tip: redo Example 12.8 by Route B only, then problem 32 by Route A only, without looking; if either answer is off, you can see which route you still get wrong.*

## 2. Solving the CAPM backwards

The CAPM has four quantities: $E[R_i]$, $r_f$, $\beta_i$ and the market risk premium. Given any three, you can find the fourth by rearranging:

$$
\beta_i = \frac{E[R_i] - r_f}{E[R_{Mkt}] - r_f}
\qquad\qquad
E[R_{Mkt}] - r_f = \frac{E[R_i] - r_f}{\beta_i}
$$

In words: a stock's risk premium divided by the market risk premium is its beta; a stock's risk premium divided by its beta is the market risk premium.

<div class="memo">

**Premium over premium is beta; premium over beta is the market premium.** First strip $r_f$ off the stock's return to get the stock's premium. Then: divide by the market premium to get $\beta$, or divide by $\beta$ to get the market premium. You never divide anything by a total return.

</div>

<div class="key">

**Implied beta (textbook problem 33).** A share costs \$100 today. You expect it to pay a \$1 dividend and be worth \$117 in one year, so its expected return is $(117 + 1)/100 - 1 = 18\%$ (capital gain 17% plus dividend yield 1%). With $r_f = 4.5\%$ and a market risk premium of 6%, what beta would make 18% the CAPM-consistent return?

$\beta = (18\% - 4.5\%) / 6\% = 13.5\% / 6\% = 2.25$.

A beta of 2.25 is consistent with an 18% expected return. (Had there been no dividend, the return would be 17% and the implied beta $12.5\%/6\% = 2.08$.)

</div>

<div class="key">

**Implied market risk premium (textbook problem 37).** Bay Corp has $\beta = 1.2$ and an expected return of 11.2%; the risk-free rate is 4%.

$11.2\% = 4\% + 1.2 \times \text{MRP} \;\Rightarrow\; \text{MRP} = (11.2\% - 4\%)/1.2 = 7.2\%/1.2 = 6\%$.

Check: a portfolio with $\beta = 1.4$ should then be expected to return $4\% + 1.4 \times 6\% = 12.4\%$.

</div>

## 3. Building a portfolio with a target beta

Because $\beta_P$ is a weighted average, two stocks with betas on either side of the target can be mixed to hit it exactly. With weight $x$ in stock 1 and $(1 - x)$ in stock 2:

$$
\beta_{target} = x\,\beta_1 + (1 - x)\,\beta_2 \quad\Rightarrow\quad x = \frac{\beta_{target} - \beta_2}{\beta_1 - \beta_2}
$$

<div class="memo">

**Target beta is a lever: distance to the far end over the whole length.** $x$ (the weight in stock 1) $=$ (target $-\ \beta_2$) ÷ ($\beta_1 - \beta_2$). Sanity check: a target *between* the two betas gives weights between 0 and 1, and the target closer to stock 1's beta gets the bigger weight on stock 1. Then verify by plugging back in.

</div>

<div class="key">

**Worked example (problem 37 continued).** You want $\beta_P = 1.4$ using Bay Corp ($\beta = 1.2$) and City Inc ($\beta = 1.8$).

$1.4 = 1.2x + 1.8(1 - x) = 1.8 - 0.6x \;\Rightarrow\; 0.6x = 0.4 \;\Rightarrow\; x = 2/3$.

Put two thirds of your money in Bay Corp and one third in City Inc. Check: $\tfrac{2}{3}(1.2) + \tfrac{1}{3}(1.8) = 0.8 + 0.6 = 1.4$. (Lever check: 1.4 is closer to 1.2 than to 1.8, so Bay Corp gets the bigger weight.)

</div>

## 4. Expected (required) return versus realised return

The CAPM gives the return investors *require* in advance. The *realised* return is what actually happened. Comparing the two tells you whether a stock (or a manager) beat the market's expectations for its level of risk.

<div class="memo">

**Required is before, realised is after.** Required (expected) return comes from the CAPM and is set by beta before the year starts; realised return comes from prices and dividends after the year ends: $(P_1 - P_0 + \text{Div})/P_0$. A question that gives you a beta *and* two prices wants both numbers and one sentence comparing them.

</div>

<div class="key">

**Worked example (textbook problem 36).** Apple's $\beta = 1.4$, $r_f = 4.5\%$, market risk premium 6%. Over the period, Apple's price went from \$84.84 to \$198.08 (no dividends).

Required return (CAPM): $4.5\% + 1.4 \times 6\% = 12.9\%$.
Realised return: $(198.08 - 84.84)/84.84 = 113.24/84.84 = 1.3347 = 133.47\%$.

Apple's managers delivered far more than the 12.9% investors required for its systematic risk.

</div>

## 5. A decision map for any question in this chapter

| The question gives you… | …and asks for | Use |
|---|---|---|
| Shares and prices (before/after) | Weights, portfolio return, new weights | $w_i = \text{value}_i/\text{total}$; $R_P = \text{new}/\text{old} - 1$ or $\sum w_i R_i$ |
| Weights (or amounts) and expected returns | Expected return of the portfolio | $E[R_P] = \sum w_i E[R_i]$ |
| Two volatilities, weights, correlation or covariance | Volatility of the portfolio | Eq. 12.4, then square root |
| Historical return series of two stocks | Their means and volatilities, then a portfolio volatility | Chapter 11 average and sample variance ($\div (T-1)$), then Eq. 12.4 |
| Prices and shares outstanding of all firms | Market-portfolio (value) weights, money in each | market cap $=$ shares × price; $w_i = $ cap$_i$ / total |
| Covariance with market and market variance (or correlation and two volatilities) | Beta | $\beta = \mathrm{Cov}/\mathrm{Var}_{Mkt} = \mathrm{SD}_i\,\mathrm{Corr}/\mathrm{SD}_{Mkt}$ |
| "Market moves $y\%$", beta | Stock's move | $\beta \times y\%$ |
| $r_f$, $\beta$, market premium (or market return) | Expected return / cost of equity | CAPM, Eq. 12.6 |
| Weights and betas | Portfolio beta, portfolio expected return | Eq. 12.7, then Eq. 12.6 |
| $E[R]$, $r_f$ and one of $\beta$ / premium | The missing one | Rearranged CAPM |
| An offered return and a beta | Buy or not | Compare with CAPM return (above/below SML) |

*Study tip: cover the "Use" column and fill it in from the first two columns, out loud; repeat on two different days until every row is instant.*

<div class="tip">

**Exam habit.** Underline the *nouns* in the question (volatility, correlation, covariance, beta, market risk premium, expected return on the market) before touching the calculator. Each noun points to one row of the table above. Then write the formula from the sheet, substitute, compute, and end with one sentence of meaning.

</div>

<div class="recall">

1. Name the two routes to a portfolio's expected return under the CAPM, and say why they must agree.
2. $r_f = 4\%$, MRP $= 5\%$; a stock is expected to return 14%. What beta does the CAPM imply?
3. A stock with $\beta = 1.5$ has an expected return of 13% when $r_f = 4\%$. What market risk premium is being used?
4. You want $\beta_P = 1.0$ from a stock with $\beta = 0.5$ and one with $\beta = 1.5$. Weights?
5. A stock went from \$50 to \$56 and paid \$1; its beta is 1.1, $r_f = 3\%$, MRP $= 6\%$. Realised versus required?

<details class="solution"><summary>Show answers</summary>

1. Route A: CAPM per stock, then weighted average of returns. Route B: weighted average of betas, then CAPM once. Both formulas are linear, so the order cannot change the result.
2. $\beta = (14\% - 4\%)/5\% = 2.0$.
3. $\text{MRP} = (13\% - 4\%)/1.5 = 6\%$.
4. $x = (1.0 - 1.5)/(0.5 - 1.5) = 0.5$: half in each (check: $0.5 \times 0.5 + 0.5 \times 1.5 = 1.0$).
5. Realised $= (56 - 50 + 1)/50 = 14\%$; required $= 3\% + 1.1 \times 6\% = 9.6\%$; it beat its CAPM requirement by 4.4 points.

</details>
</div>

<div class="tip">

**In the book:** §12.4 The CAPM and Portfolios (Example 12.8), pp. 387–388 (PDF 416–417), **Must read**; §12.4 Summary of the Capital Asset Pricing Model, p. 388 (PDF 417), **Should read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
