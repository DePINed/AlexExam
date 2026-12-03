# The financial calculator (2): returns, volatility, beta, CAPM and equity

The other three chapters need no special finance keys: brackets, x², √x, yˣ, the memory and one statistics worksheet do all of it. The skill is entering a formula in the right **order**, so that the calculator does what the formula sheet says. Each example below shows the BA II Plus keys and, under "On a scientific calculator instead", the same calculation on an ordinary calculator.

## 1. Four habits that make arithmetic safe

- **Brackets around every numerator and every sum you divide by.** $(Div + P_1 - P_0) \div P_0$ needs brackets; without them the calculator divides only the last number.
- **x² and √x act on the number on screen, right now.** Press x² straight after the number (or the closing bracket) you want squared.
- **yˣ needs the base first.** Base, yˣ, exponent, =. For a root, raise to the power $1/T$: type $T$, then **1/x**.
- **Store, do not retype.** STO and a digit saves the full-precision number; RCL and the digit brings it back. Retyping a rounded 1.33 instead of 1.3333 can move a CAPM answer by a few hundredths, enough to land between two multiple-choice options.

<div class="memo">

**Bracket it, square it now, base before power, store don't retype.** Four habits, and the calculator does exactly what the formula sheet says.

</div>

## 2. Chapter 11: a return from prices and a dividend

<div data-diagram="financial-calculator:total-return"></div>

## 3. Chapter 11: the geometric (compound annual) return

<div data-diagram="financial-calculator:geometric"></div>

## 4. Chapter 11: average, volatility and variance in one go

This is the biggest time-saver on the calculator. Instead of writing the deviations table, type the returns into the **DATA** worksheet and read the results from **STAT**. Two things to remember: press **ENTER** after each number (moving with ↓ before ENTER throws the number away), and read **Sx**, the version that divides by $T - 1$, not σx.

<div data-diagram="financial-calculator:volatility"></div>

<div class="tip">

In an exam with a written calculation, still show the method: write the formula $\mathrm{Var} = \frac{\sum (R_t - \overline{R})^2}{T - 1}$, the average and the result. Use STAT to get the number fast and to check your table if you write one out.

</div>

## 5. Chapter 12: volatility of a two-stock portfolio

Work in decimals (30% is 0.30). Build the variance from three pieces, then take the square root at the end.

<div data-diagram="financial-calculator:two-stock"></div>

## 6. Chapter 12: beta, then the CAPM, using the memory

<div data-diagram="financial-calculator:beta-capm"></div>

<div class="tip">

If a question gives a series of market and stock returns and asks for beta, the STAT worksheet can do it: type the market returns as X and the stock returns as Y (both in the DATA worksheet), then in STAT read **b**, the slope of the regression line. That slope is the beta. You will rarely need this in the exam, but it is a quick check.

</div>

## 7. Chapter 14: a funding round

<div data-diagram="financial-calculator:funding-round"></div>

## 8. Chapter 14: the cost of an IPO

<div data-diagram="financial-calculator:ipo-costs"></div>

## 9. Chapter 14: the price after a rights offer

<div data-diagram="financial-calculator:rights"></div>

<div class="recall">

1. Write the keys for $(1.5 + 52 - 50) \div 50$ as a percentage.
2. In the STAT worksheet, which line is the course's volatility: Sx or σx? Why?
3. You computed β = 1.2857 and need $3 + \beta \times (9 - 3)$. Which keys avoid retyping beta?
4. How do you take the 4th root of 1.2 on the BA II Plus?

<details class="solution"><summary>Show answers</summary>

1. ( 1.5 + 52 − 50 ) ÷ 50 × 100 = gives 7.00 (a 7% return).
2. Sx: it divides by $T - 1$, as the formula sheet does. σx divides by $T$.
3. After computing beta: STO 1. Then 3 + RCL 1 × ( 9 − 3 ) =, which gives 10.71.
4. 1.2 yˣ 4 1/x = (or 1.2 INV yˣ 4 =), which gives 1.0466.

</details>
</div>
