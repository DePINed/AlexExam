# The market portfolio and beta: measuring systematic risk

Lesson 03 ended with a key fact: in a large portfolio only the common, market-wide risk survives. Investors who can diversify therefore care about how much *market* risk each stock adds, not about its total volatility. This lesson defines the benchmark for market risk (the market portfolio) and the number that measures a stock's exposure to it (beta).

## 1. The market portfolio

The **market portfolio** is the portfolio of *all* risky securities in the market, each held in proportion to its total market value. It is the ultimate diversified portfolio: all firm-specific risk has been averaged out, so its movements *are* the systematic risk.

Because it holds each security in proportion to its value, the market portfolio is a **value-weighted portfolio**. The weight of each stock is its market capitalisation divided by the total:

$$
\text{Market capitalisation}_i = \text{Number of shares outstanding}_i \times \text{Price per share}_i,
\qquad
w_i = \frac{\text{Market cap}_i}{\sum_j \text{Market cap}_j}
$$

A nice property: once you hold a value-weighted portfolio, you never have to trade to keep it value-weighted. Prices move, but every holding's value moves in step with its market cap, so the weights adjust by themselves (textbook problem 23: "nothing needs to be done").

<div class="memo">

**Cap, not count: the market weighs firms by value.** Market weight = market cap ÷ total market cap, and market cap = shares outstanding × price. A firm with many cheap shares can be small; a firm with few expensive shares can be large. And because your holding and the firm's cap rise and fall together, a value-weighted portfolio needs no rebalancing: "nothing needs to be done".

</div>

### Market proxies

Nobody can observe the true market portfolio of all assets, so in practice we use a **market proxy**: a broad, value-weighted stock index. In the United States that is usually the **S&P 500** (500 large U.S. companies, value-weighted). Other examples: the Wilshire 5000 (nearly all U.S. stocks), or for a European exam setting the broad national index. Whenever a question says "the market", read "the S&P 500 (or similar index)".

<div class="key">

**Worked example (textbook problem 20): building the market portfolio.** Five stocks:

| Stock | Price | Shares (millions) | Market cap (\$ millions) | Weight |
|---|---|---|---|---|
| A | 10 | 10 | 100 | $100/1{,}314 = 7.61\%$ |
| B | 12 | 20 | 240 | $18.26\%$ |
| C | 3 | 8 | 24 | $1.83\%$ |
| D | 1 | 50 | 50 | $3.81\%$ |
| E | 20 | 45 | 900 | $68.49\%$ |
| Total | | | **1,314** | 100% |

Stock E is 68.49% of the market even though stock D has more shares: weight follows *value*. If you had \$500,000 to invest in a value-weighted portfolio of these five, you would put $0.6849 \times 500{,}000 = \$342{,}450$ into E, and so on (textbook problem 21 is exactly this: weights × money to invest).

</div>

## 2. Beta: the sensitivity of a stock to the market

The **beta** ($\beta$) of a security is the expected percentage change in its return for a 1% change in the return of the market portfolio. In words: beta measures the sensitivity of a security (or portfolio) to fluctuations in the market, and it is how we measure **systematic risk** (Critical Thinking question 4).

Before the definitions, look at what a beta *is*: a slope. Each dot below is one month; drag the slider and watch the fitted line tilt.

<div data-diagram="beta"></div>

A steeper line means the stock moves more for every 1% the market moves, which is more systematic risk; the dots scattered around the line are the firm-specific part that beta ignores.

<div class="memo">

**Beta is how much it Bends with the market.** $\beta = \rho \times \sigma_i/\sigma_m = \mathrm{Cov}(R_i,R_m)/\mathrm{Var}(R_m)$; the slope of stock return on market return. The market is the yardstick: $\beta = 1$; T-bills $\beta = 0$; food and utilities below 1, tech, luxury and airlines above 1.

</div>

Examples of how to read a beta:

| Beta | Meaning | Typical examples |
|---|---|---|
| $\beta = 1$ | Moves one-for-one with the market: average systematic risk. The market portfolio itself has $\beta = 1$. | A broad index fund |
| $\beta > 1$ | Amplifies market moves: when the market rises 1%, the stock tends to rise more than 1% (and falls more in downturns). High systematic risk. | Technology, luxury goods, airlines, cyclical industries |
| $0 < \beta < 1$ | Moves with the market but less than one-for-one. Low systematic risk. | Utilities, food, pharmaceuticals |
| $\beta = 0$ | No systematic risk: its return does not move with the market. | Risk-free Treasury bills ($\beta = 0$ exactly); a stock whose risk is purely firm-specific |
| $\beta < 0$ | Moves *against* the market: tends to go up when the market falls. Acts as "recession insurance". | Gold (sometimes), certain hedging assets. Rare for ordinary stocks. |

*Study tip: cover the right-hand column and name one industry or asset for each row from memory; then cover the left column and give the beta range for each example.*

### "If the market moves x%, the stock moves …"

Beta is a *multiplier*. If the market's (excess) return changes by $y\%$, your best guess for the stock's (excess) return change is $\beta \times y\%$. Conversely, if you are told that a stock moves $x\%$ when the market moves $y\%$, then $\beta = x / y$.

<div class="key">

**Worked example (textbook problem 24).** The market falls by 2% today. Hewlett-Packard has $\beta = 1.2$; Procter & Gamble has $\beta = 0.6$. Best guess for each stock's (excess) return today:

HP: $1.2 \times (-2\%) = -2.4\%$. $\qquad$ P&G: $0.6 \times (-2\%) = -1.2\%$.

Going the other way: a stock that typically gains 3% when the market gains 2% has $\beta = 3/2 = 1.5$.

</div>

## 3. Estimating beta

### (a) From a regression or scatter plot

Plot the stock's excess returns (return minus the risk-free rate) against the market's excess returns, one point per month. Fit the best straight line (in Excel: the `SLOPE` function, or a linear regression). **Beta is the slope of that line.** A slope of 1.4 means the stock's return rises about 1.4% for each 1% rise in the market. The scatter of points around the line is the firm-specific (diversifiable) risk; the line itself captures the systematic part.

Betas are estimated from history and drift over time: the textbook shows the same company's estimated beta changing noticeably from one five-year window to the next. A quoted beta is always an estimate, not a fixed property of the firm.

### (b) From covariance and variance

The regression slope has a closed form:

$$
\beta_i = \frac{\mathrm{Cov}(R_i, R_{Mkt})}{\mathrm{Var}(R_{Mkt})}
= \frac{\mathrm{SD}(R_i)\times\mathrm{Corr}(R_i, R_{Mkt})}{\mathrm{SD}(R_{Mkt})}
$$

Both forms are on your formula sheet. The second one is worth reading as a sentence: beta is the stock's volatility, *scaled by how much of that volatility is common with the market* ($\mathrm{Corr}$), relative to the market's volatility. The sheet even labels the numerator "volatility of $i$ that is common with the market".

<div class="key">

**Worked example.** The covariance between a stock's return and the market return is 0.036; the variance of the market return is 0.03.

$\beta = 0.036 / 0.03 = 1.2$.

Using the correlation form instead: a stock with volatility 30%, market volatility 20%, correlation 0.6:

$\beta = 0.30 \times 0.6 / 0.20 = 0.18/0.20 = 0.90$.

Notice the stock is 1.5 times as volatile as the market, yet its beta is below 1: only 60% of its movement is "in common" with the market.

</div>

## 4. Beta versus volatility

This distinction is tested in theory questions every year.

| | Volatility, $\mathrm{SD}(R)$ | Beta, $\beta$ |
|---|---|---|
| Measures | **Total** risk: systematic + firm-specific | **Systematic** (market, undiversifiable) risk only |
| Units | Percent per year | A pure number (sensitivity) |
| Of the market portfolio | e.g. 15–20% | Exactly 1 |
| Of a risk-free bill | 0 | 0 |
| Determines the risk premium? | **No** | **Yes** |

A stock can have high volatility and low beta (a small biotech firm whose fate depends on a drug trial: huge firm-specific swings, little to do with the economy). Investors who hold diversified portfolios are not compensated for that firm-specific risk because they can eliminate it for free. Hence the mock-exam line: *the risk premium of a security is determined by its systematic risk and does not depend on its unsystematic (diversifiable) risk.*

<div class="memo">

**Volatility is not the price tag; beta is.** For individual stocks there is no clear link between volatility and average return. A wildly volatile stock with a low correlation to the market has a low beta and earns a low risk premium; the wild part is firm-specific, and nobody pays you for risk you can throw away.

</div>

## 5. The beta of a portfolio

Because beta measures only the undiversifiable part of risk, combining stocks does not "diversify away" any of it. The beta of a portfolio is simply the weighted average of the betas of the securities in it:

$$
\beta_P = w_1 \beta_1 + w_2 \beta_2 + \dots + w_n \beta_n \qquad (12.7)
$$

Compare this with volatility, where the portfolio value is *below* the weighted average. Beta has no diversification effect; volatility does.

<div class="memo">

**Beta averages like returns do.** Portfolio beta is always the weighted average of betas (no correlation knob). Returns average, betas average, volatility does not: that one contrast answers a true/false question every year.

</div>

Move the weight slider below between a low-beta utility and a high-beta tech stock and watch the portfolio beta slide between the two.

<div data-diagram="portfolio-beta"></div>

The portfolio beta never leaves the segment between the two stock betas, and it moves in a straight line with the weight: there is no bowing downward as there was for volatility.

<div class="key">

**Worked example (textbook problem 30).** 25% in a stock with $\beta = 1.2$, 25% in a stock with $\beta = 0.6$, 50% in a stock with $\beta = 1.0$.

$\beta_P = 0.25 \times 1.2 + 0.25 \times 0.6 + 0.50 \times 1.0 = 0.30 + 0.15 + 0.50 = 0.95$.

</div>

<div class="tip">

**Exam habit.** When a question mixes the words "volatility", "standard deviation", "correlation" and "beta", stop and sort them: volatility and correlation feed the portfolio-variance formula (lesson 03); beta feeds the CAPM (lesson 05). If the question gives you covariance *with the market* or correlation *with the market* plus the market's volatility, it is asking for a beta.

</div>

<div class="recall">

1. Define beta in one sentence, and write both formulas for it.
2. The covariance of a stock with the market is 0.045 and the market's volatility is 15%. Beta?
3. A stock has volatility 40%, the market 20%, and their correlation is 0.3. Beta? Is the stock riskier than the market "in the way the CAPM prices"?
4. Three stocks: 20% in $\beta = 0.5$, 30% in $\beta = 1.0$, 50% in $\beta = 1.4$. Portfolio beta?
5. Prices in a value-weighted portfolio change. What must you trade to keep it value-weighted?

<details class="solution"><summary>Show answers</summary>

1. The expected % change in a security's (excess) return for a 1% change in the market's (excess) return; the measure of systematic risk. $\beta_i = \mathrm{Cov}(R_i,R_{Mkt})/\mathrm{Var}(R_{Mkt}) = \mathrm{SD}(R_i)\,\mathrm{Corr}(R_i,R_{Mkt})/\mathrm{SD}(R_{Mkt})$.
2. $\mathrm{Var}(R_{Mkt}) = 0.15^2 = 0.0225$; $\beta = 0.045/0.0225 = 2.0$.
3. $\beta = 0.40 \times 0.3/0.20 = 0.60$. No: twice the volatility, but only 0.6 of the market's systematic risk; the rest is firm-specific and earns nothing.
4. $0.2 \times 0.5 + 0.3 \times 1.0 + 0.5 \times 1.4 = 0.10 + 0.30 + 0.70 = 1.10$.
5. Nothing. Each holding's value moves in step with the firm's market cap, so the weights stay value weights.

</details>
</div>
