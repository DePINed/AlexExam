# Practice: calculations

Fourteen problems modelled on module-guide problems 1–7, 9, 12–16, 18 and 25 and on the mock exams, with new numbers. Work each one on paper before opening the solution. Order is easy to hard. Intermediate results to 4 decimals, final answers to 2 decimals or as a percentage.

## Which formula? Read the question's clue words

Before you compute anything, find the clue in the question, name the formula, and write its first line. Every calculation in this chapter is one of these.

| Clue words in the question | Formula to reach for | First line to write on paper |
|---|---|---|
| "bought at … paid a dividend of … sold at …", "return on the investment" | Realized return, Eq. 11.1 | $R = (Div + P_1 - P_0)/P_0$ |
| "dividend yield", "capital gain (yield)", "split the return" | The two pieces of Eq. 11.1 | $Div/P_0$ and $(P_1 - P_0)/P_0$; check they add to $R$ |
| "what price … to earn a return of X%", "most you should pay" | Eq. 11.1 solved for a price | $P_1 = P_0(1+R) - Div$ or $P_0 = (Div + P_1)/(1+R)$ |
| "… shares of A at … and … shares of B at …", "return on your portfolio" | Portfolio return | $V_{\text{start}} = \sum(\text{shares} \times \text{price})$, then $V_{\text{end}}/V_{\text{start}} - 1$ |
| a table of quarterly prices and dividends, "return for the year" | Compound the period returns, Eq. 11.2 | $1 + R = (1+R_1)(1+R_2)(1+R_3)(1+R_4)$ |
| the same table, then "what was your dividend yield, what was your capital gain (for the year)?" | The two pieces over the whole year | $\sum Div / P_{\text{start}}$ and $(P_{\text{end}} - P_{\text{start}})/P_{\text{start}}$ |
| a list of past yearly returns, "average", "variance", "standard deviation", "from this sample" | Eq. 11.3 to 11.5 with $T-1$ | $\bar{R} = \frac{1}{T}\sum R_t$, then the deviation table |
| "arithmetic and geometric average", "what did €100 grow to", "actually earned per year" | Arithmetic average and the formula-sheet geometric average | $\prod(1+R_t)$, then $[\;]^{1/T} - 1$ |
| "monthly returns", "monthly variance / standard deviation", "annualise" | Same formulas on the monthly data, then ×12 (mean, variance) and ×√12 (SD) | $\bar{R}_{\text{mo}}$, $\mathrm{Var}_{\text{mo}}$, then $12\bar{R}_{\text{mo}}$, $\sqrt{12}\,\mathrm{SD}_{\text{mo}}$ |
| "X% probability of a return of …", "type S / type I firms" | Probability-weighted $E[R]$ and $\mathrm{Var}(R)$, then the $\sqrt{N}$ rule | $E[R] = \sum p_R R$; type I: $\mathrm{SD}/\sqrt{N}$; type S: unchanged |
| "95% prediction (confidence) interval for next year", "95% confident of not losing more than …" | Eq. 11.6 | $\bar{R} \pm 2 \times \mathrm{SD}$; compare the lower limit with the loss limit |
| "how accurate is the estimate of the expected return", "… years of data", "standard error" | Standard error | $\mathrm{SE} = \mathrm{SD}/\sqrt{T}$, then $\bar{R} \pm 2 \times \mathrm{SE}$ |
| "N independent loans of … each versus one loan of …", "which bank" | Expected payoff and $\sqrt{N}$ scaling of independent risks | one loan: $\mathrm{SD} = L\sqrt{p(1-p)}$; $N$ loans: $\sqrt{N} \times$ that |
| two stocks' yearly returns and "a portfolio with 50% in each" | Build the portfolio's return year by year, then Eq. 11.3 to 11.5 | $R_{P,t} = 0.5 R_{A,t} + 0.5 R_{B,t}$ for every year |

<div class="question">

**Question 1 (realized return and its two parts; problems 1–2).** One year ago you bought a share for €42. Today it paid a dividend of €1.20 and you sold it for €45.30. What was your realized return? How much of it was dividend yield and how much capital gain yield?

<details class="solution"><summary>Show solution</summary>

**Plan.** The question gives a purchase price, a dividend and a sale price and asks for the return, so this is the total-return formula, Eq. 11.1, with $P_t = 42$, $Div_{t+1} = 1.20$, $P_{t+1} = 45.30$; then split it into the two yields.

**Execute.**

$$R = \frac{1.20 + 45.30 - 42}{42} = \frac{4.50}{42} = 0.1071 = 10.71\%$$

Dividend yield $= 1.20/42 = 0.0286 = 2.86\%$. Capital gain yield $= (45.30 - 42)/42 = 3.30/42 = 0.0786 = 7.86\%$. Check: $2.86\% + 7.86\% = 10.71\%$ (rounding).

**Evaluate.** About three-quarters of the return came from the price rising, one quarter from the dividend.

</details>
</div>

<div class="question">

**Question 2 (a capital loss; problem 3).** Same purchase as Question 1 (€42, dividend €1.20), but the share is sold for €39.50. (a) What is the capital gain yield now, and why did it change? (b) What is the dividend yield, and why did it not change? (c) Total return?

<details class="solution"><summary>Show solution</summary>

**Plan.** Same clue words as Question 1 (purchase price, dividend, sale price), so it is Eq. 11.1 again; only the sale price changed, so recompute only the piece that depends on it.

**Execute.** (a) Capital gain yield $= (39.50 - 42)/42 = -2.50/42 = -0.0595 = -5.95\%$. It changed because the end price changed. (b) Dividend yield $= 1.20/42 = 2.86\%$, unchanged: the dividend and the purchase price are the same. (c) Total $= (1.20 + 39.50 - 42)/42 = -1.30/42 = -0.0310 = -3.10\%$; from the rounded parts, $2.86\% - 5.95\% = -3.09\%$ (rounding).

**Evaluate.** The dividend softened the loss but did not cover it; the realized return is negative.

</details>
</div>

<div class="question">

**Question 3 (solve for a price; problems 5–6).** (a) You just bought a share for €36. It will pay a €0.90 dividend in one year. What must the price be immediately after that dividend for your return to be 12%? (b) A different stock will pay a dividend of €1.50 in one year and you expect it to sell for €64 right after. If you require 9%, what is the most you should pay today?

<details class="solution"><summary>Show solution</summary>

**Plan.** "What must the price be to earn 12%" and "the most you should pay" are the clues for Eq. 11.1 solved for a price: $P_1 = P_0(1+R) - Div$ in (a), $P_0 = (Div + P_1)/(1+R)$ in (b).

**Execute.** (a) $0.12 = (0.90 + P_1 - 36)/36 \Rightarrow 0.90 + P_1 - 36 = 4.32 \Rightarrow P_1 = 36 + 4.32 - 0.90 = 39.42$. Shortcut: $36 \times 1.12 - 0.90 = 40.32 - 0.90 = €39.42$.

(b) $0.09 = (1.50 + 64 - P_0)/P_0 \Rightarrow 1.09\,P_0 = 65.50 \Rightarrow P_0 = 65.50/1.09 = €60.09$.

**Evaluate.** (a) The price must rise by 9.5% because the dividend only supplies 2.5 percentage points of the 12%. (b) Paying more than €60.09 would lock in a return below 9%.

</details>
</div>

<div class="question">

**Question 4 (portfolio return; problem 4 and the mock's "HOG and YHOO").** You buy 150 shares of Alpha at \$24 and 80 shares of Beta at \$45. A month later Alpha is \$27 and Beta is \$42. (a) What are the portfolio weights at purchase? (b) What is the return on your portfolio? Show both methods.

<details class="solution"><summary>Show solution</summary>

**Plan.** "… shares of Alpha at … and … shares of Beta at …, return on your portfolio" is the portfolio-return clue. Weights = value of each holding / total value. Portfolio return = weighted average of returns, or ending value / starting value − 1.

**Execute.** (a) Alpha $150 \times 24 = \$3{,}600$; Beta $80 \times 45 = \$3{,}600$; total $\$7{,}200$. Weights $0.50$ and $0.50$.

(b) Returns: Alpha $(27 - 24)/24 = 0.1250$; Beta $(42 - 45)/45 = -0.0667$. Portfolio $= 0.5(0.1250) + 0.5(-0.0667) = 0.0625 - 0.0333 = 0.0292 = 2.92\%$.

By values: ending $150 \times 27 + 80 \times 42 = 4{,}050 + 3{,}360 = \$7{,}410$; $7410/7200 - 1 = 0.0292 = 2.92\%$. ✓

**Evaluate.** Equal dollar amounts, so the portfolio return is simply the plain average of +12.5% and −6.67%.

</details>
</div>

<div class="question">

**Question 5 (compounding quarterly returns; problems 7, 13, 15).** All prices are after the dividend has been paid.

| Date | Price | Dividend |
|---|---|---|
| 1 Jan | \$30.00 | |
| 31 Mar | \$31.20 | \$0.30 |
| 30 Jun | \$30.00 | \$0.30 |
| 30 Sep | \$32.10 | \$0.40 |
| 31 Dec | \$33.00 | \$0.40 |

(a) Compute the realized return for each quarter. (b) What is the realized return for the year? (c) What would you get by simply adding the four quarterly returns, and why is that not the answer?

<details class="solution"><summary>Show solution</summary>

**Plan.** A table of quarterly prices and dividends with "return for the year" means: Eq. 11.1 per quarter with the start-of-quarter price as denominator, then Eq. 11.2 to compound.

**Execute.** (a)

| Quarter | Calculation | $R$ | $1 + R$ |
|---|---|---|---|
| Q1 | $(0.30 + 31.20 - 30.00)/30.00 = 1.50/30.00$ | 0.0500 | 1.0500 |
| Q2 | $(0.30 + 30.00 - 31.20)/31.20 = -0.90/31.20$ | −0.0288 | 0.9712 |
| Q3 | $(0.40 + 32.10 - 30.00)/30.00 = 2.50/30.00$ | 0.0833 | 1.0833 |
| Q4 | $(0.40 + 33.00 - 32.10)/32.10 = 1.30/32.10$ | 0.0405 | 1.0405 |

(b) $1 + R = 1.0500 \times 0.9712 \times 1.0833 \times 1.0405 = 1.1494$, so $R = 14.94\%$.

(c) Adding: $0.0500 - 0.0288 + 0.0833 + 0.0405 = 0.1450 = 14.50\%$. Lower, because adding ignores that each quarter's gain (including reinvested dividends) earns the following quarters' returns.

**Evaluate.** A \$30 share that ends at \$33 and paid \$1.40 in dividends returned 14.94%, not the naive $(1.40 + 3)/30 = 14.67\%$ either: the quarterly dividends were reinvested and compounded.

</details>
</div>

<div class="question">

**Question 6 (average, variance, SD from history; problems 9, 18; mock question 20).** A stock's last five annual returns were 6%, −12%, 21%, 9% and 1%. Compute (a) the average annual return, (b) the variance, (c) the standard deviation.

<details class="solution"><summary>Show solution</summary>

**Plan.** A list of past yearly returns and the words "average, variance, standard deviation" call for Eq. 11.3, then Eq. 11.4 with $T - 1 = 4$, then Eq. 11.5.

**Execute.** (a) $\bar{R} = (0.06 - 0.12 + 0.21 + 0.09 + 0.01)/5 = 0.25/5 = 0.05 = 5\%$.

(b)

| $R_t$ | $R_t - \bar{R}$ | $(R_t - \bar{R})^2$ |
|---|---|---|
| 0.06 | 0.01 | 0.0001 |
| −0.12 | −0.17 | 0.0289 |
| 0.21 | 0.16 | 0.0256 |
| 0.09 | 0.04 | 0.0016 |
| 0.01 | −0.04 | 0.0016 |
| | **Sum** | **0.0578** |

$\mathrm{Var}(R) = 0.0578/(5 - 1) = 0.01445$.

(c) $\mathrm{SD}(R) = \sqrt{0.01445} = 0.1202 = 12.02\%$.

**Evaluate.** An average of 5% with a volatility of 12%: in a typical year the return lands somewhere between −7% and +17%, and the −12% year shows it can go further.

</details>
</div>

<div class="question">

**Question 7 (arithmetic vs geometric average, ending value; problems 12, 16).** Six annual returns: 15%, −20%, 30%, 5%, −8%, 12%. (a) Arithmetic average. (b) Geometric average (formula sheet). (c) To what did €100 invested at the start grow? (d) Which average would you use to forecast next year's return?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Arithmetic average, geometric average, what did €100 grow to" is the two-averages clue. (a) Eq. 11.3. (b) Product of $(1 + R_t)$, sixth root, minus 1 (formula sheet). (c) €100 times the product. (d) Theory from lesson 03.

**Execute.** (a) Sum $= 0.15 - 0.20 + 0.30 + 0.05 - 0.08 + 0.12 = 0.34$; $\bar{R} = 0.34/6 = 0.0567 = 5.67\%$.

(b) Product $= 1.15 \times 0.80 \times 1.30 \times 1.05 \times 0.92 \times 1.12 = 1.2940$. Geometric average $= 1.2940^{1/6} - 1 = 1.0439 - 1 = 4.39\%$. (Calculator: $\ln 1.2940 = 0.2578$; $/6 = 0.04297$; $e^{0.04297} = 1.0439$.)

(c) €100 × 1.2940 = **€129.40**. Check: €100 growing at the geometric rate, $100 \times 1.0439^6 = 129.40$ ✓. Growing at the arithmetic rate would give $100 \times 1.0567^6 = 139.20$, which is not what happened.

(d) The **arithmetic** average (5.67%): it is the best estimate of any single year's return. The geometric average (4.39%) describes the realized growth rate over the six years.

**Evaluate.** The two averages differ by 1.3 percentage points because the returns were volatile (−20% and +30% in the sample); the bigger the swings, the bigger the gap.

</details>
</div>

<div class="question">

**Question 8 (expected return and volatility from a distribution; type S vs type I).** Each firm in an economy has a 60% chance of a +25% return and a 40% chance of a −15% return. (a) Compute the expected return and the volatility of one firm. (b) What is the volatility of an equally weighted portfolio of 16 type I firms (independent)? (c) Of 16 type S firms (all move together)? (d) What is the expected return of each portfolio?

<details class="solution"><summary>Show solution</summary>

**Plan.** "60% chance of … 40% chance of …" means a probability distribution, so use the probability-weighted mean and variance; "type I / type S" then calls for the $\sqrt{N}$ rule for independent risks and "no change" for common risks.

**Execute.** (a) $E[R] = 0.6(0.25) + 0.4(-0.15) = 0.15 - 0.06 = 0.09 = 9\%$.

| $p_R$ | $R$ | $R - E[R]$ | $(R - E[R])^2$ | $p_R(R - E[R])^2$ |
|---|---|---|---|---|
| 0.6 | 0.25 | 0.16 | 0.0256 | 0.01536 |
| 0.4 | −0.15 | −0.24 | 0.0576 | 0.02304 |
| | | | **Var** | **0.03840** |

$\mathrm{SD}(R) = \sqrt{0.0384} = 0.1960 = 19.60\%$.

(b) Type I: $\mathrm{SD}(R_P) = 19.60\%/\sqrt{16} = 19.60\%/4 = 4.90\%$.

(c) Type S: $\mathrm{SD}(R_P) = 19.60\%$. The portfolio is +25% or −15% in exactly the states the single firm is.

(d) Both portfolios have $E[R_P] = 9\%$. Averaging changes the spread, never the mean.

**Evaluate.** Same expected return, but the type I portfolio has a quarter of the volatility. Diversification removed independent risk and left common risk untouched; nothing was paid for the removed risk, which is why only systematic risk earns a premium.

</details>
</div>

<div class="question">

**Question 9 (prediction interval and standard error; problems 19–22, mock question 17).** A fund's annual returns over the past 40 years have an average of 9.4% and a standard deviation of 17.8%. (a) Give a 95% prediction interval for next year's return. (b) You cannot tolerate a loss worse than 30% in one year; can you hold the fund and be 95% confident? (c) What is the standard error of the estimated average, and the 95% confidence interval for the fund's expected return?

<details class="solution"><summary>Show solution</summary>

**Plan.** "95% prediction interval for next year" is the Eq. 11.6 clue; "standard error of the estimated average" with "40 years" is the SE clue. (a) Eq. 11.6: $\bar{R} \pm 2\,\mathrm{SD}$. (b) Compare the lower limit with −30%. (c) $\mathrm{SE} = \mathrm{SD}/\sqrt{T}$ and $\bar{R} \pm 2\,\mathrm{SE}$.

**Execute.** (a) $9.4\% - 2(17.8\%) = 9.4\% - 35.6\% = -26.2\%$; $9.4\% + 35.6\% = 45.0\%$. Interval: **−26.2% to +45.0%**.

(b) Yes. The lower limit −26.2% is above −30%, so with 95% confidence the one-year loss will not exceed 30%. (It is not a guarantee: about 2.5% of years fall below the lower limit.)

(c) $\mathrm{SE} = 0.178/\sqrt{40} = 0.178/6.3246 = 0.0281 = 2.81\%$. Confidence interval for $E[R]$: $9.4\% \pm 2(2.81\%) = 9.4\% \pm 5.63\% = 3.77\%$ to $15.03\%$.

**Evaluate.** Next year is wildly uncertain (a 71-point range); the long-run expected return is known to within about ±5.6 points. Even 40 years of data do not pin it down tightly.

</details>
</div>

<div class="question">

**Question 10 (two stocks that offset; problem 25).** Annual returns:

| Year | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Stock A | 3% | 7% | −5% | 4% | −1% | 4% |
| Stock B | 1% | −3% | 9% | 0% | 5% | 0% |

(a) Average return and standard deviation of each stock. (b) Average return and standard deviation of a portfolio with 50% in each. (c) Comment.

<details class="solution"><summary>Show solution</summary>

**Plan.** Two stocks' yearly returns plus "a portfolio with 50% in each" means: Eq. 11.3–11.5 for each stock (divide by $T - 1 = 5$), then build the portfolio's yearly returns as $0.5 R_A + 0.5 R_B$ and repeat.

**Execute.** (a) Stock A: $\bar{R}_A = (3 + 7 - 5 + 4 - 1 + 4)/6 = 12/6 = 2\%$. Deviations (in %): 1, 5, −7, 2, −3, 2; squares (as decimals): 0.0001, 0.0025, 0.0049, 0.0004, 0.0009, 0.0004; sum 0.0092. $\mathrm{Var}_A = 0.0092/5 = 0.00184$; $\mathrm{SD}_A = \sqrt{0.00184} = 0.0429 = 4.29\%$.

Stock B: $\bar{R}_B = (1 - 3 + 9 + 0 + 5 + 0)/6 = 12/6 = 2\%$. Deviations: −1, −5, 7, −2, 3, −2; the same squares, sum 0.0092. $\mathrm{SD}_B = 4.29\%$.

(b) Portfolio returns year by year: $0.5(3) + 0.5(1) = 2\%$; $0.5(7) + 0.5(-3) = 2\%$; $0.5(-5) + 0.5(9) = 2\%$; $2\%$; $2\%$; $2\%$. Average $= 2\%$; every deviation is 0, so $\mathrm{Var}_P = 0$ and $\mathrm{SD}_P = 0\%$.

(c) The portfolio has the **same expected return** as either stock (2%) but **zero risk**. B's deviations are exactly the negatives of A's (they are perfectly negatively correlated), so combining them cancels all the fluctuation.

**Evaluate.** This is diversification in its purest form. Real stocks are not perfectly offsetting, so real portfolios keep some risk, but the direction of the effect is the same: as long as stocks do not move identically, some risk averages out.

</details>
</div>

<div class="question">

**Question 11 (the two banks; critical-thinking question 6, problem 23).** Bank A makes 50 independent loans of €2 million each. Bank B makes one loan of €100 million. Each loan is repaid in full with probability 96% and pays nothing with probability 4%. (a) Expected payoff of each bank's loan book. (b) Standard deviation of each bank's payoff. (c) Which bank would a risk-averse investor prefer, and which type of risk differs between them?

<details class="solution"><summary>Show solution</summary>

**Plan.** "50 independent loans versus one loan, which bank" is the two-banks clue: expected payoff, then the $\sqrt{N}$ scaling of independent risks. (a) Expected payoff = total lent × 0.96. (b) For one loan of size $L$: payoff is $L$ or 0, so $\mathrm{SD} = L\sqrt{p(1-p)}$. Independent loans: variances add, so the SD of the total is $\sqrt{N}$ times one loan's SD.

**Execute.** (a) Both: $€100\text{m} \times 0.96 = €96$ million.

(b) $\sqrt{0.96 \times 0.04} = \sqrt{0.0384} = 0.1960$.
Bank A, one €2m loan: $\mathrm{SD} = 2 \times 0.1960 = €0.3919$m. Fifty independent loans: $\mathrm{SD} = \sqrt{50} \times 0.3919 = 7.0711 \times 0.3919 = €2.77$ million.
Bank B, one €100m loan: $\mathrm{SD} = 100 \times 0.1960 = €19.60$ million.

(c) Bank A. Both banks face the same **systematic** risk (a recession raises every borrower's default probability), but Bank B carries far more **unsystematic** (independent) risk because its outcome hangs on a single borrower. Bank A has diversified that away, cutting the standard deviation by a factor of $\sqrt{50} \approx 7$.

**Evaluate.** Identical expected payoff, one-seventh of the risk: that is the whole case for diversification.

</details>
</div>

<div class="question">

**Question 12 (putting it together: the S&P 500 example with the real book data).** The S&P 500 returned 4.9%, 15.8%, 5.5%, −37.0% and 26.5% in 2005–2009. (a) Compute the average, variance and volatility. (b) Give the 95% prediction interval for 2010. (c) Compute the geometric average and the value at the end of 2009 of \$1,000 invested at the start of 2005. (d) In one sentence each: why is the arithmetic average much higher than the geometric average here, and why is the volatility an incomplete description of the risk an investor in a single stock in the index would face?

<details class="solution"><summary>Show solution</summary>

**Plan.** The clues arrive in sequence: a list of yearly returns (Eq. 11.3 to 11.5), "95% prediction interval" (Eq. 11.6), "geometric average and the value of \$1,000" (product of the growth factors), then theory from lessons 03 and 05.

**Execute.** (a) $\bar{R} = 0.157/5 = 0.0314 = 3.1\%$. Squared deviations: 0.000310, 0.016028, 0.000557, 0.161122, 0.054569; sum 0.232585. $\mathrm{Var} = 0.232585/4 = 0.0581$; $\mathrm{SD} = \sqrt{0.0581} = 0.2411 = 24.1\%$.

(b) $3.1\% \pm 2(24.1\%) = -45.1\%$ to $+51.3\%$.

(c) Product $= 1.049 \times 1.158 \times 1.055 \times 0.630 \times 1.265 = 1.0213$. Geometric average $= 1.0213^{1/5} - 1 = 0.0042 = 0.42\%$. $\$1{,}000 \times 1.0213 = \$1{,}021.33$.

(d) The −37% year: the arithmetic average (3.1%) treats it like any other deviation, whereas the geometric average (0.4%) reflects that losing 37% needs a 59% gain to recover, and the money ended almost where it started. The 24.1% is the volatility of a 500-stock *portfolio*, that is, almost pure systematic risk; a single stock in the index has that plus its own firm-specific volatility, so it is more volatile, but the extra part earns no premium because a diversified investor can remove it.

**Evaluate.** Five years that averaged a positive return on paper produced almost no actual growth. Volatility is costly in realized terms, and only the part you cannot diversify is rewarded.

</details>
</div>

<div class="question">

**Question 13 (dividend yield and capital gain over a year with several dividends; problems 13–14).** All prices are after the dividend has been paid.

| Date | Price | Dividend |
|---|---|---|
| 1 Jan | €25.00 | |
| 31 Mar | €26.20 | €0.15 |
| 30 Jun | €24.80 | €0.15 |
| 30 Sep | €27.10 | €0.15 |
| 31 Dec | €28.50 | €0.15 |

(a) What was your realized return for the year? (b) What was your dividend yield for the year? (c) What was your capital gain yield? (d) Why do (b) and (c) not add up exactly to (a)?

<details class="solution"><summary>Show solution</summary>

**Plan.** A table of prices and dividends with "return for the year" is the compounding clue (Eq. 11.1 per quarter, then Eq. 11.2). "Dividend yield for the year" and "capital gain" over the year are the two pieces measured over the whole year: all dividends over the starting price, and the price change over the starting price.

**Execute.** (a) Quarterly returns: $(0.15 + 26.20 - 25.00)/25.00 = 0.0540$; $(0.15 + 24.80 - 26.20)/26.20 = -0.0477$; $(0.15 + 27.10 - 24.80)/24.80 = 0.0988$; $(0.15 + 28.50 - 27.10)/27.10 = 0.0572$. Compound: $(1.0540)(0.9523)(1.0988)(1.0572) - 1 = 1.1660 - 1 = 16.60\%$.

(b) Dividend yield $= (4 \times 0.15)/25.00 = 0.60/25.00 = 2.40\%$.

(c) Capital gain yield $= (28.50 - 25.00)/25.00 = 3.50/25.00 = 14.00\%$.

(d) $2.40\% + 14.00\% = 16.40\%$, a little below the 16.60% in (a): the dividends were reinvested in the stock when received and earned the later quarters' returns too. The gap is small because the dividends are small.

**Evaluate.** Most of the year's return was price appreciation (14 of about 16.5 points). Quote the compounded figure as "the realized return" and the two yields as its approximate split.

</details>
</div>

<div class="question">

**Question 14 (monthly returns and annualising; problem 16).** A stock's last five monthly returns were 2.0%, −1.5%, 3.2%, 0.4% and −0.8%. (a) Arithmetic average monthly return. (b) Geometric average monthly return. (c) Monthly variance. (d) Monthly standard deviation. (e) Convert the average and the standard deviation to annual figures.

<details class="solution"><summary>Show solution</summary>

**Plan.** "Monthly returns" with "average, geometric average, variance, standard deviation" means the usual formulas on the five monthly numbers (divide the variance by $T - 1 = 4$), then annualise with the book's footnote rule: mean and variance × 12, standard deviation × $\sqrt{12}$.

**Execute.** (a) $\bar{R} = (0.020 - 0.015 + 0.032 + 0.004 - 0.008)/5 = 0.033/5 = 0.0066 = 0.66\%$ per month.

(b) Product $= (1.020)(0.985)(1.032)(1.004)(0.992) = 1.0327$; geometric average $= 1.0327^{1/5} - 1 = 0.0065 = 0.65\%$ per month (just below the arithmetic average, as always).

(c) Deviations: 0.0134, −0.0216, 0.0254, −0.0026, −0.0146. Squares: 0.00017956, 0.00046656, 0.00064516, 0.00000676, 0.00021316; sum 0.0015112. $\mathrm{Var} = 0.0015112/4 = 0.0003778$.

(d) $\mathrm{SD} = \sqrt{0.0003778} = 0.0194 = 1.94\%$ per month.

(e) Annual average $= 12 \times 0.66\% = 7.92\%$. Annual variance $= 12 \times 0.0003778 = 0.004534$; annual SD $= \sqrt{12} \times 1.94\% = 3.4641 \times 1.94\% = 6.73\%$ (check: $\sqrt{0.004534} = 6.73\%$ ✓).

**Evaluate.** A monthly SD of about 2% is an annual volatility of about 7%: multiply the SD by $\sqrt{12} \approx 3.46$, never by 12 (that is the variance's factor).

</details>
</div>
