# Measuring risk: expected return, variance and volatility

## The idea in plain language

Risk is the possibility that the return turns out different from what you expected (critical-thinking question 4; slide 2: "the uncertainty surrounding future investment returns, including the possibility of losses"). To measure it you need two numbers: the centre of the possible outcomes (the **expected return**) and how widely the outcomes spread around that centre (the **variance**, and its square root the **standard deviation**, which in finance is called **volatility**).

There are two settings, and the exam uses both:

- **A probability distribution.** You are told the possible returns and their probabilities (for example "70% chance of +20%, 30% chance of −30%"). This is the type S / type I setting from the mock exam.
- **Historical data.** You are given a list of past yearly returns and asked for the average, variance and standard deviation. This is the Ford / S&P 500 setting.

The logic is identical: find the centre, measure the squared distances from it, average those squared distances, take the square root. Why square? Because the plain deviations from an average always add up to zero, so they would tell you nothing; squaring makes them all positive. Squaring puts the variance in "percent squared", which is why the final square root matters: it brings the number back to percent. The book's phrase for what the standard deviation captures: how often will we miss the mark, and how far off will we be? Only the weights differ. With a distribution the probabilities are the weights. With historical data every year gets the same weight: $1/T$ for the average, and $1/(T-1)$ for the variance (the reason is explained below).

Watch the four moves below on a five-year series before you read the formulas; the formulas are just these moves written down.

<div data-diagram="variance-steps"></div>

*Spread (deviations from the mean), square them, share them out by $T-1$, square-root: the result is the volatility, back in the same units as the returns.*

<div class="memo">

**"Risk is the size of the surprise."** Expected return = the centre you plan around; volatility = how far a typical year lands from that centre. Two investments with the same expected return: the risk-averse investor takes the one with the smaller volatility.

</div>

## Setting 1: from a probability distribution

**Expected return** is the probability-weighted average of the possible returns:

$$
E[R] = \sum_R p_R \times R
$$

**Variance** is the probability-weighted average of the squared deviations from the expected return, and **standard deviation (volatility)** is its square root:

$$
\mathrm{Var}(R) = \sum_R p_R\,(R - E[R])^2 \qquad \mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}
$$

<div class="key">

**Worked example (mock exam, type S firm).** A firm has a 70% probability of a 20% return and a 30% probability of a −30% return.

Expected return: $E[R] = 0.7 \times 0.20 + 0.3 \times (-0.30) = 0.14 - 0.09 = 0.05 = 5\%$.

Variance table:

| $p_R$ | $R$ | $R - E[R]$ | $(R - E[R])^2$ | $p_R (R - E[R])^2$ |
|---|---|---|---|---|
| 0.7 | 0.20 | 0.15 | 0.0225 | 0.01575 |
| 0.3 | −0.30 | −0.35 | 0.1225 | 0.03675 |
| | | | **Var** | **0.05250** |

$\mathrm{SD}(R) = \sqrt{0.0525} = 0.2291 = 22.91\%$.

So the firm offers 5% on average with a volatility of 22.91%. (The mock's answer: B, 22.91%. Keep this number: lesson 06 reuses it.)

</div>

<div class="memo">

**"Probabilities are the weights, and there is no toll."** With a distribution, multiply each squared deviation by its probability and add; do not divide by anything afterwards and never by $T-1$. Nothing was estimated, so nothing needs correcting.

</div>

## Setting 2: from historical data (slides Eq. 11.3 to 11.5)

Step 1, average (this estimates the expected return):

$$
\bar{R} = \frac{1}{T}(R_1 + R_2 + \dots + R_T)
$$

Step 2, variance. Average the squared deviations, but divide by $T - 1$, not $T$:

$$
\mathrm{Var}(R) = \frac{1}{T-1}\left[(R_1 - \bar{R})^2 + (R_2 - \bar{R})^2 + \dots + (R_T - \bar{R})^2\right]
$$

Step 3, standard deviation (volatility):

$$
\mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}
$$

Why $T - 1$? Because you estimated the mean from the same data. The deviations from the sample mean are a little smaller than the deviations from the true (unknown) mean would be, and dividing by $T-1$ corrects for that. The mock exam says "calculated from this sample" for exactly this reason. **Always use $T - 1$ for historical data.**

<div class="memo">

**Variance in four moves: "Spread, Square, Share, Square-root".** Deviations from the mean, square them, share them out by $T-1$ (you lose one for the mean), square-root to get volatility. Volatility speaks the same language as returns (%), variance does not (%²).

</div>

*Study tip: write the four moves and the three formulas from memory three times before you open the practice set. The method marks are in the table, not in the final number.*

<div class="key">

**Worked example (slides, Example 11.3: S&P 500, 2005–2009).** Returns: 4.9%, 15.8%, 5.5%, −37.0%, 26.5%.

Average: $\bar{R} = (0.049 + 0.158 + 0.055 - 0.370 + 0.265)/5 = 0.157/5 = 0.0314 = 3.1\%$.

Variance table (deviations from 0.0314):

| Year | $R_t$ | $R_t - \bar{R}$ | $(R_t - \bar{R})^2$ |
|---|---|---|---|
| 2005 | 0.049 | 0.0176 | 0.000310 |
| 2006 | 0.158 | 0.1266 | 0.016028 |
| 2007 | 0.055 | 0.0236 | 0.000557 |
| 2008 | −0.370 | −0.4014 | 0.161122 |
| 2009 | 0.265 | 0.2336 | 0.054569 |
| | | **Sum** | **0.232585** |

$\mathrm{Var}(R) = 0.232585 / (5 - 1) = 0.0581$ and $\mathrm{SD}(R) = \sqrt{0.0581} = 0.2411 = 24.1\%$.

**What it means (slide 12).** Our best estimate of the expected return of the S&P 500 is its average, 3.1%, but it is risky: a volatility of 24.1% means returns typically land anywhere from roughly $3.1\% - 24.1\% = -21\%$ to $3.1\% + 24.1\% = 27.2\%$ in a "normal" year, and 2008 shows they can go much further.

</div>

<div class="warn">

**Book detail on this example.** The course book (Example 11.3) uses exactly these five years and adds that Treasury bills averaged 2.0% over 2005–2009, so the S&P 500 earned $3.1\% - 2.0\% = 1.1\%$ more than T-bills on average; it also notes that an average over just five years is an imprecise estimate and that more data gives more precision. The newer sibling edition runs the same example over 2005–2021 (average 12.0%, volatility 16.7%); if a question quotes those figures they are correct for their own period. The method is identical.

**Two boxes from the book worth knowing.** *Common mistake*: divide by $T-1$, not $T$; and you are not finished at the variance, take the square root. *Using Excel*: the sample standard deviation (Eq. 11.4–11.5, divisor $T-1$) is Excel's **STDEV** function; **STDEVP** divides by $T$ and assumes you know the true mean, so it is the wrong one for historical returns. *Footnote*: if the returns are monthly rather than annual, annualise by multiplying the variance by 12 and the standard deviation by $\sqrt{12}$ (the average monthly return is multiplied by 12).

</div>

<div class="key">

**Worked example (mock exam, Ford).** Quarterly returns 20%, 30%, 30%, 20%. Standard deviation from this sample?

Average $= (0.20 + 0.30 + 0.30 + 0.20)/4 = 0.25$. Every deviation is $\pm 0.05$, squared $0.0025$, sum $0.0100$.

$\mathrm{Var} = 0.0100/(4-1) = 0.003333$; $\mathrm{SD} = \sqrt{0.003333} = 0.0577 = 5.77\%$ (answer A). Dividing by 4 instead gives 5.00%, which is not among the options at all (the mock's distractors are 5.20%, 6.06% and 4.62%); if your answer is not on the list, check your divisor first.

</div>

<div class="key">

**Worked example (module-guide problem 18 = mock question 20).** Four years of returns: −4%, 28%, 12%, 4%.

(a) Average $= (-0.04 + 0.28 + 0.12 + 0.04)/4 = 0.40/4 = 0.10 = 10\%$.

(b) Deviations: −0.14, 0.18, 0.02, −0.06. Squares: 0.0196, 0.0324, 0.0004, 0.0036. Sum 0.0560. $\mathrm{Var} = 0.0560/3 = 0.01867$.

(c) $\mathrm{SD} = \sqrt{0.01867} = 0.1366 = 13.66\%$. Mock answer: A.

</div>

## Units and reading the numbers

- The variance is in "percent squared", which means nothing to anyone. That is why the slides call standard deviation "the most common measure of investment risk": it is in the same units as the return. **Always report the SD as a percentage**, and the variance as a decimal (0.01867), not as a percentage.
- Two assets with the same average but different volatility: the one with lower volatility is preferred by a risk-averse investor.
- Slide 13's five-step recipe is your exam checklist: (1) mean, (2) deviations, (3) square them, (4) average the squares (divide by $T-1$ for a sample), (5) square root.

<div class="memo">

**"Decimals in, percent out."** Work the whole table in decimals ($14\%$ is $0.14$, its square is $0.0196$). Report the variance as that decimal (0.0187) and only the SD as a percentage (13.66%). If a variance ever looks like "1.87%" or "186.7", you mixed the units.

</div>

<div class="warn">

**Common mistakes.**
- Squaring the deviations in percent and forgetting the units: $(14\%)^2 = 0.0196$, not 196. Work in decimals from the start.
- Taking the square root of the sum before dividing, or stopping at the variance and never taking the square root at all (the book's second "common mistake").
- Reporting the variance as "1.87%". It is 0.01867 (or, if you insist, 186.7 %²). Write 0.0187.
- Using $T$ instead of $T-1$ with historical data. (With a probability distribution there is no $T-1$: the probabilities are the weights.)

</div>

<div class="tip">

**Exam habit.** Draw the table every time: one row per year (or per outcome), columns for the return, the deviation, the squared deviation (and the probability-weighted square if it is a distribution). Total the last column, divide by $T-1$ (or not, for a distribution), square-root. The table is where the method marks are.

</div>

<div class="recall">

Answer on paper, from memory, before opening the answers.

1. Say the four moves of the variance, and write the three historical formulas (average, variance, SD).
2. Three yearly returns: 10%, 0%, 20%. Average, variance and volatility?
3. A stock returns +30% or −10%, each with probability 0.5. Expected return and volatility?
4. Why $T-1$ for history but not for a distribution?
5. A classmate writes "variance = 2.25%, SD = 1.5%". Which number is wrong and what should it be?

<details class="solution"><summary>Show answers</summary>

1. Spread, Square, Share, Square-root. $\bar{R} = \frac{1}{T}\sum R_t$; $\mathrm{Var}(R) = \frac{1}{T-1}\sum (R_t - \bar{R})^2$; $\mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}$.
2. Average $0.30/3 = 10\%$; deviations $0, -0.10, 0.10$; squares sum $0.02$; $\mathrm{Var} = 0.02/2 = 0.01$; $\mathrm{SD} = 10\%$.
3. $E[R] = 0.5(0.30) + 0.5(-0.10) = 10\%$; deviations $\pm 0.20$, squares $0.04$; $\mathrm{Var} = 0.04$; $\mathrm{SD} = 20\%$.
4. With history the mean was estimated from the same data, so you lose one degree of freedom; with a distribution the probabilities are the weights and nothing was estimated.
5. The SD. A variance of 0.0225 gives $\mathrm{SD} = \sqrt{0.0225} = 15\%$; and the variance should be written 0.0225, not "2.25%".

</details>
</div>

<div class="tip">

**In the book:** §11.2 The Variance and Volatility of Returns (Example 11.3) with the Common Mistake box, pp. 342–344 (PDF 371–373), **Must read**; Using Excel box on the standard deviation, p. 344 (PDF 373), **Skim**. Full reading plan: [Read in the book](/chapters/ch11-risk-and-return/read-in-the-book).

</div>
