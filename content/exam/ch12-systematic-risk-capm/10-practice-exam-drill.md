# Exam drill: 10 mixed questions in 30 minutes

Set a timer for 30 minutes. Theory questions should take 1–2 minutes each, calculations 3–5. Write every answer before opening any solution. Scoring guide: 8 or more correct and you are exam-ready for this chapter.

<div class="question">

**Question 1 (theory).** True or false: the beta of a portfolio is the weighted average of the betas of the securities in it, but the volatility of a portfolio is generally *less* than the weighted average of their volatilities.

<details class="solution"><summary>Show solution</summary>

**True.** Beta measures only systematic risk, which cannot be diversified, so there is no diversification effect on beta: $\beta_P = \sum w_i \beta_i$. Volatility includes firm-specific risk, part of which cancels in a portfolio whenever $\rho < 1$.

</details>
</div>

<div class="question">

**Question 2 (calculation).** You hold 80 shares of stock P bought at \$50 and 120 shares of stock Q bought at \$30. P rises to \$56 and Q falls to \$27. What is the return on your portfolio?

<details class="solution"><summary>Show solution</summary>

**Plan.** Shares bought at one price and now at another, asking for the return on the portfolio: new value ÷ old value − 1 (check with Eq. 12.2).

**Execute.** Old: $80 \times 50 + 120 \times 30 = 4{,}000 + 3{,}600 = \$7{,}600$. New: $80 \times 56 + 120 \times 27 = 4{,}480 + 3{,}240 = \$7{,}720$. Return $= 7{,}720/7{,}600 - 1 = 0.0158 = 1.58\%$.

Check via weights: $w_P = 4{,}000/7{,}600 = 0.5263$, $R_P = +12\%$; $w_Q = 0.4737$, $R_Q = -10\%$. $0.5263 \times 12\% + 0.4737 \times (-10\%) = 6.32\% - 4.74\% = 1.58\%$.

**Evaluate.** P's gain slightly outweighs Q's loss. (The mock-exam version, 100 HOG at \$40 → \$50 and 230 YHOO at \$25 → \$20, gives $9{,}600/9{,}750 - 1 = -1.54\%$.)

</details>
</div>

<div class="question">

**Question 3 (theory).** Which of the following best describes the market risk premium?

A) The return on the market portfolio
B) The difference between the expected return on the market portfolio and the risk-free rate
C) The difference between a stock's return and the market's return
D) The volatility of the market portfolio

<details class="solution"><summary>Show solution</summary>

**B.** It is the extra return investors demand for holding the (risky) market instead of risk-free bills; also called the equity risk premium. A is the total market return; C is a stock's return relative to the market (not a premium concept in this chapter); D is a risk measure, not a return.

</details>
</div>

<div class="question">

**Question 4 (calculation).** A portfolio has 30% in stock A (volatility 25%) and 70% in stock B (volatility 15%). The correlation between A and B is 0.20. What is the portfolio's volatility?

<details class="solution"><summary>Show solution</summary>

**Plan.** Two volatilities, two weights and a correlation, asking for the portfolio's volatility: Eq. 12.4, then square root.

**Execute.**
$(0.3)^2(0.25)^2 = 0.09 \times 0.0625 = 0.005625$
$(0.7)^2(0.15)^2 = 0.49 \times 0.0225 = 0.011025$
$2(0.3)(0.7)(0.20)(0.25)(0.15) = 0.42 \times 0.20 \times 0.0375 = 0.003150$
$\mathrm{Var}(R_P) = 0.005625 + 0.011025 + 0.003150 = 0.019800$; $\;\mathrm{SD}(R_P) = \sqrt{0.0198} = 0.1407 = 14.07\%$.

**Evaluate.** Below the volatility of *either* stock (25% and 15%) and below the weighted average $0.3 \times 25 + 0.7 \times 15 = 18\%$: diversification at work.

</details>
</div>

<div class="question">

**Question 5 (theory).** A stock has a beta of 0.4 and a volatility of 45%; the market has a volatility of 18%. Which statement is correct?

A) The stock is riskier than the market in every sense, so it must have a higher expected return.
B) Most of the stock's risk is firm-specific; its expected return under the CAPM is below the market's.
C) The stock's expected return is 0.4 times the market's return.
D) The stock has negative systematic risk.

<details class="solution"><summary>Show solution</summary>

**B.** Beta 0.4 means low systematic risk, so the CAPM premium is only 0.4 × the market premium and $E[R] < E[R_{Mkt}]$. The large total volatility must then be mostly diversifiable. A confuses volatility with priced risk; C scales the wrong thing (the premium is scaled, not the total return); D requires $\beta < 0$.

</details>
</div>

<div class="question">

**Question 6 (calculation).** The covariance between stock Z's return and the market's return is 0.0288. The market's variance is 0.0225. (a) What is Z's beta? (b) If the market rises 5% next month, what is your best estimate of Z's move?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Covariance with the market" and "market variance" means beta: $\beta = \mathrm{Cov}/\mathrm{Var}_{Mkt}$. Then "market rises 5%" means move $= \beta \times$ market move.

**Execute.** (a) $\beta_Z = 0.0288/0.0225 = 1.28$. (b) $1.28 \times 5\% = 6.40\%$.

**Evaluate.** Z amplifies market moves by 28%. (For reference, the market's volatility is $\sqrt{0.0225} = 15\%$.)

</details>
</div>

<div class="question">

**Question 7 (calculation).** The risk-free rate is 2.5% and the expected return on the market is 8.5%. (a) What is the cost of equity of a firm with $\beta = 1.3$? (b) And of a firm with $\beta = 0.9$?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Cost of equity" with a beta, a risk-free rate and the market *return*: CAPM, premium first: $8.5\% - 2.5\% = 6\%$. Then Eq. 12.6.

**Execute.** (a) $2.5\% + 1.3 \times 6\% = 2.5\% + 7.8\% = 10.30\%$. (b) $2.5\% + 0.9 \times 6\% = 2.5\% + 5.4\% = 7.90\%$.

**Evaluate.** Both straddle the market's 8.5%: the $\beta > 1$ firm above it, the $\beta < 1$ firm below it. Multiplying by 8.5% instead of 6% is the classic error.

</details>
</div>

<div class="question">

**Question 8 (theory).** A well-diversified investor is comparing two stocks with the same expected return. Stock A has volatility 20% and beta 1.4; stock B has volatility 35% and beta 0.9. According to the CAPM, which is the better buy, and why?

<details class="solution"><summary>Show solution</summary>

**Stock B.** For a diversified investor only systematic risk (beta) matters. B has the lower beta, so the CAPM requires a *lower* return from B than from A. Since both offer the same expected return, B offers more return relative to its required return (it plots further above, or less below, the security market line). B's higher volatility is irrelevant: the excess over its systematic risk is firm-specific and diversifies away.

</details>
</div>

<div class="question">

**Question 9 (calculation).** The risk-free rate is 2.5% and the market risk premium is 6%. You hold 40% in a stock with $\beta = 0.8$ and 60% in a stock with $\beta = 1.5$. What is the portfolio beta and the portfolio's expected return under the CAPM?

<details class="solution"><summary>Show solution</summary>

**Plan.** Weights and betas, asking for the portfolio beta and its expected return: Eq. 12.7 then Eq. 12.6.

**Execute.** $\beta_P = 0.4 \times 0.8 + 0.6 \times 1.5 = 0.32 + 0.90 = 1.22$.
$E[R_P] = 2.5\% + 1.22 \times 6\% = 2.5\% + 7.32\% = 9.82\%$.

Check by the other route: $E[R_1] = 2.5 + 0.8 \times 6 = 7.3\%$, $E[R_2] = 2.5 + 1.5 \times 6 = 11.5\%$; $0.4 \times 7.3 + 0.6 \times 11.5 = 2.92 + 6.90 = 9.82\%$.

**Evaluate.** Slightly riskier than the market ($\beta_P = 1.22 > 1$), so slightly above the market's $2.5\% + 6\% = 8.5\%$.

</details>
</div>

<div class="question">

**Question 10 (calculation and decision).** An analyst tells you a stock with $\beta = 0.75$ will return 7% next year. The risk-free rate is 3% and the market risk premium is 6%. Does the CAPM say you should buy? Where does the stock plot relative to the security market line?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Will return 7%" plus a beta and "should you buy": compute the CAPM required return, then compare it with the offered 7% (above or below the SML).

**Execute.** Required: $3\% + 0.75 \times 6\% = 3\% + 4.5\% = 7.50\%$. Offered: $7\% < 7.50\%$.

**Evaluate.** The stock plots **below** the SML by 0.5 percentage points: it does not compensate you for its systematic risk, so do not buy. You could earn 7.5% for the same beta by mixing the market portfolio (75%) with risk-free bills (25%).

</details>
</div>
