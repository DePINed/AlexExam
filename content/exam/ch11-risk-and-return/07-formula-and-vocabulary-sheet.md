# Formula and vocabulary sheet: Chapter 11

## What is on the official formula sheet (and what is not)

You get the formula sheet in the exam. For this chapter it contains, under "CAPM, WACC":

- Total return $R_t = \dfrac{Div_{t+1}}{P_t} + \dfrac{P_1 - P_0}{P_0}$
- Dividend yield $= \dfrac{D_{t+1}}{P_t}$
- Capital gains yield $= \dfrac{P_{t+1} - P_t}{P_t} = \dfrac{P_1 - P_0}{P_0}$

and under "Uncategorized":

- Geometric average return $= \left[(1 + R_1)(1 + R_2)\cdots(1 + R_T)\right]^{1/T} - 1$

**Not on the sheet** (memorise them): the arithmetic average, the sample variance with $T-1$, the standard deviation, the 95% prediction interval, the probability-weighted expected return and variance, the standard error, and the $\sqrt{N}$ diversification rule. They are short; the table below is everything.

## Formulas

| # | Name | Formula | Symbols |
|---|---|---|---|
| 11.1 | Realized return | $R_{t+1} = \dfrac{Div_{t+1} + P_{t+1} - P_t}{P_t}$ | $P_t$ price at start, $P_{t+1}$ price at end, $Div_{t+1}$ dividend received during the period |
| | Dividend yield | $\dfrac{Div_{t+1}}{P_t}$ | always over the **starting** price |
| | Capital gain yield | $\dfrac{P_{t+1} - P_t}{P_t}$ | negative = capital loss |
| | Decomposition | $R = \text{dividend yield} + \text{capital gain yield}$ | |
| 11.2 | Multi-period (compound) return | $1 + R_{\text{annual}} = (1+R_1)(1+R_2)\cdots(1+R_n)$ | $R_1 \ldots R_n$ returns of the sub-periods |
| | Required price (solve 11.1) | $P_{t+1} = P_t(1+R) - Div_{t+1}$, or $P_t = \dfrac{Div_{t+1} + P_{t+1}}{1+R}$ | $R$ required return |
| | Portfolio return | $R_P = \dfrac{V_{\text{end}}}{V_{\text{start}}} - 1 = \sum_i w_i R_i$ | $w_i$ = value of holding $i$ / total starting value |
| 11.3 | Average annual (arithmetic) return | $\bar{R} = \dfrac{1}{T}(R_1 + R_2 + \dots + R_T)$ | $T$ number of years; estimates $E[R]$ |
| sheet | Geometric average return | $\left[(1+R_1)(1+R_2)\cdots(1+R_T)\right]^{1/T} - 1$ | what you actually earned per year |
| | Ending value | $V_T = V_0 (1+R_1)(1+R_2)\cdots(1+R_T)$ | the product before taking the root |
| 11.4 | Variance (historical sample) | $\mathrm{Var}(R) = \dfrac{1}{T-1}\displaystyle\sum_{t=1}^{T}(R_t - \bar{R})^2$ | divide by $T-1$, not $T$ |
| 11.5 | Standard deviation = volatility | $\mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}$ | quote as % |
| | Expected return (distribution) | $E[R] = \displaystyle\sum_R p_R \, R$ | $p_R$ probability of return $R$ |
| | Variance (distribution) | $\mathrm{Var}(R) = \displaystyle\sum_R p_R\,(R - E[R])^2$ | no $T-1$ here |
| 11.6 | 95% prediction interval | $\bar{R} \pm 2 \times \mathrm{SD}(R)$ | ≈ 95% of yearly outcomes; ±1 SD ≈ two-thirds |
| | Standard error of the average | $\mathrm{SE} = \dfrac{\mathrm{SD}(R)}{\sqrt{T}}$ | accuracy of $\bar{R}$ as an estimate of $E[R]$ |
| | 95% confidence interval for $E[R]$ | $\bar{R} \pm 2 \times \mathrm{SE}$ | |
| | Volatility of $N$ independent, identical risks (type I) | $\mathrm{SD}(R_P) = \dfrac{\mathrm{SD}(R_i)}{\sqrt{N}}$ | equal weights; expected return unchanged |
| | Volatility of $N$ perfectly common risks (type S) | $\mathrm{SD}(R_P) = \mathrm{SD}(R_i)$ | no reduction at all |
| | Risk premium | $E[R_i] - r_f$ | reward for **systematic** risk only |

## Historical numbers worth remembering (1926–2021, US)

| | Average return | Volatility | \$100 became |
|---|---|---|---|
| Small stocks | 18.6% | 38.6% | ≈ \$10.3 million |
| S&P 500 | 12.2% | 19.7% | ≈ \$1.27 million |
| Corporate bonds | 6.2% | 6.3% | ≈ \$26,900 |
| Treasury bills | 3.3% | 3.1% | ≈ \$2,150 |

Ranking by return = ranking by volatility. Stocks beat bonds; small stocks beat large stocks.

## Vocabulary

| Term | One-line meaning |
|---|---|
| **Return** | Gain or loss on an investment over a period, as a percentage of the amount invested. |
| **Realized return** | The return that actually occurred over a past period. |
| **Dividend yield** | Dividend received divided by the starting price. |
| **Capital gain (yield / rate)** | Price change divided by the starting price. |
| **Expected return** $E[R]$ | Probability-weighted average of the possible returns; the centre of the distribution. |
| **Average annual return** $\bar{R}$ | Arithmetic mean of the yearly realized returns; the historical estimate of the expected return. |
| **Geometric average return** | Constant yearly return that would produce the same ending value as the actual sequence. |
| **Probability distribution** | The list of possible returns with the probability of each. |
| **Variance** $\mathrm{Var}(R)$ | Average squared deviation from the mean; a measure of spread (units: %²). |
| **Standard deviation** $\mathrm{SD}(R)$ | Square root of the variance; same units as returns. |
| **Volatility** | Finance's word for the standard deviation of returns. |
| **Normal distribution** | Bell-shaped distribution; ≈ 68% of outcomes within 1 SD, ≈ 95% within 2 SD. |
| **95% prediction interval** | Range $\bar{R} \pm 2\,\mathrm{SD}$ in which next period's return will lie with 95% confidence. |
| **Standard error** | Standard deviation of the estimated average: $\mathrm{SD}/\sqrt{T}$. |
| **Risk aversion** | Investors dislike risk; they demand a higher return for larger fluctuations. |
| **Risk premium** | Expected return minus the risk-free rate; compensation for bearing (systematic) risk. |
| **Risk-free rate** $r_f$ | Return on a default-free government security (T-bill). |
| **Risk–return trade-off** | Historically, portfolios with higher volatility earned higher average returns. |
| **Common risk** | Risk linked across assets; all are hit at the same time. |
| **Independent risk** | Risk unrelated across assets; one asset's shock says nothing about another's. |
| **Systematic / market / undiversifiable risk** | Market-wide risk (interest rates, inflation, recession, geopolitics); cannot be removed by diversification; measured by beta. |
| **Unsystematic / firm-specific / idiosyncratic / unique / diversifiable risk** | Risk specific to one firm or industry; removed by holding many assets. |
| **Diversification** | Reducing risk by combining many assets in a portfolio; eliminates independent risk, not common risk. |
| **Portfolio** | A collection of investments held together. |
| **Portfolio weight** $w_i$ | Fraction of the portfolio's value invested in asset $i$. |
| **Type S firm** | Hypothetical firm exposed only to systematic risk; all type S firms move together. |
| **Type I firm** | Hypothetical firm exposed only to independent (idiosyncratic) risk. |
| **No-arbitrage argument** | A premium for diversifiable risk would be bid away by diversified investors, so none can exist in equilibrium. |
| **Beta** $\beta$ | Sensitivity of a stock's return to the market's return; the measure of systematic risk (Chapter 12). |
| **Small stocks / S&P 500 / world portfolio / corporate bonds / Treasury bills** | The five asset classes in Figure 11.1, from most to least volatile. |
