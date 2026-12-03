# Practice: calculations

Twelve problems modelled on the module-guide set (Chapter 12 problems 1–11, 15, 20, 21, 24, 25) and the mock exam, ordered easy to hard. Numbers have been changed from the book. Work each one fully on paper (Plan → Execute → Evaluate) before opening the solution. Intermediate results are shown to 4 decimals, final answers to 2 decimals.

## Which formula? Read the question's clue words

Every calculation in this chapter announces itself in its wording. Find the clue, name the formula, write the first line. Each solution below starts its Plan with the clue that identified the formula; do the same on paper.

| Clue words in the question | Formula to reach for | First line to write on paper |
|---|---|---|
| "… shares at €… per share … what are the **weights**" | Portfolio weight, Eq. 12.1 | $\text{value}_i = \text{shares} \times \text{price}$; total $= \dots$; $w_i = \text{value}_i/\text{total}$ |
| "x% in A (expected return …), y% in B … **expected return of the portfolio**" | Expected return of a portfolio, Eq. 12.3 | $E[R_P] = w_1 E[R_1] + w_2 E[R_2] + \dots$ |
| "€… in X, 20% in Y, **the rest / the remainder** in Z" | Weights sum to 1, then Eq. 12.3 | $w_Z = 1 - w_X - w_Y$ |
| "prices **rise to / fall to** … **return on your portfolio**, **new weights**" | Portfolio return, Eq. 12.2 or new ÷ old − 1 | Old value $= \dots$; New value $= \dots$; $R_P = \text{new}/\text{old} - 1$ |
| "the **last five years of returns** for two stocks … volatility" | Chapter 11 mean and sample variance first ($\div (T-1)$) | $\overline{R} = \sum R_t / T$; $\mathrm{Var} = \sum (R_t - \overline{R})^2/(T-1)$ |
| "volatility … volatility … **correlation** (or **covariance**) … **volatility / standard deviation of the portfolio**" | Two-stock variance, Eq. 12.4, then square root | $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$ |
| "correlation is **+1 / 0 / −1**" | Eq. 12.4 special cases | $\rho = +1$: $\mathrm{SD} = w_1\sigma_1 + w_2\sigma_2$; $\rho = 0$: no cross term; $\rho = -1$: $\lvert w_1\sigma_1 - w_2\sigma_2 \rvert$ |
| "price and **shares outstanding** of each firm … **market portfolio / value-weighted** … how much in each" | Market cap and value weights | $\text{cap}_i = \text{shares} \times \text{price}$; $w_i = \text{cap}_i / \sum \text{cap}$; amount $= w_i \times$ money |
| "the **market falls/rises by y%** … stock with **beta** …" | Beta as a multiplier | stock move $= \beta \times y\%$ |
| "**covariance with the market** … **market variance / volatility**" | Beta from covariance | $\beta = \mathrm{Cov}(R_i,R_{Mkt})/\mathrm{Var}(R_{Mkt})$, with $\mathrm{Var} = \mathrm{SD}^2$ |
| "volatility of the stock, volatility of the market, **correlation with the market**" | Beta from correlation | $\beta = \sigma_i \,\mathrm{Corr}(R_i,R_{Mkt}) / \sigma_{Mkt}$ |
| "**expected excess return** on the market … excess return on the stock" | CAPM in excess-return form | $E[R_i] - r_f = \beta \times (E[R_{Mkt}] - r_f)$ |
| "**risk-free rate** …, **beta** …, **market risk premium** (or **expected return on the market**) … expected return / **cost of equity**" | CAPM, Eq. 12.6 | $\text{MRP} = E[R_{Mkt}] - r_f$ (if a market *return* is given); $E[R] = r_f + \beta \times \text{MRP}$ |
| "expected to return X% … **what beta is consistent**" / "**what market risk premium** is being used" | CAPM rearranged | $\beta = (E[R] - r_f)/\text{MRP}$ or $\text{MRP} = (E[R] - r_f)/\beta$ |
| "weights … **betas** … portfolio beta / portfolio expected return" | Portfolio beta, Eq. 12.7, then Eq. 12.6 | $\beta_P = w_1\beta_1 + w_2\beta_2 + \dots$ |
| "what **weights give a beta of exactly** …" | Target-beta lever | $x\,\beta_1 + (1-x)\,\beta_2 = \beta_{target}$ |
| "will return X% … **should you buy / fairly priced / above or below the SML**" | CAPM required return, then compare | required $= r_f + \beta \times \text{MRP}$; offered vs required |
| "price went from … to … ; beta … **realised** vs **required** return" | Realised return and CAPM side by side | realised $= (P_1 - P_0 + \text{Div})/P_0$; required $= r_f + \beta \times \text{MRP}$ |

<div class="question">

**Question 1 (weights).** You buy 150 shares of Tidepool Co at €32 per share and 300 shares of Madfish Inc at €12 per share. What are the portfolio weights?

<details class="solution"><summary>Show solution</summary>

**Plan.** The question gives share counts and prices and asks for *weights*, so this is the portfolio-weight formula (Eq. 12.1): weight = value of holding ÷ total value, with value = shares × price.

**Execute.**
Tidepool: $150 \times 32 = €4{,}800$. Madfish: $300 \times 12 = €3{,}600$. Total: $€8{,}400$.
$w_{Tidepool} = 4{,}800/8{,}400 = 0.5714 = 57.14\%$.
$w_{Madfish} = 3{,}600/8{,}400 = 0.4286 = 42.86\%$. Check: $0.5714 + 0.4286 = 1$.

**Evaluate.** You hold twice as many Madfish shares, but Tidepool has the bigger weight: weights follow money, not share counts.

</details>
</div>

<div class="question">

**Question 2 (expected return, weights given).** A portfolio is 65% invested in stock A (expected return 14%) and 35% in stock B (expected return 9%). What is the portfolio's expected return?

<details class="solution"><summary>Show solution</summary>

**Plan.** The question gives weights and expected returns and asks for the portfolio's *expected return*, so this is Eq. 12.3: the weighted average of the expected returns.

**Execute.** $E[R_P] = 0.65 \times 14\% + 0.35 \times 9\% = 9.10\% + 3.15\% = 12.25\%$.

**Evaluate.** Closer to A's 14% because 65% of the money is in A.

</details>
</div>

<div class="question">

**Question 3 (expected return, weights from shares and prices).** Your retirement portfolio holds 250 shares of an S&P 500 fund at \$140 and 150 shares of a bond fund at \$90. You expect the stock fund to return 12% next year and the bond fund 7%. What is the expected return of the portfolio?

<details class="solution"><summary>Show solution</summary>

**Plan.** Shares, prices and expected returns, asking for the portfolio's expected return: first build the weights from values (Eq. 12.1), then apply Eq. 12.3.

**Execute.**
Stock fund: $250 \times 140 = \$35{,}000$. Bond fund: $150 \times 90 = \$13{,}500$. Total: $\$48{,}500$.
$w_S = 35{,}000/48{,}500 = 0.7216$; $\quad w_B = 13{,}500/48{,}500 = 0.2784$.
$E[R_P] = 0.7216 \times 12\% + 0.2784 \times 7\% = 8.6598\% + 1.9485\% = 10.6082\% \approx 10.61\%$.

**Evaluate.** About 72% of the money is in stocks, so the answer sits near the stock fund's 12%. (Same structure as the mock-exam SPY/AGG question, whose answer was 10.81%.)

</details>
</div>

<div class="question">

**Question 4 (return and new weights after price changes).** You invest €50,000: 50% in stock A at €25 per share, 30% in stock B at €60, 20% in stock C at €8. Over the year A rises to €30, B falls to €54 and C rises to €10. No dividends.
(a) How many shares of each did you buy? (b) What is the new value of the portfolio and its return? (c) Confirm the return with Eq. 12.2. (d) What are the new weights if you do not trade?

<details class="solution"><summary>Show solution</summary>

**Plan.** Prices before and after, and the words "return" and "new weights": this is the portfolio-return question (Eq. 12.2, or new ÷ old − 1). Shares = (weight × money) ÷ price. New value = shares × new price. Return = new/old − 1, and separately $\sum w_i R_i$. New weights = new value$_i$ ÷ new total.

**Execute.**
(a) A: $0.50 \times 50{,}000 / 25 = 1{,}000$ shares. B: $0.30 \times 50{,}000 / 60 = 250$ shares. C: $0.20 \times 50{,}000 / 8 = 1{,}250$ shares.

(b) New values: A $1{,}000 \times 30 = 30{,}000$; B $250 \times 54 = 13{,}500$; C $1{,}250 \times 10 = 12{,}500$. Total $= €56{,}000$.
Return $= 56{,}000/50{,}000 - 1 = 0.12 = 12\%$.

(c) Individual returns: A $30/25 - 1 = 20\%$; B $54/60 - 1 = -10\%$; C $10/8 - 1 = 25\%$.
$R_P = 0.5 \times 20\% + 0.3 \times (-10\%) + 0.2 \times 25\% = 10\% - 3\% + 5\% = 12\%$. Same.

(d) $w_A = 30{,}000/56{,}000 = 0.5357 = 53.57\%$; $w_B = 13{,}500/56{,}000 = 0.2411 = 24.11\%$; $w_C = 12{,}500/56{,}000 = 0.2232 = 22.32\%$. Sum $= 100\%$.

**Evaluate.** The winners (A and C) now take up more of the portfolio and the loser (B) less; weights drift with prices even without trading.

</details>
</div>

<div class="question">

**Question 5 (mixed weight information).** You have €20,000. You put 20% in stock X (expected return 12%), €10,000 in stock Y (expected return 15%) and the remainder in stock Z (expected return 20%). What is the expected return of the portfolio?

<details class="solution"><summary>Show solution</summary>

**Plan.** Holdings given as a mix of a percentage, a euro amount and "the remainder", and the question asks for the expected return: convert every holding into a weight, use "weights sum to 1" for the last one, then Eq. 12.3.

**Execute.**
$w_X = 0.20$. $w_Y = 10{,}000/20{,}000 = 0.50$. $w_Z = 1 - 0.20 - 0.50 = 0.30$.
$E[R_P] = 0.20 \times 12\% + 0.50 \times 15\% + 0.30 \times 20\% = 2.4\% + 7.5\% + 6.0\% = 15.90\%$.

**Evaluate.** Half the money is in Y, so 15% pulls the most weight; Z's 20% lifts the answer slightly above it.

</details>
</div>

<div class="question">

**Question 6 (from return histories to a portfolio volatility).** Two stocks had these annual returns:

| Year | Stock A | Stock B |
|---|---|---|
| 1 | 8% | 12% |
| 2 | −4% | 2% |
| 3 | 15% | 20% |
| 4 | 3% | −6% |
| 5 | 10% | 7% |

(a) Compute each stock's average return and volatility (sample standard deviation).
(b) The correlation between A and B is 0.35. Compute the expected return and the volatility of a portfolio 60% in A and 40% in B.
(c) (Textbook problem 11 type.) Instead of taking the correlation as given, estimate the actual correlation of A and B from the five years of data, then compute the volatility of the 60/40 portfolio two ways: with Eq. 12.4, and directly from the portfolio's yearly returns. Do they agree?

<details class="solution"><summary>Show solution</summary>

**Plan.** A table of past annual returns means Chapter 11 tools first for (a): mean, then sample variance $= \frac{1}{T-1}\sum (R_t - \overline{R})^2$, then square root. In (b), "correlation" together with "volatility of a portfolio" points to Eq. 12.4 and the square root; the expected return is Eq. 12.3.

**Execute.**
(a) Stock A: $\overline{R}_A = (8 - 4 + 15 + 3 + 10)/5 = 32/5 = 6.4\%$.
Squared deviations: $(1.6)^2 = 2.56$; $(-10.4)^2 = 108.16$; $(8.6)^2 = 73.96$; $(-3.4)^2 = 11.56$; $(3.6)^2 = 12.96$. Sum $= 209.2$ (in %²).
$\mathrm{Var}(R_A) = 209.2 / 4 = 52.3$ %² $= 0.005230$. $\;\mathrm{SD}(R_A) = \sqrt{0.005230} = 0.0723 = 7.23\%$.

Stock B: $\overline{R}_B = (12 + 2 + 20 - 6 + 7)/5 = 35/5 = 7\%$.
Squared deviations: $5^2 = 25$; $(-5)^2 = 25$; $13^2 = 169$; $(-13)^2 = 169$; $0^2 = 0$. Sum $= 388$.
$\mathrm{Var}(R_B) = 388/4 = 97$ %² $= 0.009700$. $\;\mathrm{SD}(R_B) = \sqrt{0.0097} = 0.0985 = 9.85\%$.

(b) $E[R_P] = 0.6 \times 6.4\% + 0.4 \times 7\% = 3.84\% + 2.80\% = 6.64\%$.
$\mathrm{Var}(R_P) = (0.6)^2(0.0723)^2 + (0.4)^2(0.0985)^2 + 2(0.6)(0.4)(0.35)(0.0723)(0.0985)$
$= 0.36 \times 0.005230 + 0.16 \times 0.009700 + 0.168 \times 0.007122$
$= 0.001883 + 0.001552 + 0.001196 = 0.004631$.
$\mathrm{SD}(R_P) = \sqrt{0.004631} = 0.0681 = 6.81\%$.

(c) Sample covariance: products of the deviations $(1.6)(5) + (-10.4)(-5) + (8.6)(13) + (-3.4)(-13) + (3.6)(0) = 8 + 52 + 111.8 + 44.2 + 0 = 216$; $\mathrm{Cov} = 216/4 = 54$ %² $= 0.0054$. Correlation $= 54/(7.2319 \times 9.8489) = 0.7582$.
Eq. 12.4 with this correlation (using $2 w_1 w_2 \mathrm{Cov}$ for the cross term): $0.001883 + 0.001552 + 2(0.6)(0.4)(0.0054) = 0.001883 + 0.001552 + 0.002592 = 0.006027$, so $\mathrm{SD}(R_P) = \sqrt{0.006027} = 7.76\%$.
Directly: the portfolio's yearly returns are $0.6 R_A + 0.4 R_B$: $9.6\%$, $-1.6\%$, $17.0\%$, $-0.6\%$, $8.8\%$. Mean $= 33.2/5 = 6.64\%$ (as in (b)). Squared deviations $8.7616 + 67.8976 + 107.3296 + 52.4176 + 4.6656 = 241.072$; variance $= 241.072/4 = 60.268$ %² $= 0.006027$; $\mathrm{SD} = 7.76\%$. Identical, as it must be: Eq. 12.4 is the algebra of the direct computation.

**Evaluate.** The portfolio's volatility in (b) (6.81%) is below *both* stocks' volatilities (7.23% and 9.85%), and well below their weighted average ($0.6 \times 7.23 + 0.4 \times 9.85 = 8.28\%$): the modest correlation of 0.35 delivers a real diversification benefit. With the data's actual correlation of 0.76 in (c) the benefit is smaller, 7.76% against 8.28%, but still there. (Divide by $T - 1 = 4$, not 5: these are sample data.)

</details>
</div>

<div class="question">

**Question 7 (two-stock volatility, correlation given).** A portfolio has 40% in stock A (volatility 28%) and 60% in stock B (volatility 22%). The correlation between them is 0.30. What is the volatility of the portfolio? How does it compare with the weighted average of the two volatilities?

<details class="solution"><summary>Show solution</summary>

**Plan.** Two volatilities, two weights and a correlation, asking for the volatility of the portfolio: Eq. 12.4 then square root.

**Execute.**
Term 1: $(0.40)^2 (0.28)^2 = 0.16 \times 0.0784 = 0.012544$.
Term 2: $(0.60)^2 (0.22)^2 = 0.36 \times 0.0484 = 0.017424$.
Term 3: $2 (0.40)(0.60)(0.30)(0.28)(0.22) = 0.48 \times 0.30 \times 0.0616 = 0.008870$.
$\mathrm{Var}(R_P) = 0.012544 + 0.017424 + 0.008870 = 0.038838$.
$\mathrm{SD}(R_P) = \sqrt{0.038838} = 0.1971 = 19.71\%$.

**Evaluate.** Weighted average of the volatilities: $0.4 \times 28\% + 0.6 \times 22\% = 24.40\%$. The portfolio's 19.71% is well below it; the gap is the diversification benefit from $\rho = 0.30 < 1$. (The mock-exam IBM/Microsoft version has $\rho = 0$, so the third term is simply zero: $\sqrt{0.45^2 \times 0.33^2 + 0.55^2 \times 0.35^2} = \sqrt{0.0591} = 24.31\%$.)

</details>
</div>

<div class="question">

**Question 8 (the effect of correlation).** Two stocks each have volatility 40%. You hold them 50/50. Compute the portfolio volatility if the correlation is (a) $+1$, (b) $+0.5$, (c) $0$, (d) $-0.5$, (e) $-1$. In which cases is the portfolio less risky than the individual stocks?

<details class="solution"><summary>Show solution</summary>

**Plan.** The same inputs with the correlation varied means Eq. 12.4 with only the cross term changing. With equal weights and equal volatilities, terms 1 and 2 are each $(0.5)^2(0.4)^2 = 0.04$, total $0.08$. Term 3 is $2(0.5)(0.5)\rho(0.4)(0.4) = 0.08\rho$. So $\mathrm{Var}(R_P) = 0.08 + 0.08\rho = 0.08(1 + \rho)$.

**Execute.**

| $\rho$ | $\mathrm{Var}(R_P) = 0.08(1+\rho)$ | $\mathrm{SD}(R_P)$ |
|---|---|---|
| $+1$ | $0.16$ | $40.00\%$ |
| $+0.5$ | $0.12$ | $34.64\%$ |
| $0$ | $0.08$ | $28.28\%$ |
| $-0.5$ | $0.04$ | $20.00\%$ |
| $-1$ | $0$ | $0.00\%$ |

**Evaluate.** In cases (b) to (e), i.e. whenever $\rho < 1$, the portfolio is less volatile than either stock. At $\rho = +1$ there is no benefit (40% = the weighted average); at $\rho = -1$ the two stocks hedge each other perfectly and all risk disappears.

</details>
</div>

<div class="question">

**Question 9 (the market portfolio: value weights).** A market has four stocks:

| Stock | Price (€) | Shares outstanding (millions) |
|---|---|---|
| A | 25 | 40 |
| B | 8 | 150 |
| C | 120 | 5 |
| D | 40 | 30 |

(a) What is the total value of the market and the weight of each stock in the market portfolio? (b) You have €200,000 to invest in a value-weighted portfolio of these stocks. How much goes into each?

<details class="solution"><summary>Show solution</summary>

**Plan.** Prices and shares *outstanding* for every firm in a market, with the words "market portfolio" and "value-weighted": market cap = price × shares. Weight = cap ÷ total cap. Amount = weight × €200,000.

**Execute.**
(a) Caps (€ millions): A $25 \times 40 = 1{,}000$; B $8 \times 150 = 1{,}200$; C $120 \times 5 = 600$; D $40 \times 30 = 1{,}200$. Total $= €4{,}000$ million.
Weights: A $1{,}000/4{,}000 = 25\%$; B $1{,}200/4{,}000 = 30\%$; C $600/4{,}000 = 15\%$; D $1{,}200/4{,}000 = 30\%$.

(b) A $0.25 \times 200{,}000 = €50{,}000$; B $0.30 \times 200{,}000 = €60{,}000$; C $€30{,}000$; D $€60{,}000$. Sum $= €200{,}000$.

**Evaluate.** C has the highest share price but the smallest weight: what counts is total market value. After prices move, you need no trades to stay value-weighted.

</details>
</div>

<div class="question">

**Question 10 (beta three ways).**
(a) The market falls by 3% today. What is your best guess for today's return on a stock with $\beta = 1.4$? On a stock with $\beta = 0.5$?
(b) The covariance between stock X's return and the market return is 0.0405; the market's volatility is 18%. What is X's beta?
(c) Stock Y has volatility 30%, the market has volatility 18%, and their correlation is 0.60. What is Y's beta?
(d) The expected excess return on the market is 7%. According to the CAPM, what is the expected excess return on a stock with $\beta = 1.3$?

<details class="solution"><summary>Show solution</summary>

**Plan.** Every part is about beta; the clue decides which form. (a) "market falls by 3%" with a beta: stock move $= \beta \times$ market move. (b) "covariance with the market" and "market volatility": $\beta = \mathrm{Cov}/\mathrm{Var}_{Mkt}$, with $\mathrm{Var}_{Mkt} = \mathrm{SD}_{Mkt}^2$. (c) "volatility, market volatility, correlation with the market": $\beta = \sigma_i \mathrm{Corr}/\sigma_{Mkt}$. (d) "expected excess return on the market": excess return $= \beta \times$ market excess return.

**Execute.**
(a) $1.4 \times (-3\%) = -4.20\%$; $\quad 0.5 \times (-3\%) = -1.50\%$.
(b) $\mathrm{Var}(R_{Mkt}) = 0.18^2 = 0.0324$. $\;\beta_X = 0.0405/0.0324 = 1.25$.
(c) $\beta_Y = 0.30 \times 0.60 / 0.18 = 0.18/0.18 = 1.00$.
(d) $E[R_i] - r_f = 1.3 \times 7\% = 9.10\%$.

**Evaluate.** Y is much more volatile than the market (30% vs 18%) yet has a beta of exactly 1: only 60% of its movement is shared with the market. Beta and volatility are different things.

</details>
</div>

<div class="question">

**Question 11 (CAPM forwards and backwards).** The risk-free rate is 3.5% and the expected return on the market is 9.5%.
(a) What is the market risk premium?
(b) What is the cost of equity of a firm with $\beta = 1.15$?
(c) A stock is expected to return 12.5%. What beta is consistent with that under the CAPM?
(d) Another analyst, using a different market index, finds that a stock with $\beta = 0.8$ has a CAPM expected return of 8.3% at the same 3.5% risk-free rate. What market risk premium is that analyst using?

<details class="solution"><summary>Show solution</summary>

**Plan.** A risk-free rate, an expected *market return* and betas: CAPM territory, premium first. (a) "market risk premium" $= E[R_{Mkt}] - r_f$. (b) "cost of equity" is Eq. 12.6. (c) "what beta is consistent" is the CAPM solved for beta: $\beta = (E[R] - r_f)/\text{MRP}$. (d) "what market risk premium" is the CAPM solved for the premium: $\text{MRP} = (E[R] - r_f)/\beta$.

**Execute.**
(a) $9.5\% - 3.5\% = 6\%$.
(b) $r_E = 3.5\% + 1.15 \times 6\% = 3.5\% + 6.9\% = 10.40\%$.
(c) $\beta = (12.5\% - 3.5\%)/6\% = 9\%/6\% = 1.50$.
(d) $\text{MRP} = (8.3\% - 3.5\%)/0.8 = 4.8\%/0.8 = 6.00\%$.

**Evaluate.** Had you multiplied beta by the market *return* in (b) you would get $3.5\% + 1.15 \times 9.5\% = 14.43\%$, which is wrong: beta scales the *premium*. Parts (c) and (d) are the same formula read in different directions.

</details>
</div>

<div class="question">

**Question 12 (portfolio under the CAPM, two routes, and a target beta).** The risk-free rate is 2% and the market risk premium is 5.5%. You hold 50% in stock L ($\beta = 0.6$), 30% in stock M ($\beta = 1.3$) and 20% in stock H ($\beta = 1.8$).
(a) Compute the CAPM expected return of each stock.
(b) Compute the portfolio's expected return via the weighted average of (a).
(c) Compute the portfolio beta and the portfolio's expected return directly from the CAPM. Confirm it matches (b).
(d) Using only L and H, what weights give a portfolio beta of exactly 1.0?

<details class="solution"><summary>Show solution</summary>

**Plan.** Weights and betas with a risk-free rate and a market risk premium: a portfolio inside the CAPM. (a) Eq. 12.6 three times. (b) Eq. 12.3. (c) Eq. 12.7 then Eq. 12.6. (d) "weights that give a beta of exactly 1.0" is the target-beta lever: solve $x\,\beta_L + (1-x)\,\beta_H = 1$.

**Execute.**
(a) $E[R_L] = 2\% + 0.6 \times 5.5\% = 2\% + 3.3\% = 5.30\%$.
$E[R_M] = 2\% + 1.3 \times 5.5\% = 2\% + 7.15\% = 9.15\%$.
$E[R_H] = 2\% + 1.8 \times 5.5\% = 2\% + 9.9\% = 11.90\%$.

(b) $E[R_P] = 0.5 \times 5.30\% + 0.3 \times 9.15\% + 0.2 \times 11.90\% = 2.650\% + 2.745\% + 2.380\% = 7.775\% \approx 7.78\%$.

(c) $\beta_P = 0.5 \times 0.6 + 0.3 \times 1.3 + 0.2 \times 1.8 = 0.30 + 0.39 + 0.36 = 1.05$.
$E[R_P] = 2\% + 1.05 \times 5.5\% = 2\% + 5.775\% = 7.775\%$. Matches (b).

(d) $x(0.6) + (1-x)(1.8) = 1.0 \;\Rightarrow\; 1.8 - 1.2x = 1.0 \;\Rightarrow\; x = 0.8/1.2 = 0.6667$.
Two thirds in L, one third in H. Check: $\tfrac{2}{3}(0.6) + \tfrac{1}{3}(1.8) = 0.4 + 0.6 = 1.0$.

**Evaluate.** The portfolio's beta (1.05) is slightly above the market's, so its expected return (7.78%) is slightly above the market's $2\% + 5.5\% = 7.5\%$. Because both the CAPM and the portfolio beta are linear, the two routes always agree; use the second as a check.

</details>
</div>
