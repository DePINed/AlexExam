# Average returns and what history tells us

## Why we average

One year's return tells you what happened once. To say anything about what a stock or an asset class *tends* to do, you summarise many years into one number: the average annual return. There are two ways to average, and the exam expects you to know both and to know when each is right.

## Arithmetic average (book Eq. 11.3)

$$
\bar{R} = \frac{1}{T}\,(R_1 + R_2 + \dots + R_T)
$$

Add the $T$ yearly returns and divide by $T$. This is the **average annual return** on the slides and in Table 11.2. It is the best estimate of the return you can **expect in any single year** (if the past is a fair guide to the future), and it is the number used to build the variance in lesson 04.

## Geometric average (on your formula sheet)

$$
\text{Geometric average return} = \left[(1 + R_1)(1 + R_2)\cdots(1 + R_T)\right]^{1/T} - 1
$$

Multiply the growth factors $(1 + R_t)$, take the $T$-th root, subtract 1. This is the constant yearly return that would have turned your starting money into your ending money. It describes **what you actually earned per year** over the whole holding period. It is always less than or equal to the arithmetic average, and the gap grows with volatility.

<div class="key">

**Worked example (problem 16).** A stock returned 5%, −2%, 4%, 8% and −1% over five years.

Arithmetic average: $(0.05 - 0.02 + 0.04 + 0.08 - 0.01)/5 = 0.14/5 = 0.028 = 2.80\%$.

Geometric average: $(1.05)(0.98)(1.04)(1.08)(0.99) = 1.1442$; $1.1442^{1/5} = 1.0273$; so $2.73\%$.

On a calculator: take $\ln(1.1442) = 0.1347$, divide by 5 to get $0.02694$, then $e^{0.02694} = 1.0273$. Or use the $x^{1/y}$ (or $\sqrt[y]{x}$) key with $y = 5$.

</div>

<div class="key">

**Worked example (problem 12, the exam's favourite "which average" question).** Ten annual returns: −19.93%, 16.6%, 18.0%, −50.0%, 43.3%, 1.2%, −16.5%, 45.6%, 45.2%, −3.0%.

(a) Arithmetic average $= 0.8047/10 = 0.0805 = 8.05\%$.

(b) Product of growth factors: $(0.8007)(1.166)(1.18)(0.50)(1.433)(1.012)(0.835)(1.456)(1.452)(0.97) = 1.3678$. Geometric average $= 1.3678^{1/10} - 1 = 1.0318 - 1 = 3.18\%$ (the solution manual rounds the product to 1.367 and reports 3.19%; either is fine if you state your rounding).

(c) \$100 invested at the start grew to $100 \times 1.3678 = \$136.78$. You get this straight from the product in (b): no averaging needed.

Why such a gap (8.05% vs 3.18%)? The −50% year. Losing half requires a +100% year to get back to even, and the arithmetic average hides that. The geometric average does not.

</div>

<div class="tip">

**Exam habit: which average?** If the question says "what return should you expect next year" or "best estimate of the expected return" → **arithmetic**. If it says "what did you actually earn per year", "the return that would have grown your money from A to B", or asks for the ending value → **geometric** (or just the product of the growth factors). Problem 17 in the book asks exactly this: the arithmetic average assumes you reset your investment each year; the geometric average represents how the investment actually performed.

</div>

## What history says about the asset classes (slides, Figure 11.1 and 11.3)

The slides show the value of \$100 invested at the end of 1925 in five portfolios, and the average annual return of each over 1926–2021. The volatilities (standard deviations of the yearly returns, Figure 11.4) complete the picture.

| Investment (1926–2021) | \$100 grew to | Average annual return | Volatility (SD) |
|---|---|---|---|
| Small stocks | about \$10,323,000 | 18.6% | 38.6% |
| S&P 500 (large US stocks) | about \$1,273,000 | 12.2% | 19.7% |
| World portfolio | about \$417,000 | (between S&P 500 and bonds) | |
| Corporate bonds | about \$26,900 | 6.2% | 6.3% |
| Treasury bills | about \$2,150 | 3.3% | 3.1% |
| CPI (inflation) | about \$1,560 | | |

Three things the examiner wants you to take from this (both mock exams ask them as true/false):

1. **Ranking.** Over the long run, small stocks earned the highest return, then large stocks (S&P 500), then corporate bonds, then Treasury bills. Stocks beat bonds on average.
2. **Trade-off.** The ranking by return is exactly the ranking by volatility. Small stocks lost 92% in 1928–32 and 67% in 2007–09; T-bills never had a losing year. Investors demand a higher return for investments with larger fluctuations **because they do not like risk** (they are **risk averse**). Critical-thinking question 1: the historical relation between volatility and return tells us investors are risk averse.
3. **Averages hide the ride.** The arithmetic average of the S&P 500 is 12.2%, but \$100 growing to \$1,273,189 over 96 years corresponds to a geometric average of only about 10.3% per year. The lecturer's slide quotes "approximately 10%" for the long-run US stock market; both numbers are right, they just answer different questions.

<div class="warn">

**Do not over-read the "T-bills are safe" story.** T-bills had no negative *nominal* years, but their line barely stays above the CPI line: after inflation they earned almost nothing. "Low risk" in this chapter means low volatility of returns, not protection of purchasing power.

</div>
