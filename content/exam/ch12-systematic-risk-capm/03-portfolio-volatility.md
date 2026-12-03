# The volatility of a portfolio: covariance, correlation and the two-stock formula

The return of a portfolio is a weighted average. Its risk is **not**. When you combine stocks, part of their risk cancels out, and how much cancels depends on how the stocks move together. This lesson builds that idea step by step, ending with the formula the slides use in Example 12.3.

## 1. The idea: diversification depends on co-movement

Table 12.2 in the slides shows three hypothetical stocks (North Air, West Air, Texas Oil) with the **same** average return (10%) and the **same** volatility. Yet:

- a 50/50 portfolio of the two airlines is only slightly less volatile than either airline, because airlines move together (when one does well, so does the other);
- a 50/50 portfolio of West Air and Texas Oil is *much* less volatile than either stock, because when airlines did badly the oil stock did well, and vice versa.

Two lessons the slides state explicitly:

1. Combining stocks into a portfolio reduces risk through diversification.
2. The amount of risk eliminated depends on the degree to which the stocks move together.

So the **volatility of a portfolio** (its total risk, measured as standard deviation) depends on three things: the risk of each stock, the weights, and the co-movement of the stocks.

## 2. Measuring co-movement: covariance and correlation

**Covariance**, $\mathrm{Cov}(R_i, R_j)$, is the expected product of the two stocks' deviations from their means. Positive when they tend to move in the same direction, negative when they move opposite. Its units (percent squared) are hard to interpret, so we scale it.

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

<div class="warn">

**Three classic slips.** (1) Forgetting to square the weights in the first two terms. (2) Forgetting the factor 2 in the third term. (3) Reporting the variance as the answer; the question almost always wants the standard deviation, so take the square root. Also: Example 12.3 appears in the mock exam as "equal amounts in Microsoft and Alaska Air" with answer options 27.8 / 25.4 / 24.2 / 26.3%. Computed from the slide table the answer is **26.3%**; the mock's printed key says 27.8%, so trust your calculation, not a memorised letter.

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

(First two terms together: $0.25 \times 0.1849 + 0.25 \times 0.1849 = 0.0925$.)

Three facts to remember:

- **$\rho = +1$:** the portfolio volatility equals the weighted average of the two volatilities ($0.5 \times 43\% + 0.5 \times 43\% = 43\%$). This is the *only* case with no diversification benefit. For any $\rho < 1$ the portfolio volatility is strictly below the weighted average. This is the answer to Critical Thinking question 3: the risk of a portfolio is not the weighted average of the risks because diversification eliminates the independent risks.
- **$\rho = 0$:** the cross term vanishes; $\mathrm{Var}(R_P) = w_1^2 \mathrm{SD}_1^2 + w_2^2 \mathrm{SD}_2^2$. (This is the mock-exam IBM/Microsoft question.)
- **$\rho = -1$:** the two stocks are perfect hedges. With equal volatilities and equal weights the variance is exactly zero: a risk-free portfolio built from two risky stocks. (With unequal volatilities you need unequal weights to get to zero, but some reduction is always possible.)

<div data-diagram="two-stock"></div>

*Portfolio volatility against the weight in stock A. Move the correlation slider: at $\rho = +1$ the curve is a straight line (no benefit); as $\rho$ falls the curve bows downward, and at $\rho = -1$ it touches zero.*

## 5. Large portfolios and the role of average correlation

Add a third, fourth, … stock and the same logic continues: the variance of an equally weighted portfolio of $n$ stocks has $n$ "own-risk" terms, each with weight $(1/n)^2$, and $n(n-1)$ cross terms. As $n$ grows the own-risk terms shrink toward zero and what remains is driven by the **average covariance (average correlation)** between the stocks. So:

- The volatility of a large, well-diversified portfolio is determined by how correlated the stocks are, not by how volatile each one is. Independent (firm-specific) risk is diversified away; the common (market) risk is not.
- If stocks were completely uncorrelated (the "type I firms" in the mock exam), the portfolio volatility would fall like $\mathrm{SD}/\sqrt{n}$: with 20 independent firms, each with volatility 22.91%, the portfolio volatility is $22.91\%/\sqrt{20} = 5.12\%$. If they all move together ("type S firms", $\rho = 1$), there is no reduction at all and the portfolio of 20 firms still has volatility 22.91%.
- Realistic stocks sit in between (average correlations around 0.2 to 0.4), which is why the volatility of a diversified stock portfolio flattens out at a floor well above zero: the market risk. This is why the volatility of an individual stock is higher than the volatility of a well-diversified portfolio (a true/false question in the mock exam: **true**).

<div class="tip">

**Exam habit for any two-stock volatility question.** Write the five inputs first: $w_1, w_2, \mathrm{SD}_1, \mathrm{SD}_2, \rho$ (convert covariance to correlation or just use $2 w_1 w_2 \mathrm{Cov}$). Compute the three terms on separate lines, add, take the square root, and finish with one sentence comparing the result with the weighted average of the two volatilities. That sentence is where the "evaluate" marks are.

</div>
