# How to read the formula sheet: every block, every symbol

You get the official "Sustainable Finance: Formula sheet for the Exam" in the exam. It is two dense pages, unlabelled, with several notations for the same thing. Knowing it blind turns it from a wall of symbols into a menu. This lesson walks through it block by block, says what each symbol means, and marks what is on the sheet and what you must carry in your head.

Click any symbol below to see what it means, its unit and where the number comes from in a question.

<div data-diagram="symbol-decoder"></div>

## The sheet's blocks, and which ones this exam uses

| Block on the sheet | What it contains | Used in this exam? |
|---|---|---|
| **FV, PV, annuities, perpetuities** | $FV = C(1+r)^n$, $PV = C/(1+r)^n$, annuity $PV = C\left[\frac{1}{r} - \frac{1}{r(1+r)^T}\right]$, annuity $FV$, perpetuity $C/r$, growing perpetuity $C/(r-g)$ | Indirectly: the bond price formula is "annuity of coupons + PV of face" |
| **Investments** | NPV, IRR, profitability index, payback, discounted free cash flow | Earlier sessions, not Chapters 11, 12, 14, 15. The CAPM return is the $r$ you would discount with. |
| **CAPM, WACC** | Cost of equity (CAPM) in words and symbols; **total return** $= \frac{Div_1}{P_0} + \frac{P_1 - P_0}{P_0}$; **dividend yield**; **capital gains yield**; dividend discount model; payout ratios; $V = E + D$, WACC | **Yes**: CAPM (Ch 12) and the total-return pieces (Ch 11). WACC and DDM are not in the four chapters. |
| **Uncategorized** | **Geometric average return** $= [(1+R_1)(1+R_2)\cdots(1+R_T)]^{1/T} - 1$ | **Yes** (Ch 11): compound annual return |
| **Raising Equity Capital and Long-term Debt Financing** | **Bond value** (two notations), **coupon payment** $CPN = \frac{\text{coupon rate} \times \text{face}}{\text{payments per year}}$, **zero-coupon price** $P = \frac{FV}{(1+r)^n}$ | **Yes** (Ch 15). Note: nothing from Chapter 14 is on the sheet. |
| **Risk Returns, Systematic Risk and the Equity Risk Premium, CAPM** | weights $w_i$ and $w_1 + \dots + w_N = 100\%$; portfolio return $R_p = w_1R_1 + \dots$; $\mathrm{Corr} = \mathrm{Cov}/(\mathrm{SD}\,\mathrm{SD})$; two-stock and $n$-stock variance; $\mathrm{SD} = \sqrt{\mathrm{Var}}$; market capitalisation; beta two ways; portfolio beta; CAPM with "risk premium for security $i$" labelled; average, variance ($T-1$) and SD of a return series; $\overline{R} \pm 2\,\mathrm{SD}$ | **Yes**: this is the engine room for Chapters 11 and 12 |

<div class="memo">

**Bottom half of page 2 is your half.** In the exam, fold the sheet so the "Raising Equity Capital and Long-term Debt Financing" block and the "Risk Returns ... CAPM" block are on top. Add the total-return line and the geometric average from page 1 and you have every printed formula the four chapters need.

</div>

## One idea, several spellings

The sheet was assembled from different sources, so the same thing appears under different letters. Learn the pairs so nothing on the sheet looks foreign:

| Meaning | Spellings you will meet |
|---|---|
| Portfolio weight | $w_i$, $x_i$ |
| Market return | $R_m$, $R_{Mkt}$, $E[R_{Mkt}]$ |
| Risk-free rate | $r_f$, $R_f$ |
| Volatility of $i$ | $\mathrm{SD}(R_i)$, $\sigma_i$ |
| Correlation | $\mathrm{Corr}(R_i, R_j)$, $\rho$ |
| Number of periods | $T$ (return series), $N$ or $n$ or $t$ (bonds) |
| Discount rate of a bond | $y$ (yield to maturity), $r$ |
| Coupon | $CPN$, $C$ |
| Face value | $FV$, "Face Value", par |
| Expected return | $E[R]$, $R_E$ (cost of equity), "required return" |
| Average return | $\overline{R}$ (R-bar), "mean", "arithmetic average" |

## What each symbol is, in plain words

| Symbol | Name | Plain meaning | Unit | Where it comes from |
|---|---|---|---|---|
| $P_0$, $P_1$ ($P_t$, $P_{t+1}$) | price at start / end | what one share cost when you bought and when you sold | currency | given |
| $Div_1$ ($Div_{t+1}$) | dividend | cash paid per share during the holding period | currency | given |
| $R$, $R_t$ | realised return | % gained over one period including the dividend | % | computed from prices, or given as a list |
| $\overline{R}$ | average return | arithmetic mean of the $R_t$; the estimate of expected return | % | computed |
| $E[R]$ | expected return | the return you expect on average next period | % | computed (average, or CAPM) or given |
| $\mathrm{Var}(R)$ | variance | average squared distance from the mean, divided by $T-1$ | %² (no meaning) | computed |
| $\mathrm{SD}(R)$, $\sigma$ | standard deviation, **volatility** | typical distance of a year's return from the average | % | $\sqrt{\mathrm{Var}}$, or given |
| $T$ | number of observations | how many years (or months) in the series | count | count them |
| $w_i$, $x_i$ | portfolio weight | share of total money in investment $i$ | fraction (sum to 1) | value$_i$ ÷ total value |
| $\mathrm{Cov}(R_i, R_j)$ | covariance | how two returns move together, in raw units | %² | given, or $\rho\,\sigma_i\sigma_j$ |
| $\mathrm{Corr}$, $\rho$ | correlation | covariance scaled to between $-1$ and $+1$ | pure number | given |
| $\beta_i$ | beta | % move in the stock per 1% move in the market; systematic risk | pure number | given, or $\mathrm{Cov}/\mathrm{Var}_{Mkt}$, or $\rho\,\sigma_i/\sigma_{Mkt}$ |
| $r_f$ | risk-free rate | return on Treasury bills; the "base" | % | given |
| $E[R_{Mkt}] - r_f$ | market (equity) risk premium | the market's "bonus" for bearing systematic risk | % | given directly, or market return minus $r_f$ |
| $CPN$ | coupon payment | cash the bond pays each period | currency | coupon rate × face ÷ payments per year |
| $FV$ | face (par) value | the lump repaid at maturity; usually 1,000 | currency | given (assume 1,000 if silent) |
| $y$ | yield to maturity | the market's required return on the bond; the discount rate | % per period | given, or solved |
| $N$ | periods to maturity | years × payments per year | count | given |

<div class="warn">

**Per period, not per year.** With semi-annual coupons: $CPN$ = annual coupon ÷ 2, $y$ = annual yield ÷ 2, $N$ = years × 2. All three change together or none does.

</div>

## Not on the sheet: carry these in your head

These are examinable and absent from the sheet. They are short; the chapter memory hooks cover each.

- **Standard error** $= \mathrm{SD}/\sqrt{T}$ and the 95% confidence interval for the expected return, $\overline{R} \pm 2 \times SE$ (Ch 11).
- **Covariance from correlation:** $\mathrm{Cov} = \rho\,\sigma_i\,\sigma_j$ (rearranged from the printed correlation formula) (Ch 12).
- **CAPM rearranged** for beta or for the premium: $\beta = \frac{E[R_i] - r_f}{E[R_{Mkt}] - r_f}$ (Ch 12).
- **Beta as a ratio of moves:** $\beta = \Delta R_{stock}/\Delta R_{Mkt}$ (Ch 12).
- **Funding rounds:** post-money = pre-money + new money; new investor's stake = new money ÷ post-money; price per share = pre-money ÷ existing shares (Ch 14).
- **Underpricing** $= (P_{close} - P_{offer})/P_{offer}$; money left on the table $= (P_{close} - P_{offer}) \times$ shares sold; net proceeds $=$ offer price × shares × (1 − spread) (Ch 14).
- **Rights offer:** value per share after $=$ (old market value + new money) ÷ (old shares + new shares) (Ch 14).
- **Convertibles:** conversion price = face ÷ conversion ratio; conversion value = conversion ratio × share price (Ch 15).
- **Yield to call:** the bond value formula with the call price in place of face value and years to the call date in place of $N$ (Ch 15).
- **The price rule:** coupon rate below yield means a discount, above means a premium, equal means par (Ch 15).

<div class="recall">

1. Which three blocks of the sheet hold the formulas for Chapters 11, 12 and 15, and why is Chapter 14 absent?
2. The sheet writes the two-stock variance with $x_1, x_2$ in one place and $w_1, w_2$ in another. What are they?
3. Write from memory the four formulas that are *not* on the sheet and that you would need for a funding-round question and an underpricing question.

<details class="solution"><summary>Show answers</summary>

1. "CAPM, WACC" (total return, CAPM), "Uncategorized" (geometric average), "Raising Equity Capital and Long-term Debt Financing" (bond value, coupon, zero-coupon) and "Risk Returns ... CAPM" (weights, portfolio return and variance, beta, CAPM, average and variance of a series). Chapter 14's arithmetic (pre/post-money, underpricing) is simple enough that the lecturer did not print it: you must know it.
2. Both are portfolio weights: the fraction of total value held in stock 1 and stock 2; they sum to 1.
3. Post = pre + new; stake = new ÷ post; underpricing = (close − offer) ÷ offer; money left on the table = (close − offer) × shares.

</details>
</div>
