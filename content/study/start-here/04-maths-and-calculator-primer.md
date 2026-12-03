# Maths and calculator primer: the ten skills every calculation in this exam uses

Ten minutes, one pass, then keep it open beside the practice sets. Nothing here is harder than school arithmetic; the exam only combines these ten moves in different orders. Each skill has a one-line idea, a worked example with the exact keys to press on a scientific calculator, and one to try yourself. Key names vary a little between calculators: the power key is marked $x^y$, $y^x$, $\wedge$ or $x^{\square}$; the root key is $\sqrt{}$; the sign-change key is $(-)$ or $+/-$.

If you have a **financial calculator** (the course book uses the TI BA II Plus), the two pages **The financial calculator (1) and (2)** in *The formula sheet, decoded* have a working simulator that shows the exact button sequence for every calculation type in the exam, including the TVM keys that replace the annuity-factor arithmetic below.

## 1. Percent and decimal

**Idea.** A percent is a number divided by 100. Enter and compute in decimals, convert back to percent only for the final answer: $20\% = 0.20$, $3\% = 0.03$, $0.125 = 12.5\%$.

**Worked.** 15% of 80: `0.15 × 80 =` gives 12.

**Squaring a percentage** is the classic slip. $(20\%)^2 = (0.20)^2 = 0.04$, which you may read as "4 percent-squared". If instead you square the number 20 you get 400 "percent-squared", which is also fine *as long as you square-root back in the same units*: $\sqrt{400} = 20\%$ and $\sqrt{0.04} = 0.20 = 20\%$. Never mix: $0.04$ and $400$ are the same quantity in different units, and adding them to anything is wrong.

**Try it.** Write 7.5% as a decimal, and compute $(0.30)^2$.

<details class="solution"><summary>Show answer</summary>

$7.5\% = 0.075$. $(0.30)^2 = 0.09$ (keys: `0.30 x² =`). In percent-point units: $30^2 = 900$, and $\sqrt{900} = 30\%$ again.

</details>

## 2. Order of operations

**Idea.** Powers first, then multiplication and division, then addition and subtraction; brackets override everything. Your calculator obeys this, so type the formula as written and the calculator does the rest; the danger is *you* writing $3 + 1.5 \times 6$ and pressing `=` after the 3.

**Worked.** CAPM: $3 + 1.5 \times 6$. Keys: `3 + 1.5 × 6 =` gives 12 (not 27, which is $(3 + 1.5) \times 6$). If you want to be safe, do the multiplication first: `1.5 × 6 =` 9, then `+ 3 =` 12.

**Try it.** $4 + 1.2 \times (10 - 4)$.

<details class="solution"><summary>Show answer</summary>

Brackets first: $10 - 4 = 6$. Then $1.2 \times 6 = 7.2$. Then $4 + 7.2 = 11.2$. Keys: `4 + 1.2 × ( 10 − 4 ) =`.

</details>

## 3. Powers: the $x^y$ key

**Idea.** $1.08^5$ means "multiply 1.08 by itself five times": what €1 becomes after five years at 8%. On the calculator: base, power key, exponent.

**Worked.** $1.08^5$: keys `1.08 x^y 5 =` (or `1.08 ^ 5 =`) gives $1.4693$. Check it is sensible: five years of 8% is a bit more than 40% because of compounding, and 1.47 is a bit more than 1.40. Yes.

**Try it.** $1.10^3$.

<details class="solution"><summary>Show answer</summary>

`1.10 x^y 3 =` gives $1.331$. (Three years of 10%: a bit more than 30%. Yes.)

</details>

## 4. Roots as fractional powers

**Idea.** The fifth root of a number is that number to the power $1/5 = 0.2$. The geometric average return on the formula sheet, $[(1+R_1)\cdots(1+R_T)]^{1/T} - 1$, is exactly this: a $T$-th root.

**Worked.** €1 grew to €1.50 in five years; what constant yearly rate did that? Fifth root of 1.5: keys `1.5 x^y ( 1 ÷ 5 ) =` gives $1.0845$, so the rate is $1.0845 - 1 = 0.0845 = 8.45\%$ a year. The brackets around `1 ÷ 5` are essential; without them the calculator computes $1.5^1 \div 5$.

**Try it.** The fourth root of 2 (a doubling in four years: what yearly rate?).

<details class="solution"><summary>Show answer</summary>

`2 x^y ( 1 ÷ 4 ) =` gives $1.1892$; the rate is $18.92\%$ a year. (Check: $1.1892^4 \approx 2$.)

</details>

## 5. Discount factors: $\dfrac{1}{(1+y)^N}$

**Idea.** This is what €1 received in $N$ periods is worth today at rate $y$ per period. It is always below 1. The bond formula and the annuity formula both contain it.

**Worked.** $y = 5\%$, $N = 10$: keys `1.05 x^y 10 =` gives $1.6289$; then `1/x` (or `x⁻¹`) gives $0.6139$. Alternative in one go: `1.05 x^y (−) 10 =` using the negative-exponent trick, $1.05^{-10} = 0.6139$. Write it down to four decimals: $0.6139$.

**Try it.** $y = 4\%$, $N = 5$.

<details class="solution"><summary>Show answer</summary>

`1.04 x^y 5 =` gives $1.2167$; `1/x` gives $0.8219$. (Five years away at 4%: worth about 82 cents on the euro. Sensible.)

</details>

## 6. The annuity factor: $\dfrac{1}{y}\left(1 - \dfrac{1}{(1+y)^N}\right)$

**Idea.** The present value of €1 received every period for $N$ periods. Multiply it by the coupon to get the value of all the coupons at once. It is built from the discount factor you just computed, in four steps: discount factor, one minus it, divide by $y$. Never try to type it in one line until you have done it in steps ten times.

**Worked.** $y = 5\%$, $N = 10$ (the same bond). Step 1: $1/(1.05)^{10} = 0.6139$ (skill 5). Step 2: $1 - 0.6139 = 0.3861$. Step 3: $0.3861 \div 0.05 = 7.7217$. Keys from the start: `1.05 x^y 10 = 1/x` (0.6139), `+/-` then `+ 1 =` (0.3861), `÷ 0.05 =` (7.7217). That 7.7217 is the annuity factor.

**Finishing a bond price with it.** A 10-year bond, 6% annual coupon, \$1,000 face, yield 5%: coupon $60$, so coupons are worth $60 \times 7.7217 = 463.30$; the face value is worth $1{,}000 \times 0.6139 = 613.91$; price $= 463.30 + 613.91 = \$1{,}077.21$ (\$1,077.22 with unrounded factors; either lands on the same option). Above par, as it must be: coupon 6% is above the yield 5%.

**Try it.** The annuity factor for $y = 6\%$, $N = 5$.

<details class="solution"><summary>Show answer</summary>

$1.06^5 = 1.3382$; $1/1.3382 = 0.7473$; $1 - 0.7473 = 0.2527$; $0.2527 \div 0.06 = 4.2117$, or $4.2124$ if you keep every decimal in the calculator. Both round to the same answer; this is why you keep four decimals and never fewer. (Five payments, each worth a bit less than €1 today: a factor a bit under 5. Sensible.)

</details>

## 7. Square roots

**Idea.** Volatility is the square root of variance; $\sqrt{}$ undoes the squaring. On most calculators you press $\sqrt{}$ *then* the number, on some the number first; test yours with $\sqrt{9} = 3$ before the exam.

**Worked.** Variance $0.04$: `√ 0.04 =` gives $0.20 = 20\%$. In percent-point units, variance 400: `√ 400 =` gives 20, read as 20%.

**Try it.** Volatility when the variance is $0.0225$.

<details class="solution"><summary>Show answer</summary>

$\sqrt{0.0225} = 0.15 = 15\%$. (In percent points, $\sqrt{225} = 15$.)

</details>

## 8. The summation sign Σ

**Idea.** $\sum_{t=1}^{T} x_t$ just means "add up all the $x$'s from the first to the last". $\sum_{t=1}^{T}(R_t - \bar{R})^2$ means: for each year, take the return minus the average, square it, and add all the squares. The sign looks frightening and means "add them all".

**Worked.** Returns 10%, 20%, 30%; average 20. Deviations −10, 0, +10. Squares 100, 0, 100. $\sum = 200$. That is the whole content of the Σ.

**Try it.** $\sum_{i=1}^{4} i^2$.

<details class="solution"><summary>Show answer</summary>

$1 + 4 + 9 + 16 = 30$.

</details>

## 9. Weighted averages

**Idea.** A weighted average multiplies each value by its weight (a fraction of the whole, the weights adding to 1) and adds the products. Portfolio expected return, portfolio beta, and expected return from a probability distribution are all weighted averages. Weights follow money (or probability), not share counts.

**Worked.** 30% of the money in a stock returning 8%, 70% in one returning 12%: $0.3 \times 8 + 0.7 \times 12 = 2.4 + 8.4 = 10.8\%$. Keys: `0.3 × 8 + 0.7 × 12 =` (the calculator does the multiplications first).

**Try it.** 25% in a stock with beta 0.4 and 75% in a stock with beta 1.2: portfolio beta?

<details class="solution"><summary>Show answer</summary>

$0.25 \times 0.4 + 0.75 \times 1.2 = 0.1 + 0.9 = 1.0$. A beta of exactly 1: the portfolio moves with the market.

</details>

## 10. Reading a table of returns

**Idea.** A return table has one row per year. To get average, variance and volatility, add two columns to it on paper: *deviation from the average* and *deviation squared*. Then: average = sum of returns ÷ T; variance = sum of squared deviations ÷ (T − 1); volatility = √variance.

**Worked.** Five years of returns, in percent points:

| Year | Return $R_t$ | Deviation $R_t - \bar{R}$ | Squared |
|---|---|---|---|
| 1 | 12 | 4 | 16 |
| 2 | −4 | −12 | 144 |
| 3 | 8 | 0 | 0 |
| 4 | 20 | 12 | 144 |
| 5 | 4 | −4 | 16 |
| **Sum** | **40** | **0** | **320** |

Average $= 40 \div 5 = 8\%$. The deviations sum to zero, which is your check that the average is right. Variance $= 320 \div (5 - 1) = 80$ (percent-squared). Volatility $= \sqrt{80} = 8.94\%$. (Dividing by 5 would give 64 and $8\%$: the wrong answer the examiner always lists among the options.)

**Try it.** Returns 10%, −10%, 20%, 0%, 30%. Average, variance, volatility.

<details class="solution"><summary>Show answer</summary>

Sum 50, average $10\%$. Deviations 0, −20, 10, −10, 20; squares 0, 400, 100, 100, 400; sum 1,000. Variance $1{,}000 \div 4 = 250$. Volatility $\sqrt{250} = 15.81\%$.

</details>

<div class="warn">

**Five calculator slips that cost marks.**

1. **Forgetting the minus sign.** A loss of 4% enters as `(−) 4` or `4 +/-`, not as `− 4` after an operator, and a deviation below the mean is negative before you square it (the square is positive either way, but the sum of deviations must come to zero, which is how you check). Capital losses and negative returns keep their sign in every average.
2. **Dividing by T instead of T − 1.** Historical variance shares the squared deviations over T − 1 (five years → divide by 4). Only a probability distribution uses the probabilities as weights with no T − 1.
3. **Percent as 20 instead of 0.20.** Rates in formulas are decimals: $1+y$ is $1.05$, never $1+5 = 6$; a weight of 20% is $0.20$. Work in decimals, convert at the end.
4. **Annual yield with semiannual coupons.** If coupons are paid twice a year, change all three numbers or none: coupon $= \text{rate} \times \text{face} \div 2$, $y = \text{YTM} \div 2$, $N = 2 \times$ years. A 6% coupon on \$1,000 is \$30 per half-year, discounted at half the yield for twice the periods.
5. **Rounding too early.** Keep four decimals in every intermediate step and round only the final answer. Rounding $1/1.07^{20} = 0.2584$ to $0.26$ turns an annuity factor of $10.5940$ into $10.5714$, which on a \$60 coupon is more than a dollar of error and lands you on the wrong multiple-choice option.

</div>
