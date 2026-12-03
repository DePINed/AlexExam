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

A nice property: once you hold a value-weighted portfolio, you never have to trade to keep it value-weighted. Prices move, but every holding's value moves in step with its market cap, so the weights adjust by themselves (textbook problem 23: "nothing needs to be done"). The book adds two names for the same idea (book terms; may not be on the slides): a value-weighted portfolio is an **equal-ownership portfolio**, because you own the same fraction of every firm's shares outstanding, and therefore a **passive portfolio**, one that needs no rebalancing in response to price changes. Trading is needed only when a firm issues or buys back shares, or when a firm joins or leaves the portfolio.

<div class="memo">

**Cap, not count: the market weighs firms by value.** Market weight = market cap ÷ total market cap, and market cap = shares outstanding × price. A firm with many cheap shares can be small; a firm with few expensive shares can be large. And because your holding and the firm's cap rise and fall together, a value-weighted portfolio needs no rebalancing: "nothing needs to be done".

</div>

### Market proxies

Nobody can observe the true market portfolio of all assets, so in practice we use a **market proxy**: a portfolio whose return is believed to track the true market portfolio closely, in practice a broad, value-weighted stock index. In the United States that is usually the **S&P 500** (500 of the largest U.S. companies, value-weighted, published since 1923; the textbook's Figure 12.5 makes the point that these 500 are a small fraction of the roughly 7,000 U.S. public firms yet more than 70% of their total market capitalisation; the newer sibling edition puts it at about 80% of some 4,000). Other examples: the Wilshire 5000 (nearly all U.S. stocks; its returns track the S&P 500 almost perfectly), or for a European exam setting the broad national index. Whenever a question says "the market", read "the S&P 500 (or similar index)".

Two book details that make good distractors (book terms; may not be on the slides). First, the Dow Jones Industrial Average, the most familiar U.S. index (published since 1884), does *not* represent the whole market: it holds only 30 large stocks and, the sibling edition adds, is **price-weighted** (an equal number of shares of each stock, so a high-priced share counts for more), not value-weighted. Second, an investor can hold the proxy cheaply through an **index fund**, a fund that invests to match a particular index (the textbook's box on Vanguard's S&P 500 Index Fund: "why not own the haystack?"), or an **exchange-traded fund (ETF)**, which trades on an exchange like a single share but owns the whole index portfolio (SPY tracks the S&P 500).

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
| $\beta = 1$ | Moves one-for-one with the market: average systematic risk. The market portfolio itself has $\beta = 1$ (plot the market against itself: a line of slope 1 with no scatter). | A broad index fund; Microsoft in the textbook's table (1.0) |
| $\beta > 1$ | Amplifies market moves: when the market rises 1%, the stock tends to rise more than 1% (and falls more in downturns). High systematic risk. | **Cyclical stocks**: computer hardware, luxury and leisure goods, car makers, airlines; demand for their products rises and falls with the business cycle |
| $0 < \beta < 1$ | Moves with the market but less than one-for-one. Low systematic risk. | **Defensive stocks**: utilities, packaged food, beverages, pharmaceuticals, personal and household products, whose demand barely depends on the economy |
| $\beta = 0$ | No systematic risk: its return does not move with the market. The risk-free return is known in advance, so it has no volatility and hence no correlation with the market. | Risk-free Treasury bills ($\beta = 0$ exactly); a stock whose risk is purely firm-specific |
| $\beta < 0$ | Moves *against* the market: tends to go up when the market falls. Acts as "recession insurance". | Rare. The textbook's description: firms whose goods or services are in greater demand in a recession than in a boom; its example is a hypothetical "bankruptcy auction services" firm with $\beta = -0.30$. Gold is often *said* to be one, but the sibling edition's beta table gives a gold ETF a small positive beta (0.18). |

*Study tip: cover the right-hand column and name one industry or asset for each row from memory; then cover the left column and give the beta range for each example.*

The textbook's Table 12.4 gives industry average betas with one company each (book figures; may not be on the slides): personal and household products 0.4 (Procter & Gamble 0.5), beverages 0.4 (Coca-Cola 0.5), restaurants 0.4 (but Starbucks 1.2), food processing 0.6 (Campbell Soup 0.3), electric utilities 0.7, major drugs 0.9 (Pfizer 0.7), software 1.0 (Microsoft 1.0), computer hardware 1.2 (Hewlett-Packard 1.2), semiconductors 1.3 (Intel 1.0), autos 1.3 (Ford 2.1), recreational products 1.3 (Harley-Davidson 2.2), apparel 0.8 (but Abercrombie & Fitch 1.7). Two things the book wants you to notice: the average stock has a beta of about 1, and betas vary *within* an industry because each firm's strategy and focus differ (Abercrombie against the apparel average). The newer sibling edition's table (weekly data, 2017–2022) tells the same story: Hormel 0.16, Walmart 0.41, Pfizer 0.67, Coca-Cola 0.83, Microsoft 0.93, Apple 1.06, Mastercard 1.18, Southwest Airlines 1.25, General Motors 1.49, Tesla 1.70, United Airlines 1.97. (The slides' Example 12.8 uses Pfizer 0.7 and Mastercard 1.2; the older edition pairs Pfizer with Google at 0.9.)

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

In the book's notation the fitted line is the **linear regression** $R_i - r_f = \alpha_i + \beta_i\,(R_{Mkt} - r_f) + \varepsilon_i$ (book formula; may not be on the slides): $\beta_i$ is the slope, $\varepsilon_i$ is the **error (residual) term**, zero on average, which is the firm-specific, diversifiable risk, and the intercept $\alpha_i$ is the stock's **alpha**, the distance of its average return above or below the security market line. Under the CAPM, alpha should be about zero.

Data sources typically estimate beta from two to five years of weekly or monthly returns (most use five years of monthly returns), with the S&P 500 as the market, and different websites use different windows, so they quote different betas for the same stock. The textbook's own regression is Apple against the S&P 500 over 2008–2012: the slope, and so the beta, is about 1.2. A quoted beta is always an estimate, not a fixed property of the firm: the sibling edition's Callaway Golf example gives a beta of 1.76 with a 95% confidence interval from 1.5 to 2.0, which at a 3% risk-free rate and a 5% market risk premium means a cost of equity anywhere from 10.5% to 13%. Textbook problem 27 (problem 24 in the 3rd edition) makes the same point with Microsoft: estimate its beta in four successive five-year windows (1987–1991 up to 2002–2006) and explain how its exposure to systematic risk changed. Two book statements worth memorising: unlike an average return, a reliable beta can be estimated from just a few years of data (the book's box: with a 20% volatility you would need about 1,600 years of returns to pin a stock's average return down to within ±1%, which is why we do not estimate expected returns directly); and betas tend to remain fairly stable over time, whereas alphas do not persist.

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

A stock can have high volatility and low beta (a small biotech firm whose fate depends on a drug trial: huge firm-specific swings, little to do with the economy). The book's own illustration: over 2017–2022 Pfizer and the connector maker Amphenol had about the same volatility (roughly 25% a year), yet Pfizer's beta was about 0.7 against Amphenol's 1.1, because drug-approval risk is unrelated to the economy while demand for electronics moves with it. The textbook's Example 12.5 asks exactly this: SysCo has volatility 30% and beta 1.2, UniCo volatility 41% and beta 0.6; UniCo has more *total* risk, SysCo more *systematic* risk. (The sibling edition's pair: Disney, volatility 20% and beta 1.29, against Domino's Pizza, volatility 30% and beta 0.62, so Disney has the higher cost of equity.) And a Common Mistake box worth remembering: volatility is in percent and beta is a pure number, so Microsoft's 28% volatility and beta of 1.0 are not comparable figures, and Boston Beer can have a higher volatility (35%) than Microsoft yet a lower beta (0.9). Investors who hold diversified portfolios are not compensated for that firm-specific risk because they can eliminate it for free. Hence the mock-exam line: *the risk premium of a security is determined by its systematic risk and does not depend on its unsystematic (diversifiable) risk.*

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

<div class="tip">

**In the book:** §12.3 Measuring Systematic Risk, pp. 375–382 (PDF 404–411), **Must read** (its Stock Market Indexes subsection, pp. 376–377, is **Should read**; skip the Using Excel box on p. 382); §12.4 The CAPM and Portfolios, for Eq. 12.7 (portfolio beta), p. 387 (PDF 416), **Must read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
