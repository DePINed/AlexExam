# Formula and vocabulary sheet: Chapter 12

## A. How to read the exam formula sheet for this chapter

The official sheet has a block headed **"Risk Returns, Systematic Risk and the Equity Risk Premium, CAPM"**. It is printed as a dense grid of formulas without labels. Here is that grid translated into words, in the order the formulas appear (some appear twice in slightly different notation; $x_i$ and $w_i$ both mean portfolio weight):

| On the sheet | What it is | Lesson |
|---|---|---|
| $w_i = \dfrac{\text{Value of investment } i}{\text{Total value of portfolio}}$; $\;w_1 + w_2 + \dots + w_N = 100\%$ | Portfolio weight; weights sum to 1 | 02 |
| $R_p = w_1 R_1 + w_2 R_2 + \dots + w_n R_n$ | Realised return of a portfolio | 02 |
| $E[R_P] = w_1 E[R_1] + w_2 E[R_2] + \dots + w_n E[R_n]$ | Expected return of a portfolio | 02 |
| $\mathrm{Corr}(R_i,R_j) = \dfrac{\mathrm{Cov}(R_i,R_j)}{\mathrm{SD}(R_i)\,\mathrm{SD}(R_j)}$ | Correlation is scaled covariance (so $\mathrm{Cov} = \mathrm{Corr}\times\mathrm{SD}_i\times\mathrm{SD}_j$) | 03 |
| $\mathrm{Var}(R_P) = w_1^2 \mathrm{SD}(R_1)^2 + w_2^2 \mathrm{SD}(R_2)^2 + 2 w_1 w_2 \mathrm{Corr}(R_1,R_2)\mathrm{SD}(R_1)\mathrm{SD}(R_2)$ | Variance of a two-stock portfolio (Eq. 12.4); also printed with $x_1, x_2$ | 03 |
| $\sum_{i}\sum_{j} w_i w_j \mathrm{Corr}(R_i,R_j)\mathrm{SD}(R_i)\mathrm{SD}(R_j)$ | Same thing for any number of stocks | 03 |
| $\mathrm{SD}(R_P) = \sqrt{\mathrm{Var}(R_P)}$ | Volatility is the square root of variance | 03 |
| Market Capitalization $=$ (Number of shares outstanding) × (Price per share) | Size of a firm; the weight of a stock in the value-weighted market portfolio is its cap ÷ total cap | 04 |
| $\beta_i = \dfrac{\mathrm{SD}(R_i)\times\mathrm{Corr}(R_i,R_{Mkt})}{\mathrm{SD}(R_{Mkt})} = \dfrac{\mathrm{Cov}(R_i,R_{Mkt})}{\mathrm{Var}(R_{Mkt})}$ | Beta from statistics; the numerator is labelled "volatility of $i$ that is common with the market" | 04 |
| $\beta_P = w_1\beta_1 + w_2\beta_2 + \dots + w_n\beta_n$ | Portfolio beta is a weighted average | 04 |
| $E[R_i] = r_f + \beta_i\,(E[R_{Mkt}] - r_f)$, with the underbrace "Risk premium for security $i$" | The CAPM (Eq. 12.6) | 05 |
| "Expected return for investment $i$ = Risk-free rate + $\beta_i$ × Risk premium per unit of systematic risk" | The CAPM in words | 05 |
| Under "CAPM, WACC": $R_E = R_f + \beta_E (R_m - R_f)$ and "Cost of equity (CAPM) = Risk-free rate + Beta × Market risk premium" | The CAPM again, written as the cost of equity | 05 |

The sheet also repeats the Chapter 11 tools you need for problems that start from a return series: $\overline{R} = \frac{1}{T}(R_1 + \dots + R_T)$, $\mathrm{Var}(R) = \frac{1}{T-1}\left[(R_1-\overline{R})^2 + \dots + (R_T-\overline{R})^2\right]$, $\mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}$, and the 95% range $\overline{R} \pm 2\,\mathrm{SD}(R)$.

**Not on the sheet** (know them): $R_P = \text{new value}/\text{old value} - 1$; the rearrangements $\beta = (E[R_i]-r_f)/\text{MRP}$ and $\text{MRP} = (E[R_i]-r_f)/\beta$; and the target-beta weight $x = (\beta_{target}-\beta_2)/(\beta_1-\beta_2)$. All are one line of algebra from the printed formulas.

## B. All formulas with symbols

| # | Formula | Symbols |
|---|---|---|
| 12.1 | $w_i = \dfrac{\text{Value}_i}{\text{Total value}}$ | $w_i$ weight of investment $i$; value $=$ shares × price |
| 12.2 | $R_P = \sum_i w_i R_i$ | $R_i$ realised return of $i$; weights at the start of the period |
| | $R_P = \dfrac{V_{\text{end}}}{V_{\text{start}}} - 1$ | $V$ total portfolio value (no dividends; add dividends to $V_{\text{end}}$ if any) |
| 12.3 | $E[R_P] = \sum_i w_i E[R_i]$ | $E[R_i]$ expected return of $i$ |
| | $\mathrm{Cov}(R_i,R_j) = \mathrm{Corr}(R_i,R_j)\,\mathrm{SD}(R_i)\,\mathrm{SD}(R_j)$ | $\mathrm{Corr} = \rho \in [-1, 1]$ |
| 12.4 | $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1 w_2\rho\,\sigma_1\sigma_2$ | $\sigma_i = \mathrm{SD}(R_i)$ volatility of $i$; last term $= 2 w_1 w_2 \mathrm{Cov}(R_1,R_2)$ |
| 12.5 | $\mathrm{SD}(R_P) = \sqrt{\mathrm{Var}(R_P)}$ | portfolio volatility |
| | $\rho = +1$: $\mathrm{SD}(R_P) = w_1\sigma_1 + w_2\sigma_2$ | weighted average, no diversification |
| | $\rho = 0$: $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2$ | cross term vanishes |
| | $\rho = -1$: $\mathrm{SD}(R_P) = \lvert w_1\sigma_1 - w_2\sigma_2 \rvert$ | can be zero |
| | $n$ independent stocks, equal weights, same $\sigma$: $\mathrm{SD}(R_P) = \sigma/\sqrt{n}$ | from Chapter 11 |
| | Market cap$_i$ = shares$_i$ × price$_i$; $w_i^{Mkt} = \text{cap}_i / \sum_j \text{cap}_j$ | value-weighted (market) portfolio |
| | $\beta_i = \dfrac{\mathrm{Cov}(R_i,R_{Mkt})}{\mathrm{Var}(R_{Mkt})} = \dfrac{\sigma_i\,\mathrm{Corr}(R_i,R_{Mkt})}{\sigma_{Mkt}}$ | $\sigma_{Mkt}$ volatility of the market |
| | $\Delta R_i \approx \beta_i \times \Delta R_{Mkt}$ | "stock moves $\beta$ times the market"; $\beta = \Delta R_i / \Delta R_{Mkt}$ |
| | Market risk premium $= E[R_{Mkt}] - r_f$ | $r_f$ risk-free rate; also called the equity risk premium |
| 12.6 | $E[R_i] = r_f + \beta_i\,(E[R_{Mkt}] - r_f)$ | CAPM; $E[R_i]$ is also the cost of equity $r_E$ |
| | $\beta_i = \dfrac{E[R_i] - r_f}{E[R_{Mkt}] - r_f}$; $\quad E[R_{Mkt}] - r_f = \dfrac{E[R_i]-r_f}{\beta_i}$ | CAPM solved for beta / for the premium |
| 12.7 | $\beta_P = \sum_i w_i \beta_i$ | portfolio beta |
| | $x = \dfrac{\beta_{target} - \beta_2}{\beta_1 - \beta_2}$ | weight in stock 1 to reach a target beta with two stocks |
| | SML: $E[R] = r_f + \beta\,(E[R_{Mkt}] - r_f)$ as a line in $(\beta, E[R])$ | intercept $r_f$, slope $=$ market risk premium, passes through $(1, E[R_{Mkt}])$ |

## C. Vocabulary

| Term | One-line definition |
|---|---|
| Portfolio | A collection of securities held together. |
| Portfolio weight ($w_i$) | Fraction of the portfolio's total value invested in security $i$; weights sum to 1. |
| Portfolio return ($R_P$) | Weighted average of the securities' returns, using starting weights. |
| Expected return of a portfolio | Weighted average of the securities' expected returns. |
| Volatility | Standard deviation of returns; the measure of total risk. |
| Variance | Volatility squared; the quantity Eq. 12.4 computes. |
| Covariance | Measure of how two returns move together, in (return)² units; sign gives direction. |
| Correlation ($\rho$) | Covariance scaled to lie between −1 and +1; the degree to which two returns share common risk. |
| Diversification | Reduction of risk from holding many securities whose risks are not perfectly correlated. |
| Independent / firm-specific / unsystematic / diversifiable risk | Risk unique to a firm; averaged out in a large portfolio; earns no risk premium. |
| Common / market / systematic / undiversifiable risk | Risk that affects all firms through the economy; cannot be diversified away; earns a risk premium. |
| Market portfolio | Portfolio of all risky securities held in proportion to their market values; the benchmark for systematic risk; $\beta = 1$. |
| Value-weighted portfolio | Portfolio in which each security's weight equals its market cap divided by the total; the market portfolio is one; needs no rebalancing when prices move. |
| Market capitalisation | Shares outstanding × share price. |
| Market proxy | An index used to stand in for the unobservable market portfolio, e.g. the S&P 500. |
| S&P 500 | Value-weighted index of 500 large U.S. stocks; the usual U.S. market proxy. |
| Beta ($\beta$) | Expected % change in a security's (excess) return for a 1% change in the market's (excess) return; the measure of systematic risk; slope of the regression of the stock's returns on the market's. |
| Excess return | Return minus the risk-free rate. |
| Risk-free rate ($r_f$) | Return on a riskless investment (short-term government bills); $\beta = 0$. |
| Market risk premium / equity risk premium | $E[R_{Mkt}] - r_f$; the reward per unit of beta. |
| Risk premium of security $i$ | $\beta_i \times$ market risk premium $= E[R_i] - r_f$. |
| Capital Asset Pricing Model (CAPM) | Model stating $E[R_i] = r_f + \beta_i (E[R_{Mkt}] - r_f)$: systematic risk alone determines expected return. |
| Cost of equity capital ($r_E$) | Return equity investors require; given by the CAPM; the discount rate for equity-financed projects of the same risk. |
| Security market line (SML) | Graph of the CAPM: expected return against beta; all fairly priced securities lie on it. |
| Above / below the SML | Offered return exceeds / falls short of the CAPM return: underpriced (buy) / overpriced (avoid). |
| Required vs realised return | What the CAPM says investors need beforehand vs what the investment actually delivered. |
| Negative-beta asset | Moves against the market; negative risk premium; "recession insurance". |
