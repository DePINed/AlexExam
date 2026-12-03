# The volatility of a portfolio: covariance, correlation and the two-stock formula

The return of a portfolio is a weighted average. Its risk is **not**. When you combine stocks, part of their risk cancels out, and how much cancels depends on how the stocks move together. This lesson builds that idea step by step, ending with the formula the slides use in Example 12.3.

<div class="memo">

**Returns average, risk does not.** The portfolio's expected return is the weighted average of expected returns; its volatility is *below* the weighted average unless the correlation is +1. Whenever an answer for portfolio volatility comes out at or above the weighted average of the two volatilities, you have made a slip.

</div>

## 1. The idea: diversification depends on co-movement

Table 12.2 (in the textbook and on the slides) shows three hypothetical stocks (North Air, West Air, Texas Oil) with the **same** average return (10%) and the **same** volatility. Yet:

- a 50/50 portfolio of the two airlines is only slightly less volatile than either airline, because airlines move together (when one does well, so does the other);
- a 50/50 portfolio of West Air and Texas Oil is *much* less volatile than either stock, because when airlines did badly the oil stock did well, and vice versa.

The book's numbers for that table (book figures; may not be on the slides): each stock has an average return of 10% and a volatility of 13.4%; the airline pair has volatility 12.1% and the airline + oil pair only 5.1%. The two correlations behind those figures are about $+0.62$ (the two airlines) and about $-0.71$ (West Air with the oil stock). Both portfolios still average 10%: the risk reduction costs nothing in average return.

Two lessons the slides state explicitly:

1. Combining stocks into a portfolio reduces risk through diversification.
2. The amount of risk eliminated depends on the degree to which the stocks move together.

So the **volatility of a portfolio** (its total risk, measured as standard deviation) depends on three things: the risk of each stock, the weights, and the co-movement of the stocks.

Slide the correlation in the picture below from +1 down to −1 and watch the scatter of the two stocks' monthly returns and, on the right, the bar for the portfolio's volatility.

<div data-diagram="correlation-scatter"></div>

The two stocks' own volatilities never change; only how they move together changes, and that alone decides how far the portfolio bar drops below the weighted-average bar.

## 2. Measuring co-movement: covariance and correlation

**Covariance**, $\mathrm{Cov}(R_i, R_j)$, is the expected product of the two stocks' deviations from their means. Positive when they tend to move in the same direction, negative when they move opposite. Its units (percent squared) are hard to interpret, so we scale it. From a return history it is estimated as $\mathrm{Cov}(R_i,R_j) = \frac{1}{T-1}\sum_t (R_{i,t}-\overline{R}_i)(R_{j,t}-\overline{R}_j)$, dividing by $T - 1$ exactly as the sample variance does (book formula; may not be on the slides).

**Correlation** is scaled covariance:

$$
\mathrm{Corr}(R_i, R_j) = \frac{\mathrm{Cov}(R_i, R_j)}{\mathrm{SD}(R_i)\,\mathrm{SD}(R_j)}
\qquad\Longleftrightarrow\qquad
\mathrm{Cov}(R_i, R_j) = \mathrm{Corr}(R_i, R_j)\,\mathrm{SD}(R_i)\,\mathrm{SD}(R_j)
$$

Correlation always lies between $-1$ and $+1$ and measures the degree to which two returns share common risk:

| Correlation $\rho$ | Meaning |
|---|---|
| $+1$ | Perfectly positively correlated: when A goes up, B always goes up (and down together). No diversification benefit at all. |
| between 0 and 1 | Move together on average but not perfectly. Typical for two stocks (same industry: higher; different industries: lower). |
| $0$ | Uncorrelated: no tendency to move together. |
| between $-1$ and 0 | Tend to move in opposite directions. Strong diversification. |
| $-1$ | Perfectly negatively correlated: when A goes up, B always goes down. With the right weights, risk can be eliminated completely. |

The symbol $\rho$ (rho) is just shorthand for $\mathrm{Corr}(R_1, R_2)$. Stocks in the same industry tend to have more highly correlated returns than stocks in different industries, because they are hit by the same economic events.

<div class="memo">

**Lower correlation, bigger diversification discount.** The "discount" is the gap between the weighted average of the two volatilities and the portfolio's actual volatility. Same industry (airline + airline) means high $\rho$ and a small discount; different industries (airline + oil) means low $\rho$ and a large one. If a question asks "which pair diversifies better", the answer is the pair with the lower correlation, whatever their volatilities.

</div>

<div class="key">

**Worked example: converting between covariance and correlation.** Stock A has volatility 20%, stock B has volatility 30%, and their correlation is 0.5.

$\mathrm{Cov}(R_A, R_B) = 0.5 \times 0.20 \times 0.30 = 0.03$.

Going the other way: if you are told $\mathrm{Cov} = 0.03$ with the same volatilities, $\mathrm{Corr} = 0.03 / (0.20 \times 0.30) = 0.03/0.06 = 0.5$.

</div>

## 3. The variance of a two-stock portfolio

$$
\mathrm{Var}(R_P) = w_1^2\,\mathrm{SD}(R_1)^2 + w_2^2\,\mathrm{SD}(R_2)^2 + 2\,w_1 w_2\,\mathrm{Corr}(R_1,R_2)\,\mathrm{SD}(R_1)\,\mathrm{SD}(R_2) \qquad (12.4)
$$

$$
\mathrm{SD}(R_P) = \sqrt{\mathrm{Var}(R_P)}
$$

Read the three terms as the slides do:

- term 1: accounts for the risk of stock 1 (weight squared × variance of stock 1);
- term 2: accounts for the risk of stock 2;
- term 3: the adjustment for how much the two stocks move together. Because $\mathrm{Corr} \times \mathrm{SD}_1 \times \mathrm{SD}_2 = \mathrm{Cov}(R_1,R_2)$, this term can also be written $2 w_1 w_2 \mathrm{Cov}(R_1, R_2)$. If a question gives you the covariance instead of the correlation, use it directly there.

<div class="memo">

**(a + b)² with a correlation knob.** With $a = w_1\sigma_1$ and $b = w_2\sigma_2$, portfolio variance $= a^2 + b^2 + 2ab \times \rho$. $\rho = +1$ gives exactly $(a + b)^2$, so SD $= a + b$. $\rho = 0$ kills the cross term. $\rho = -1$ gives $(a - b)^2$, so risk can reach zero. Write $a$ and $b$ first and the formula becomes school algebra.

</div>

The formula sheet prints this with $x$ instead of $w$ for the weights ($x_1, x_2$) and also in the general form $\sum_i \sum_j w_i w_j \mathrm{Corr}(R_i,R_j)\mathrm{SD}(R_i)\mathrm{SD}(R_j)$; for two stocks the double sum expands to exactly Equation 12.4.

<div class="key">

**Worked example (Example 12.3 from the slides).** Using Table 12.3 data: Microsoft has volatility 0.31, Hewlett-Packard 0.35, Alaska Air 0.37. Correlation of Microsoft with Hewlett-Packard is 0.39; with Alaska Air it is 0.19. Equal weights (0.50 each).

**(1) Microsoft + Hewlett-Packard.**
$\mathrm{Var}(R_P) = (0.50)^2 (0.31)^2 + (0.50)^2 (0.35)^2 + 2(0.50)(0.50)(0.39)(0.31)(0.35)$
$= 0.25 \times 0.0961 + 0.25 \times 0.1225 + 0.5 \times 0.39 \times 0.1085$
$= 0.0240 + 0.0306 + 0.0212 = 0.0758$
$\mathrm{SD}(R_P) = \sqrt{0.0758} = 0.275 = 27.5\%$.

**(2) Microsoft + Alaska Air.**
$\mathrm{Var}(R_P) = (0.50)^2 (0.31)^2 + (0.50)^2 (0.37)^2 + 2(0.50)(0.50)(0.19)(0.31)(0.37)$
$= 0.0240 + 0.0342 + 0.0109 = 0.0691$
$\mathrm{SD}(R_P) = \sqrt{0.0691} = 0.263 = 26.3\%$.

**Evaluate.** Both portfolios are less volatile than any of their stocks (compare with the simple weighted averages 33% and 34%). The Microsoft + Alaska Air portfolio is *less* volatile (26.3%) than Microsoft + Hewlett-Packard (27.5%) even though Alaska Air (0.37) is riskier than Hewlett-Packard (0.35): its lower correlation with Microsoft (0.19 versus 0.39) gives a bigger diversification benefit, which more than offsets its higher volatility.

</div>

(The older edition of the textbook runs the same example with Apple (volatility 41%), Microsoft (28%) and Starbucks (32%), correlations with Apple 0.48 and 0.38: Apple + Microsoft gives $\sqrt{0.0892} = 29.9\%$ and Apple + Starbucks $\sqrt{0.0926} = 30.4\%$. Same lesson: Starbucks is the more volatile partner, but its lower correlation almost cancels that out. Good extra practice.)

<div class="key">

**Worked example (Example 12.4 in the textbook: reducing risk without sacrificing return).** You expect Target to return 6% and Berkshire Hathaway 5%; their volatilities are 26% and 17% and their correlation is 0.28. Compare holding only Target with a 50/50 split.

All in Target: $E[R] = 6\%$, $\mathrm{SD} = 26\%$.

50/50: $E[R_P] = 0.5 \times 6\% + 0.5 \times 5\% = 5.5\%$.
$\mathrm{Var}(R_P) = (0.5)^2(0.17)^2 + (0.5)^2(0.26)^2 + 2(0.5)(0.5)(0.28)(0.17)(0.26) = 0.0072 + 0.0169 + 0.0062 = 0.0303$, so $\mathrm{SD}(R_P) = \sqrt{0.0303} = 17.4\%$.

**Evaluate.** Giving up half a point of expected return cuts the volatility from 26% to 17.4%, almost down to Berkshire's own 17% while keeping more of Target's return. That is the point of portfolios: choose stocks with low correlation and similar expected returns, and you reach your target return at much lower risk.

</div>

*Study tip: write Equation 12.4 from memory three times before the practice set, saying "a squared, b squared, two a b rho, then root" as you write each piece.*

<div class="memo">

**Square the weights, double the cross, root at the end.** The three slips that lose the most marks, as one rule: weights get squared in the own-risk terms, the cross term carries a factor 2, and the answer is the square root (the question wants volatility, not variance).

</div>

<div class="warn">

**Three classic slips.** (1) Forgetting to square the weights in the first two terms. (2) Forgetting the factor 2 in the third term. (3) Reporting the variance as the answer; the question almost always wants the standard deviation, so take the square root. Also: Example 12.3 appears in the mock exam as "equal amounts in Microsoft and Alaska Air" with answer options 27.8 / 25.4 / 24.2 / 26.3%. Computed from the slide table (and stated on the slides themselves) the answer is **26.3%**; the mock's printed key says 27.8%, which cannot be reproduced from any numbers in the slides. If this question appears, compute, answer 26.3%, and show your working.

</div>

## 4. What happens at $\rho = +1$, $0$ and $-1$

The correlation only touches the third term, so you can see the whole story by holding everything else fixed. Take two stocks that each have volatility 43% (textbook problem 16, Arbor Systems and Gencore), equal weights 0.5/0.5.

| $\rho$ | Third term $2(0.5)(0.5)\rho(0.43)(0.43)$ | $\mathrm{Var}(R_P)$ | $\mathrm{SD}(R_P)$ |
|---|---|---|---|
| $+1$ | $+0.0925$ | $0.1849$ | $43.00\%$ |
| $+0.5$ | $+0.0462$ | $0.1387$ | $37.24\%$ |
| $0$ | $0$ | $0.0925$ | $30.41\%$ |
| $-0.5$ | $-0.0462$ | $0.0462$ | $21.50\%$ |
| $-1$ | $-0.0925$ | $0$ | $0.00\%$ |

(First two terms together: $0.25 \times 0.1849 + 0.25 \times 0.1849 = 0.0925$, so here $\mathrm{Var}(R_P) = 0.0925\,(1 + \rho)$.)

*Study tip: cover the right-hand two columns and reproduce them from $0.0925\,(1 + \rho)$; then explain to yourself in one sentence why the $\rho = +1$ row gives exactly 43%.*

Three facts to remember:

- **$\rho = +1$:** the portfolio volatility equals the weighted average of the two volatilities ($0.5 \times 43\% + 0.5 \times 43\% = 43\%$). This is the *only* case with no diversification benefit. For any $\rho < 1$ the portfolio volatility is strictly below the weighted average. The book states the general rule as $\mathrm{SD}(R_P) = \sum_i w_i\,\mathrm{SD}(R_i)\,\mathrm{Corr}(R_i,R_P) < \sum_i w_i\,\mathrm{SD}(R_i)$: each stock contributes its own volatility scaled by its correlation with the portfolio, so the sum falls short of the weighted average unless every correlation is $+1$. This is the answer to Critical Thinking question 3: the risk of a portfolio is not the weighted average of the risks because diversification eliminates the independent risks.
- **$\rho = 0$:** the cross term vanishes; $\mathrm{Var}(R_P) = w_1^2 \mathrm{SD}_1^2 + w_2^2 \mathrm{SD}_2^2$. (This is the mock-exam IBM/Microsoft question.)
- **$\rho = -1$:** the two stocks are perfect hedges. With equal volatilities and equal weights the variance is exactly zero: a risk-free portfolio built from two risky stocks. (With unequal volatilities you need unequal weights to get to zero, but some reduction is always possible.)

Now look at the same story drawn as a curve: every point is one mix of stock A and stock B, with the portfolio's volatility along the bottom and its expected return up the side.

<div data-diagram="two-stock"></div>

At $\rho = +1$ the mixes form a straight line between A and B (volatility is then a plain weighted average); as $\rho$ falls the curve bows to the left, delivering the same return with less risk, and at $\rho = -1$ it touches zero volatility.

## 5. Large portfolios and the role of average correlation

Add a third, fourth, … stock and the same logic continues: the variance of an equally weighted portfolio of $n$ stocks has $n$ "own-risk" terms, each with weight $(1/n)^2$, and $n(n-1)$ cross terms. As $n$ grows the own-risk terms shrink toward zero and what remains is driven by the **average covariance (average correlation)** between the stocks. So:

- The volatility of a large, well-diversified portfolio is determined by how correlated the stocks are, not by how volatile each one is. Independent (firm-specific) risk is diversified away; the common (market) risk is not.
- If stocks were completely uncorrelated (the "type I firms" in the mock exam), the portfolio volatility would fall like $\mathrm{SD}/\sqrt{n}$: with 20 independent firms, each with volatility 22.91%, the portfolio volatility is $22.91\%/\sqrt{20} = 5.12\%$. If they all move together ("type S firms", $\rho = 1$), there is no reduction at all and the portfolio of 20 firms still has volatility 22.91%.
- Realistic stocks sit in between: the book's typical large stock has a volatility of about 40% and a typical correlation with other large stocks of about 0.25 to 0.3 (the textbook's Figure 12.4 uses 0.28; every pair in the slides' Table 12.3 is positive). That is why the volatility of a diversified stock portfolio flattens out at a floor well above zero: the market risk. This is why the volatility of an individual stock is higher than the volatility of a well-diversified portfolio (a true/false question in the mock exam: **true**).

The book's formula for an equally weighted portfolio of $n$ stocks (book formula; may not be on the slides) is $\mathrm{Var}(R_P) = \frac{1}{n}(\text{average variance}) + \left(1 - \frac{1}{n}\right)(\text{average covariance})$. As $n$ grows the first term vanishes and the variance converges to the average covariance, so the floor is $\sqrt{\text{average covariance}}$: with 40% volatilities and correlation 0.28 (the textbook's Figure 12.4) it is $\sqrt{0.28} \times 40\% = 21.2\%$. The figure's own table shows the path: 1 stock 40.0%, 2 stocks 32.0%, 3 stocks 28.8%, 5 stocks 26.0%, 10 stocks 23.7%, 30 stocks 22.1%, 100 stocks 21.5%, 1,000 stocks 21.2%. Nearly half of a single stock's volatility is diversified away; the benefit is largest at the start (one to two stocks: 8 points; four to five: 1.1 points) and almost all of it is reached with about 30 stocks. The floor depends only on the correlation: a portfolio of stocks from one industry (correlation 0.60) bottoms out at $\sqrt{0.60} \times 40\% = 31.0\%$, while an international portfolio (correlation 0.10) reaches $\sqrt{0.10} \times 40\% = 12.6\%$. Lower correlation, lower floor.

<div class="tip">

**Exam habit for any two-stock volatility question.** Write the five inputs first: $w_1, w_2, \mathrm{SD}_1, \mathrm{SD}_2, \rho$ (convert covariance to correlation or just use $2 w_1 w_2 \mathrm{Cov}$). Compute the three terms on separate lines, add, take the square root, and finish with one sentence comparing the result with the weighted average of the two volatilities. That sentence is where the "evaluate" marks are.

</div>

<div class="recall">

1. Write Equation 12.4 from memory, then say it in the "(a + b)² with a correlation knob" form.
2. Two stocks each have volatility 20%; you hold them 50/50 with $\rho = 0$. Portfolio volatility? And with $\rho = +1$?
3. Covariance between two stocks is 0.024; their volatilities are 20% and 30%. What is the correlation?
4. In one sentence: why is the volatility of a portfolio *not* the weighted average of the volatilities?
5. Name the three classic slips in the two-stock formula.

<details class="solution"><summary>Show answers</summary>

1. $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\rho\sigma_1\sigma_2$; with $a = w_1\sigma_1$, $b = w_2\sigma_2$: $a^2 + b^2 + 2ab\rho$; volatility is the square root.
2. $\rho = 0$: $\sqrt{0.25 \times 0.04 + 0.25 \times 0.04} = \sqrt{0.02} = 14.14\%$. $\rho = +1$: $0.5 \times 20\% + 0.5 \times 20\% = 20\%$ (the weighted average).
3. $\rho = 0.024/(0.20 \times 0.30) = 0.024/0.06 = 0.40$.
4. Because diversification eliminates the independent (firm-specific) risks, so the portfolio's risk is below the weighted average whenever $\rho < 1$ (Critical Thinking 3).
5. Not squaring the weights; dropping the factor 2 on the cross term; reporting the variance instead of its square root.

</details>
</div>

<div class="tip">

**In the book:** §12.2 The Volatility of a Portfolio, pp. 367–374 (PDF 396–403), **Must read** (all four subsections; skip the Using Excel box on p. 371 and the Markowitz box on p. 374). Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
