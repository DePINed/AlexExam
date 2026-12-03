# Practice: theory and multiple choice

Eighteen questions in the style of the mock exam. Answer on paper first, then open the solution. The "why the others are wrong" notes matter: the exam reuses the same distractors.

<div class="question">

**Question 1.** To compute the expected return of a portfolio you need:

A) the expected return and the volatility of each asset
B) the expected return of each asset and the weight of each asset
C) the beta of each asset and the risk-free rate
D) the correlation between the assets and their weights

<details class="solution"><summary>Show solution</summary>

**B.** $E[R_P] = \sum w_i E[R_i]$ uses only expected returns and weights (Critical Thinking 1). Volatility and correlation (A, D) are needed for the *risk* of the portfolio, not its expected return. Betas and $r_f$ (C) are needed only if you must first *derive* the expected returns from the CAPM.

</details>
</div>

<div class="question">

**Question 2.** A correlation of $-1$ between stock A and stock B means:

A) when A goes up, B always goes up
B) A and B are unrelated
C) when A goes up, B always goes down
D) A and B have the same volatility

<details class="solution"><summary>Show solution</summary>

**C.** Correlation measures direction of co-movement: $+1$ is always together (A), $0$ is no tendency (B), $-1$ is always opposite. Correlation says nothing about the size of the volatilities (D).

</details>
</div>

<div class="question">

**Question 3.** True or false: the volatility of a portfolio is the weighted average of the volatilities of the securities in it.

<details class="solution"><summary>Show solution</summary>

**False** (except in the special case $\rho = +1$). Diversification eliminates the independent risks of the securities, so the portfolio volatility is *less* than the weighted average whenever the correlation is below 1 (Critical Thinking 3). Compare: the *expected return* and the *beta* of a portfolio **are** weighted averages.

</details>
</div>

<div class="question">

**Question 4.** Diversification reduces the risk of a portfolio because ________, and some of the risks are averaged out of the portfolio.

A) stocks do not move identically
B) stocks have common risks
C) stocks are fully predictable
D) stocks are not affected by the market

<details class="solution"><summary>Show solution</summary>

**A** (mock exam). Averaging out only works if the stocks' movements differ. B is the reason diversification is *limited* (common risk stays). C and D are false statements.

</details>
</div>

<div class="question">

**Question 5.** True or false: the volatility of an individual stock is higher than the volatility of a well-diversified portfolio of stocks.

<details class="solution"><summary>Show solution</summary>

**True** (mock exam). A single stock carries both firm-specific and market risk; a well-diversified portfolio has averaged the firm-specific part away and keeps only the market part, so its volatility is lower (the market's volatility is around 15–20%, the book's typical large stock about 40%, and a large portfolio of such stocks bottoms out near 20%).

</details>
</div>

<div class="question">

**Question 6.** Which combination gives the *lowest* portfolio volatility, all else equal?

A) two stocks with correlation $+0.9$
B) two stocks with correlation $0$
C) two stocks with correlation $-0.5$
D) two stocks with correlation $+1$

<details class="solution"><summary>Show solution</summary>

**C.** The correlation enters only the cross term $2 w_1 w_2 \rho \sigma_1 \sigma_2$; the lower $\rho$, the smaller the variance. Ordering from highest to lowest risk: D ($+1$, no benefit), A, B, C.

</details>
</div>

<div class="question">

**Question 7.** Explain briefly why, in Example 12.3, the Microsoft + Alaska Air portfolio is less volatile than the Microsoft + Hewlett-Packard portfolio even though Alaska Air is the more volatile stock.

<details class="solution"><summary>Show solution</summary>

Portfolio volatility depends on the stocks' volatilities *and* their correlation. Alaska Air's correlation with Microsoft (0.19) is much lower than Hewlett-Packard's (0.39), so the cross term in Eq. 12.4 is smaller and more of Alaska Air's risk is diversified away. The extra diversification benefit outweighs Alaska Air's higher own volatility (0.37 vs 0.35): 26.3% versus 27.5%.

</details>
</div>

<div class="question">

**Question 8.** The risk premium of a security is determined by its ________ risk and does not depend on its ________ risk.

A) systematic, undiversifiable
B) systematic, unsystematic
C) undiversifiable, diversifiable
D) diversifiable, undiversifiable

<details class="solution"><summary>Show solution</summary>

**B** (mock exam key). Investors are only compensated for risk they cannot diversify away. Note that C says the same thing with synonyms (systematic = undiversifiable, unsystematic = diversifiable); the mock answer key marks B. A is self-contradictory (both words mean the same risk), D is backwards. If both B and C appear, pick the one using the chapter's own words, "systematic/unsystematic".

</details>
</div>

<div class="question">

**Question 9.** Beta measures:

A) the total risk of a security
B) the sensitivity of a security's return to fluctuations in the market portfolio
C) the correlation between two securities
D) the average return of a security

<details class="solution"><summary>Show solution</summary>

**B** (Critical Thinking 4). Total risk is volatility (A). Correlation between two stocks (C) feeds the portfolio-variance formula, not beta (though correlation *with the market* is part of the beta formula). D is unrelated.

</details>
</div>

<div class="question">

**Question 10.** A stock has a beta of 1.5. Which statement is correct?

A) Its volatility is 1.5 times the market's volatility.
B) When the market's excess return rises by 1%, the stock's excess return is expected to rise by about 1.5%.
C) Its expected return is 1.5 times the market's expected return.
D) It has 50% more firm-specific risk than the market.

<details class="solution"><summary>Show solution</summary>

**B.** That is the definition of beta. A confuses beta with volatility (a stock can be three times as volatile as the market and still have $\beta < 1$ if its correlation with the market is low). C is wrong: the CAPM scales the *risk premium*, not the total return, by beta. D: beta says nothing about firm-specific risk.

</details>
</div>

<div class="question">

**Question 11.** Match each beta to its description: $\beta = 0$; $\beta = 1$; $\beta > 1$; $\beta < 0$.

<details class="solution"><summary>Show solution</summary>

- $\beta = 0$: no systematic risk; expected return equals the risk-free rate (e.g. Treasury bills).
- $\beta = 1$: same systematic risk as the market; expected return equals the market's (e.g. an S&P 500 index fund; the market portfolio itself).
- $\beta > 1$: amplifies market movements; higher expected return than the market (e.g. technology, luxury goods, airlines).
- $\beta < 0$: moves against the market; a negative risk premium, so expected return *below* the risk-free rate; works as recession insurance (rare; the book's example is a hypothetical bankruptcy-services firm with $\beta = -0.30$).

</details>
</div>

<div class="question">

**Question 12.** True or false: a stock with very high volatility must have a high beta.

<details class="solution"><summary>Show solution</summary>

**False.** Volatility is total risk; beta is systematic risk only. $\beta = \sigma_i \,\mathrm{Corr}(R_i,R_{Mkt})/\sigma_{Mkt}$: if the stock's correlation with the market is low, its beta is low no matter how volatile it is. Example: a small biotech firm whose return depends on a drug trial.

</details>
</div>

<div class="question">

**Question 13.** The market portfolio is best described as:

A) an equally weighted portfolio of all stocks
B) a value-weighted portfolio of all risky securities, each held in proportion to its market capitalisation
C) the portfolio with the lowest possible volatility
D) a portfolio of government bonds

<details class="solution"><summary>Show solution</summary>

**B.** Weights are market cap ÷ total market cap, which is why an index such as the S&P 500 (value-weighted) is used as its proxy. Not equally weighted (A); not minimum-variance (C); government bonds are not the market at all: short-term government bills are the risk-free asset with $\beta = 0$ (D).

</details>
</div>

<div class="question">

**Question 14.** You hold a value-weighted portfolio of all stocks in an index. Prices change over the year. What must you do to keep the portfolio value-weighted?

<details class="solution"><summary>Show solution</summary>

**Nothing.** When a stock's price rises, both its market cap and the value of your holding rise in the same proportion, so your weights automatically stay equal to the market-cap weights. (Textbook problem 23.) You would only need to trade if shares were issued or repurchased, or a firm entered or left the index.

</details>
</div>

<div class="question">

**Question 15.** The CAPM says that:

A) expected returns are determined by total volatility
B) expected returns are determined by systematic risk, measured by beta
C) all stocks have the same expected return
D) the market risk premium is zero in equilibrium

<details class="solution"><summary>Show solution</summary>

**B** (Critical Thinking 5). $E[R_i] = r_f + \beta_i (E[R_{Mkt}] - r_f)$: the only stock-specific input is beta. A is the error the whole chapter warns against. C and D contradict the formula (returns differ with beta; the premium is positive because investors are risk-averse).

</details>
</div>

<div class="question">

**Question 16.** Describe the security market line: what is on each axis, where does it cross the vertical axis, what is its slope, and what does a stock plotting *above* the line indicate?

<details class="solution"><summary>Show solution</summary>

Horizontal axis: beta. Vertical axis: expected return. It is the CAPM drawn as a line: intercept $r_f$ (at $\beta = 0$), slope equal to the market risk premium $E[R_{Mkt}] - r_f$, passing through the market portfolio at $(1, E[R_{Mkt}])$. It describes the relation between systematic risk and expected return (Critical Thinking 6). According to the CAPM every security should lie on it. A stock *above* the line offers more expected return than its systematic risk requires: it is underpriced, a buy. Below the line: overpriced, avoid.

</details>
</div>

<div class="question">

**Question 17.** A firm wants to evaluate a project. Which discount rate does the CAPM suggest, and which beta should be used?

A) The risk-free rate, because the project's cash flows are forecasts
B) The firm's historical average stock return
C) $r_f + \beta \times$ market risk premium, using the beta of the project (equal to the firm's equity beta if the project is typical of the firm's business)
D) The market's expected return, regardless of the project

<details class="solution"><summary>Show solution</summary>

**C.** The CAPM expected return is the cost of equity capital: what investors require for bearing the project's systematic risk. A ignores risk; B is backward-looking and noisy; D would only be right if the project's beta happened to be 1.

</details>
</div>

<div class="question">

**Question 18.** Investors demand a higher return for investments that have larger fluctuations in values because ________.

A) they do not like risk
B) they are risk seeking
C) they invest for the long term
D) they prefer fluctuations

<details class="solution"><summary>Show solution</summary>

**A** (mock exam). Risk aversion is the premise behind the market risk premium: investors must be paid to hold the volatile market portfolio instead of risk-free bills. B and D describe the opposite attitude; C is irrelevant to the size of the premium.

</details>
</div>
