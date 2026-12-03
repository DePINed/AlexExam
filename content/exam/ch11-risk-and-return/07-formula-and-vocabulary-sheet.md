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

| # | Name | Formula | Symbols | How to remember it |
|---|---|---|---|---|
| 11.1 | Realized return | $R_{t+1} = \dfrac{Div_{t+1} + P_{t+1} - P_t}{P_t}$ | $P_t$ price at start, $P_{t+1}$ price at end, $Div_{t+1}$ dividend received during the period | "What it PAYS plus what it GAINS"; start price on the bottom |
| | Dividend yield | $\dfrac{Div_{t+1}}{P_t}$ | always over the **starting** price | the PAYS piece |
| | Capital gain yield | $\dfrac{P_{t+1} - P_t}{P_t}$ | negative = capital loss | the GAINS piece (can be negative) |
| | Decomposition | $R = \text{dividend yield} + \text{capital gain yield}$ | | the two pieces must add back to the total |
| | Over a year with several dividends | dividend yield $= \dfrac{\sum Div}{P_{\text{start}}}$, capital gain yield $= \dfrac{P_{\text{end}} - P_{\text{start}}}{P_{\text{start}}}$ | the compounded realized return is slightly larger than their sum (reinvested dividends grew too) | "all the dividends over the first price" |
| 11.2 | Multi-period (compound) return | $1 + R_{\text{annual}} = (1+R_1)(1+R_2)\cdots(1+R_n)$ | $R_1 \ldots R_n$ returns of the sub-periods | "Multiply the (1 + R)s, then take the 1 back" |
| | Required price (solve 11.1) | $P_{t+1} = P_t(1+R) - Div_{t+1}$, or $P_t = \dfrac{Div_{t+1} + P_{t+1}}{1+R}$ | $R$ required return | "Grow the start, drop the dividend" / "Discount what you will get" |
| | Portfolio return | $R_P = \dfrac{V_{\text{end}}}{V_{\text{start}}} - 1 = \sum_i w_i R_i$ | $w_i$ = value of holding $i$ / total starting value | "Value it before, value it after" |
| 11.3 | Average annual (arithmetic) return | $\bar{R} = \dfrac{1}{T}(R_1 + R_2 + \dots + R_T)$ | $T$ number of years; estimates $E[R]$ | "Arithmetic to forecast" |
| sheet | Geometric average return | $\left[(1+R_1)(1+R_2)\cdots(1+R_T)\right]^{1/T} - 1$ | what you actually earned per year | "Geometric for the past"; always the lower one |
| | Ending value | $V_T = V_0 (1+R_1)(1+R_2)\cdots(1+R_T)$ | the product before taking the root | the product, before the root |
| 11.4 | Variance (historical sample) | $\mathrm{Var}(R) = \dfrac{1}{T-1}\displaystyle\sum_{t=1}^{T}(R_t - \bar{R})^2$ | divide by $T-1$, not $T$ | "Spread, Square, Share (by $T-1$: you lose one for the mean)" |
| 11.5 | Standard deviation = volatility | $\mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}$ | quote as % | "… Square-root"; speaks % like returns do |
| | Annualising monthly figures (book footnote) | $\bar{R}_{\text{yr}} = 12\,\bar{R}_{\text{mo}}$, $\mathrm{Var}_{\text{yr}} = 12\,\mathrm{Var}_{\text{mo}}$, $\mathrm{SD}_{\text{yr}} = \sqrt{12}\,\mathrm{SD}_{\text{mo}}$ | periods per year = 12 | "variance times 12, SD times root 12" |
| | Expected return (distribution) | $E[R] = \displaystyle\sum_R p_R \, R$ | $p_R$ probability of return $R$ | "Probabilities are the weights" |
| | Variance (distribution) | $\mathrm{Var}(R) = \displaystyle\sum_R p_R\,(R - E[R])^2$ | no $T-1$ here | "… and there is no toll" (no $T-1$) |
| 11.6 | 95% prediction interval | $\bar{R} \pm 2 \times \mathrm{SD}(R)$ | ≈ 95% of yearly outcomes; ±1 SD ≈ two-thirds | "Two SDs cover 95" |
| | Standard error of the average | $\mathrm{SE} = \dfrac{\mathrm{SD}(R)}{\sqrt{T}}$ | accuracy of $\bar{R}$ as an estimate of $E[R]$ | "SD for one year, SE for the average" |
| | 95% confidence interval for $E[R]$ | $\bar{R} \pm 2 \times \mathrm{SE}$ | | two SEs around the average |
| | Volatility of $N$ independent, identical risks (type I) | $\mathrm{SD}(R_P) = \dfrac{\mathrm{SD}(R_i)}{\sqrt{N}}$ | equal weights; expected return unchanged | "Ten stocks, a third of the risk"; "I shrinks" |
| | Volatility of $N$ perfectly common risks (type S) | $\mathrm{SD}(R_P) = \mathrm{SD}(R_i)$ | no reduction at all | "S stays" |
| | Risk premium | $E[R_i] - r_f$ | reward for **systematic** risk only | "No pay for risk you can throw away" |

## Historical numbers worth remembering (1926–2021, US)

| | Average return | Volatility | Excess return over T-bills (book term) | Compound annual return (book term) | \$100 became |
|---|---|---|---|---|---|
| Small stocks | 18.6% | 38.6% | 15.3% | 12.78% | ≈ \$10.3 million |
| S&P 500 | 12.2% | 19.7% | 8.9% | 10.35% | ≈ \$1.27 million |
| Corporate bonds | 6.2% | 6.3% | 2.9% | 6.00% | ≈ \$26,900 |
| Treasury bills | 3.3% | 3.1% | 0.0% | 3.2% | ≈ \$2,150 |

Ranking by return = ranking by volatility. Stocks beat bonds; small stocks beat large stocks. The world portfolio sits between the S&P 500 and corporate bonds (\$100 → ≈ \$417,000); the CPI ended at ≈ \$1,560. The excess-return and compound-return columns are the book's (may not be on the slides).

<div class="memo">

**"Smaller is scarier, corporates calmer, T-bills tame."** Small stocks > large stocks (S&P 500) > corporate bonds > Treasury bills, in average return AND in volatility. And "12 on average, 10 in your pocket": the S&P 500's 12.2% is the arithmetic average, about 10% the geometric.

</div>

## Vocabulary

| Term | One-line meaning |
|---|---|
| **Risk** | The uncertainty surrounding future investment returns, including the possibility of losses (slide 2); the chance the return differs from what you expected. |
| **Return** | Gain or loss on an investment over a period, as a percentage of the amount invested. |
| **Realized return** | The return that actually occurred over a past period. |
| **Dividend yield** | Dividend received divided by the starting price. |
| **Capital gain (yield / rate)** | Price change divided by the starting price. |
| **Expected return** $E[R]$ | Probability-weighted average of the possible returns; the centre of the distribution. |
| **Average annual return** $\bar{R}$ | Arithmetic mean of the yearly realized returns; the historical estimate of the expected return. |
| **Geometric average return** | Constant yearly return that would produce the same ending value as the actual sequence. The book calls it the **compound annual return** (the sibling text also says CAGR): the return that, compounded every year, turns the starting value into the ending value; it is what mutual funds report for past performance (book term; may not be on the slides). |
| **Probability distribution** | The list of possible returns with the probability of each. |
| **Empirical distribution** | The histogram of *historical* returns (how many years fell in each range, as in the book's Figure 11.2); it plays the role of the probability distribution when we estimate from data (the name is the sibling text's; may not be on the slides). |
| **Variance** $\mathrm{Var}(R)$ | Average squared deviation from the mean; a measure of spread (units: %²). |
| **Standard deviation** $\mathrm{SD}(R)$ | Square root of the variance; same units as returns. |
| **Volatility** | Finance's word for the standard deviation of returns. |
| **Normal distribution** | A symmetric, bell-shaped distribution completely described by its average and standard deviation; about two-thirds of outcomes within 1 SD, about 95% within 2 SD. |
| **95% prediction interval** | Range $\bar{R} \pm 2\,\mathrm{SD}$ in which next period's return will lie with 95% confidence. |
| **Standard error** | Standard deviation of the estimated average around the true expected return: $\mathrm{SD}/\sqrt{T}$ when yearly returns are independent and identically distributed (IID) (sibling-book term; not in the course chapter). |
| **95% confidence interval (for the expected return)** | $\bar{R} \pm 2 \times \mathrm{SE}$: the range that contains the true expected return about 95% of the time (sibling-book term; the mock exam uses the same words for the ± 2 SD prediction interval, so read the question). |
| **Risk aversion** | Investors prefer a safe future payment to an uncertain one with the same expected amount; so they demand a higher return for larger fluctuations. |
| **Risk premium** | Expected return minus the risk-free rate; compensation for bearing (systematic) risk. |
| **Excess return** | The average return of an investment minus the average return of a risk-free investment (T-bills) over the same period; it measures the average risk premium investors earned (sibling-book term; the course book computes it, 3.1% − 2.0% = 1.1% for 2005–2009, without naming it). |
| **Risk-free rate** $r_f$ | Return on a default-free government security (T-bill). |
| **Risk–return trade-off** | Historically, portfolios with higher volatility earned higher average returns. |
| **Common risk** | Risk that is linked (perfectly correlated) across outcomes: every asset is hit at the same time (the earthquake). Not diversified in a large portfolio. |
| **Independent risk** | Risks that bear no relation to each other: knowing one outcome gives no information about another (the theft). Diversified in a large portfolio. (Sibling-book nuance: independent risks are always uncorrelated, but uncorrelated risks need not be independent.) |
| **Systematic / market / undiversifiable risk** | Fluctuations in a stock's return due to market-wide news (interest rates, inflation, recession, geopolitics), which is common risk; cannot be removed by diversification; measured by beta. Diversifiable: no. Requires a risk premium: yes (book Table 11.4). |
| **Unsystematic / firm-specific / idiosyncratic / unique / diversifiable risk** | Fluctuations in a stock's return due to company- or industry-specific news; independent across stocks and removed by holding many assets. Diversifiable: yes. Requires a risk premium: no. |
| **Diversification** | The averaging out of independent risks in a large portfolio; it eliminates independent risk, not common risk. |
| **Portfolio** | A collection of investments held together. |
| **Portfolio weight** $w_i$ | Fraction of the portfolio's value invested in asset $i$. |
| **Type S firm** | Hypothetical firm exposed only to systematic risk; all type S firms move together. |
| **Type I firm** | Hypothetical firm exposed only to independent (unsystematic) risk. The course book calls it a **type U firm**; the mock exam says type I. |
| **No-arbitrage argument** | A premium for diversifiable risk would be bid away by diversified investors, so none can exist in equilibrium. |
| **Beta** $\beta$ | The expected percentage change in a stock's return for a 1% change in the market portfolio's return; the measure of systematic risk, not of total volatility (Chapter 12). |
| **Small stocks / S&P 500 / world portfolio / corporate bonds / Treasury bills** | The five asset classes in Figure 11.1, from most to least volatile. |

## Ten things to be able to say from memory

1. A stock's realized return is its dividend yield plus its capital gain yield, both measured against the price at the **start** of the period.
2. Over several periods, returns **compound**: $1 + R = (1+R_1)(1+R_2)\cdots$; they are not added.
3. The **arithmetic** average is the best estimate of next year's return; the **geometric** average is what you actually earned per year, and it is lower whenever returns vary.
4. Over 1926–2021, small stocks beat the S&P 500, which beat corporate bonds, which beat Treasury bills, in average return **and** in volatility; this tells us investors are **risk averse**.
5. **Volatility** is the standard deviation of returns: deviations from the mean, squared, averaged over $T-1$, square-rooted; it is in the same units as returns, the variance is not.
6. For historical data divide by $T-1$; with a probability distribution the probabilities are the weights and there is no $T-1$.
7. If returns are normal, about 95% fall within two SDs of the average: the **95% prediction interval** is $\bar{R} \pm 2\,\mathrm{SD}$; the accuracy of the average itself is the **standard error** $\mathrm{SD}/\sqrt{T}$.
8. **Common (systematic, market, undiversifiable) risk** hits all firms together and stays in a portfolio; **independent (unsystematic, firm-specific, diversifiable) risk** averages out: with $N$ independent firms, volatility falls to $\mathrm{SD}/\sqrt{N}$.
9. The volatility of an individual stock is higher than that of a well-diversified portfolio, yet among individual stocks there is **no clear relation** between volatility and average return.
10. The **risk premium** of a security depends only on its systematic risk, not on its unsystematic risk: investors can remove diversifiable risk for free, so competition leaves no reward for bearing it.

<div class="tip">

**In the book:** Key Points and Equations, pp. 355–356 (PDF 384–385), **Should read**; Key Terms, pp. 355–356 (PDF 384–385), **Skim**. Full reading plan: [Read in the book](/chapters/ch11-risk-and-return/read-in-the-book).

</div>
