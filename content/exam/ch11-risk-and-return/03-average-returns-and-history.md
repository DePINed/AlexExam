# Average returns and what history tells us

## Why we average

One year's return tells you what happened once. To say anything about what a stock or an asset class *tends* to do, you summarise many years into one number: the average annual return. There are two ways to average, and the exam expects you to know both and to know when each is right.

Look at the chart below and compare the *steepness* of the lines rather than their wiggles.

<div data-diagram="growth-of-100"></div>

*Each line is 96 yearly returns compounded together. On this logarithmic scale the overall slope of a line is its geometric (compound) average return per year, and the jaggedness is the volatility that lesson 04 measures. Steeper means higher average return; small stocks are the steepest and the roughest line. (The chart is stylised; the exact end values from the slide are in the table further down.)*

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

A handy size check for that gap (standard term; may not be on the slides): when returns are roughly normal, **geometric average ≈ arithmetic average − ½ × variance**. For the S&P 500 (12.2% average, 19.7% volatility): $0.122 - \tfrac{1}{2}(0.197)^2 = 0.122 - 0.0194 \approx 10.3\%$, which is exactly the compound figure in the history table below.

<div class="memo">

**"Arithmetic to forecast, geometric for the past."** The arithmetic average estimates expected return; the geometric (compound annual) return tells how money actually grew, and is always lower when returns vary. If the question says "expect", "next year" or "best estimate", add and divide. If it says "actually earned", "grew from … to …" or asks for an ending value, multiply the $(1+R)$s.

</div>

<div class="key">

**Worked example (problem 16).** A stock returned 5%, −2%, 4%, 8% and −1% over five periods (the book's problem says five *months*; the arithmetic is the same, and lesson 04 shows how monthly figures are annualised).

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

<div class="memo">

**"Lose half, need double."** A −50% year followed by +50% leaves you at 75 cents on the euro: arithmetic average 0%, geometric average $\sqrt{0.5 \times 1.5} - 1 = -13.4\%$. That is *why* the geometric average is lower whenever returns vary, and why the gap is biggest for the wildest series (small stocks).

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

*Study tip: cover the three right-hand columns and reproduce the ranking plus the four averages (18.6, 12.2, 6.2, 3.3) from memory. Both mock exams test the ranking as true/false.*

**What the five portfolios are** (book definitions; may not be on the slides). *S&P 500*: 90 large US stocks up to 1957, 500 after that. *Small stocks*: NYSE stocks whose market capitalisation is in the bottom 20%, rebalanced quarterly. *World portfolio*: international stocks from the major markets of North America, Europe and Asia. *Corporate bonds*: long-term AAA-rated US corporate bonds with maturities of about 20 years. *Treasury bills*: one-month US T-bills. All figures reinvest dividends and interest and ignore transaction costs. The book also quotes the **compound annual returns** that correspond to the ending values: small stocks 12.78%, S&P 500 10.35%, corporate bonds 6.00%, T-bills 3.2%, each below its arithmetic average because returns are volatile.

**The best long-run investment was a disaster when the money was needed** (book point; may not be on the slides). The course book's own illustration: great-grandparents who put \$100 into small stocks at the end of 1925 for a retirement in 1940 would have had only \$144, against \$217 from corporate bonds, and would have watched the account fall to \$15 in June 1932 (Table 11.1 shows the string of large negative small-stock returns in 1929–31). Treasury bills, by contrast, never had a losing year in the Depression. The book's lesson is that investors dislike losses most in bad times, when they need their savings, so an asset that does badly in bad times must offer a higher return; this is the idea that becomes "systematic risk" in lesson 06. (The sibling text adds that even over 5-, 10- and 20-year horizons stocks sometimes underperformed bonds, and that in 2007–09 every stock portfolio lost more than half its value.)

Three things the examiner wants you to take from this:

1. **Ranking.** Over the long run, small stocks earned the highest return, then large stocks (S&P 500), then corporate bonds, then Treasury bills. Stocks beat bonds on average.
2. **Trade-off.** The ranking by return is exactly the ranking by volatility. The slide's own annotations: small stocks lost 92% in 1928–32 (the S&P 500 lost 84%) and 67% in 2007–09 (S&P 500: 51%); T-bills never had a losing year. Investors demand a higher return for investments with larger fluctuations **because they do not like risk** (they are **risk averse**). Critical-thinking question 1: the historical relation between volatility and return tells us investors are risk averse.
3. **Averages hide the ride.** The arithmetic average of the S&P 500 is 12.2%, but \$100 growing to \$1,273,189 over 96 years corresponds to a geometric average of only about 10.3% per year. The lecturer's slide quotes "approximately 10%" for the long-run US stock market; both numbers are right, they just answer different questions.

<div class="memo">

**The history ladder: "Smaller is scarier, corporates calmer, T-bills tame."** Small stocks > large stocks (S&P 500) > corporate bonds > Treasury bills, in average return AND in volatility. One ladder, two rankings, same order: that is the risk–return trade-off, and it exists because investors are risk averse.

</div>

<div class="memo">

**"12 on average, 10 in your pocket."** For the S&P 500, 12.2% is the arithmetic average (use it to forecast a year); about 10% is the geometric average (what \$100 actually compounded at, the slide's "approximately 10%"). When two sources quote different long-run stock returns, this is usually why.

</div>

<div class="warn">

**Do not over-read the "T-bills are safe" story.** T-bills had no negative *nominal* years, but their line barely stays above the CPI line: after inflation they earned almost nothing. "Low risk" in this chapter means low volatility of returns, not protection of purchasing power.

</div>

<div class="recall">

Answer on paper, from memory, before opening the answers.

1. Write both average formulas and say in one phrase what each is for.
2. Two years: +20% then −20%. Arithmetic average? Geometric average? How much of your money is left?
3. Rank the four asset classes by average return 1926–2021 and give the four numbers.
4. Is the ranking by volatility the same? What does that tell you about investors?
5. A friend says "the S&P 500 returned 12% a year, so \$100 should have become $100 \times 1.122^{96}$". What is wrong?

<details class="solution"><summary>Show answers</summary>

1. Arithmetic $\bar{R} = \frac{1}{T}\sum R_t$: to forecast / estimate the expected return. Geometric $[\prod(1+R_t)]^{1/T} - 1$: what you actually earned per year.
2. Arithmetic $0\%$. Geometric $\sqrt{1.20 \times 0.80} - 1 = \sqrt{0.96} - 1 = -2.02\%$. You have 96% of your money left.
3. Small stocks 18.6% > S&P 500 12.2% > corporate bonds 6.2% > Treasury bills 3.3%.
4. Yes (38.6% > 19.7% > 6.3% > 3.1%): higher return came with higher volatility, so investors are risk averse and demand a premium for fluctuations.
5. 12.2% is the arithmetic average; money compounds at the geometric average (about 10.3%), which gives the actual \$1.27 million. Growing at the arithmetic rate overstates the ending value.

</details>
</div>

<div class="tip">

**In the book:** §11.1 A First Look at Risk and Return, pp. 334–336 (PDF 363–365), **Must read**; §11.2 Average Annual Returns and the box Arithmetic Average Returns Versus Compound Annual Returns, pp. 339–341 (PDF 368–370), **Must read**. Full reading plan: [Read in the book](/chapters/ch11-risk-and-return/read-in-the-book).

</div>
