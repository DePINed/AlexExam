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

<div class="tip">

**How to use this page.** Day one: read it. Day two onwards: cover the "How to remember it" column of table B, write every formula from the hook alone, then cover the formula column and say the hook for each formula. Finish each session by reciting the ten sentences in section D without looking.

</div>

## B. All formulas with symbols

| # | Formula | Symbols | How to remember it |
|---|---|---|---|
| 12.1 | $w_i = \dfrac{\text{Value}_i}{\text{Total value}}$ | $w_i$ weight of investment $i$; value $=$ shares × price | **The pie must close:** weights sum to 1. Weights follow money, not share counts. |
| 12.2 | $R_P = \sum_i w_i R_i$ | $R_i$ realised return of $i$; weights at the start of the period | **Two roads, one return** (road 2): start weights × returns. |
| | $R_P = \dfrac{V_{\text{end}}}{V_{\text{start}}} - 1$ | $V$ total portfolio value (no dividends; add dividends to $V_{\text{end}}$ if any) | Road 1: new total over old total, minus one. |
| 12.3 | $E[R_P] = \sum_i w_i E[R_i]$ | $E[R_i]$ expected return of $i$ | **Returns average** (risk does not). Two ingredients, not four. |
| | $\mathrm{Cov}(R_i,R_j) = \mathrm{Corr}(R_i,R_j)\,\mathrm{SD}(R_i)\,\mathrm{SD}(R_j)$ | $\mathrm{Corr} = \rho \in [-1, 1]$ | Correlation is covariance with the units stripped: divide by both SDs. |
| 12.4 | $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1 w_2\rho\,\sigma_1\sigma_2$ | $\sigma_i = \mathrm{SD}(R_i)$ volatility of $i$; last term $= 2 w_1 w_2 \mathrm{Cov}(R_1,R_2)$ | **(a + b)² with a correlation knob**, $a = w_1\sigma_1$, $b = w_2\sigma_2$. Square the weights, double the cross. |
| 12.5 | $\mathrm{SD}(R_P) = \sqrt{\mathrm{Var}(R_P)}$ | portfolio volatility | …root at the end. The question wants volatility, not variance. |
| | $\rho = +1$: $\mathrm{SD}(R_P) = w_1\sigma_1 + w_2\sigma_2$ | weighted average, no diversification | Knob fully up: exactly $(a+b)^2$, no discount. |
| | $\rho = 0$: $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2$ | cross term vanishes | Knob off: the cross term dies. |
| | $\rho = -1$: $\mathrm{SD}(R_P) = \lvert w_1\sigma_1 - w_2\sigma_2 \rvert$ | can be zero | Knob fully down: $(a-b)^2$, risk can reach zero. |
| | $n$ independent stocks, equal weights, same $\sigma$: $\mathrm{SD}(R_P) = \sigma/\sqrt{n}$ | from Chapter 11 | **Ten stocks, a third of the risk** ($\sqrt{10} \approx 3.2$). |
| | Equally weighted, $n$ stocks: $\mathrm{Var}(R_P) = \frac{1}{n}\,\overline{\mathrm{Var}} + \left(1 - \frac{1}{n}\right)\overline{\mathrm{Cov}}$; floor $\mathrm{SD}(R_P) \to \sqrt{\overline{\mathrm{Cov}}} = \sqrt{\bar\rho}\,\sigma$ | average variance and average covariance of the stocks (book formula; may not be on the slides) | Own risk fades with $1/n$; the average covariance is the floor (40% stocks, $\rho = 0.25$: 20%). |
| | Market cap$_i$ = shares$_i$ × price$_i$; $w_i^{Mkt} = \text{cap}_i / \sum_j \text{cap}_j$ | value-weighted (market) portfolio | **Cap, not count.** Value-weighted needs no rebalancing. |
| | $\beta_i = \dfrac{\mathrm{Cov}(R_i,R_{Mkt})}{\mathrm{Var}(R_{Mkt})} = \dfrac{\sigma_i\,\mathrm{Corr}(R_i,R_{Mkt})}{\sigma_{Mkt}}$ | $\sigma_{Mkt}$ volatility of the market | **Beta is how much it Bends with the market:** the slope of stock on market. Market $\beta = 1$, T-bills 0. |
| | $R_i - r_f = \alpha_i + \beta_i\,(R_{Mkt} - r_f) + \varepsilon_i$ | regression of excess returns: slope $\beta$, intercept $\alpha$, residual $\varepsilon$ zero on average (book formula; may not be on the slides) | Beta is the slope of the dots, alpha the height above the line, the scatter the diversifiable risk. |
| | $\Delta R_i \approx \beta_i \times \Delta R_{Mkt}$ | "stock moves $\beta$ times the market"; $\beta = \Delta R_i / \Delta R_{Mkt}$ | Beta is a multiplier: stock move over market move. |
| | Market risk premium $= E[R_{Mkt}] - r_f$ | $r_f$ risk-free rate; also called the equity risk premium | The **bonus**: premium, not return. Subtract $r_f$ first. |
| 12.6 | $E[R_i] = r_f + \beta_i\,(E[R_{Mkt}] - r_f)$ | CAPM; $E[R_i]$ is also the cost of equity $r_E$ | **Base + Beta × Bonus.** What investors demand is what the firm must deliver. |
| | $\beta_i = \dfrac{E[R_i] - r_f}{E[R_{Mkt}] - r_f}$; $\quad E[R_{Mkt}] - r_f = \dfrac{E[R_i]-r_f}{\beta_i}$ | CAPM solved for beta / for the premium | Premium over premium is beta; premium over beta is the market premium. |
| 12.7 | $\beta_P = \sum_i w_i \beta_i$ | portfolio beta | **Beta averages like returns do** (no correlation knob). |
| | $x = \dfrac{\beta_{target} - \beta_2}{\beta_1 - \beta_2}$ | weight in stock 1 to reach a target beta with two stocks | Lever: distance to the far end over the whole length. |
| | SML: $E[R] = r_f + \beta\,(E[R_{Mkt}] - r_f)$ as a line in $(\beta, E[R])$ | intercept $r_f$, slope $=$ market risk premium, passes through $(1, E[R_{Mkt}])$ | **Beta on the floor, return up the wall.** Above the line = buy. |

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
| Diversification | The averaging out of independent risks in a large portfolio; reduces risk whenever the securities are not perfectly correlated. |
| Independent / firm-specific / unsystematic / diversifiable risk | Risk unique to a firm; averaged out in a large portfolio; earns no risk premium. |
| Common / market / systematic / undiversifiable risk | Risk that affects all firms through the economy (common risk = perfectly correlated risk); cannot be diversified away; earns a risk premium. |
| Market portfolio | Portfolio of all risky securities held in proportion to their market values; the benchmark for systematic risk; $\beta = 1$. |
| Value-weighted portfolio | Portfolio in which each security's weight equals its market cap divided by the total; the market portfolio is one; needs no rebalancing when prices move. |
| Equal-ownership portfolio | The book's second name for a value-weighted portfolio: you own the same fraction of every firm's shares outstanding (book term; may not be on the slides). |
| Passive portfolio | A portfolio that needs no rebalancing in response to price changes; a value-weighted portfolio is one (book term; may not be on the slides). |
| Price-weighted portfolio | Holds an equal *number* of shares of each stock, so weights follow share prices, not firm size; the Dow Jones Industrial Average (30 stocks) is one, which is why it is not the market proxy (book term; may not be on the slides). |
| Equally weighted portfolio | The same dollar amount in each stock (weights $1/n$); not the market portfolio (book term; may not be on the slides). |
| Efficient portfolio | A portfolio that contains only systematic risk and cannot be diversified further: there is no way to lower its volatility without lowering its expected return. Under the CAPM the market portfolio is the efficient portfolio (book term; may not be on the slides). |
| Market capitalisation | Shares outstanding × share price. |
| Market proxy | A portfolio whose return is believed to track the true, unobservable market portfolio closely, e.g. the S&P 500. |
| S&P 500 | Value-weighted index of 500 of the largest U.S. stocks (about 80% of U.S. market cap); the usual U.S. market proxy. |
| Market index / index fund / ETF | An index reports the value of a particular portfolio (S&P 500, Wilshire 5000); an index fund or exchange-traded fund (ETF, e.g. SPY) lets a small investor hold that portfolio and so buy broad diversification cheaply (book terms; may not be on the slides). |
| Beta ($\beta$) | Expected % change in a security's (excess) return for a 1% change in the market's (excess) return; the measure of systematic risk; slope of the regression of the stock's returns on the market's. |
| Cyclical / defensive stocks | Cyclical stocks (computer hardware, luxury goods, cars, leisure) have demand that moves with the business cycle and betas above 1; defensive stocks (household products, food, beverages, utilities) have demand insensitive to the economy and betas well below 1 (book terms; may not be on the slides). |
| Linear regression / error term | The best-fit line of a stock's excess returns on the market's excess returns; its slope is beta, its intercept alpha, and the residual $\varepsilon_i$ (zero on average) is the diversifiable risk (book terms; may not be on the slides). |
| Excess return | Return minus the risk-free rate. |
| Risk-free rate ($r_f$) | The rate at which money can be borrowed or lent without risk; proxied by government (Treasury) yields: short-term bills on the slides, matched to the investment's horizon in the book; $\beta = 0$. |
| Market risk premium / equity risk premium | $E[R_{Mkt}] - r_f$, the reward per unit of beta; the textbook estimates it as the historical average excess return of the market (5% to 7% for the S&P 500 over Treasury bonds, depending on the period). |
| Risk premium of security $i$ | $\beta_i \times$ market risk premium $= E[R_i] - r_f$. |
| Capital Asset Pricing Model (CAPM) | Equilibrium model stating $E[R_i] = r_f + \beta_i (E[R_{Mkt}] - r_f)$: systematic risk alone determines expected return. |
| Homogeneous expectations | The CAPM assumption that all investors share the same estimates of volatilities, correlations and expected returns (book term; may not be on the slides). |
| Cost of equity capital ($r_E$) | Return equity investors require; given by the CAPM; the discount rate for equity-financed projects of the same risk. |
| Security market line (SML) | Graph of the CAPM: expected return against beta, a straight line through $(0, r_f)$ and $(1, E[R_{Mkt}])$; all fairly priced securities lie on it. |
| Capital market line (CML) | In the volatility picture, the line from the risk-free asset through the market portfolio: the best expected return for each level of volatility. Not the SML, and not on the exam beyond this sentence (book term; may not be on the slides). |
| Above / below the SML | Offered return exceeds / falls short of the CAPM return: underpriced (buy) / overpriced (avoid). |
| Alpha ($\alpha$) | The gap between a stock's expected (or realised) return and the return the CAPM says it should earn: $\alpha = E[R_i] - [r_f + \beta_i(E[R_{Mkt}] - r_f)]$; positive above the SML, negative below, zero for every stock if the CAPM holds exactly; estimated from history it is the intercept of the beta regression (book term; may not be on the slides). |
| Required return | The expected return an investment must offer to compensate for its risk; the CAPM return, and the investor's hurdle before buying. |
| Realised return | What the investment actually delivered over the period, $(P_1 - P_0 + \text{Div})/P_0$; compare it with the CAPM required return. |
| Negative-beta asset | Moves against the market (goods or services in greater demand in a recession); negative risk premium, expected return below $r_f$; "recession insurance". |
| Multi-factor model (chapter appendix) | Prices systematic risk with several portfolios ("risk factors": the market, small-minus-big, high-minus-low and momentum in the Fama-French-Carhart specification) instead of the market alone; the appendix is not in the module guide's reading (book term; may not be on the slides). |

## D. Ten things to be able to say from memory

1. A portfolio weight is the value of a holding divided by the total value of the portfolio; value is shares × price; the weights sum to 1.
2. The expected return of a portfolio is the weighted average of the expected returns of the securities in it; you need only the weights and the expected returns.
3. The volatility of a portfolio is **not** the weighted average of the volatilities: diversification eliminates the independent risks, so the portfolio's volatility is lower whenever the correlation is below 1 and equal to the weighted average only when the correlation is +1.
4. Correlation is covariance divided by the product of the two volatilities; it lies between −1 and +1 and measures how much two returns share common risk; the lower the correlation, the greater the diversification benefit.
5. The variance of a two-stock portfolio is $w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$, and the volatility is its square root; at $\rho = +1$ there is no benefit, at $\rho = 0$ the cross term vanishes, at $\rho = -1$ risk can be eliminated.
6. The market portfolio holds all risky securities in proportion to their market capitalisations (value-weighted); it is proxied by an index such as the S&P 500, needs no rebalancing, and has a beta of 1.
7. Beta measures the sensitivity of a security's return to the market's return, $\beta = \mathrm{Cov}(R_i,R_{Mkt})/\mathrm{Var}(R_{Mkt})$, the slope of the stock on the market; it measures systematic risk only, whereas volatility measures total risk, and only systematic risk earns a risk premium.
8. The CAPM says $E[R_i] = r_f + \beta_i(E[R_{Mkt}] - r_f)$: systematic risk drives expected returns; the market risk premium is $E[R_{Mkt}] - r_f$, and this expected return is the firm's cost of equity capital.
9. The beta of a portfolio is the weighted average of the betas of its securities, so a portfolio's CAPM expected return can be found either by averaging the stocks' CAPM returns or by applying the CAPM to the portfolio beta; both give the same answer.
10. The security market line plots expected return against beta with intercept $r_f$ and slope equal to the market risk premium, passing through the market at $(1, E[R_{Mkt}])$; a stock above the line is underpriced (buy), a stock below it is overpriced.

<div class="tip">

**In the book:** Key Points and Equations and Key Terms, pp. 389–390 (PDF 418–419), **Should read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
