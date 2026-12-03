# Portfolio weights, portfolio return, expected return of a portfolio

A **portfolio** is simply a collection of investments held together. Everything about a portfolio starts from one question: *what fraction of my money is in each investment?* Those fractions are the portfolio weights, and once you have them, the return of the portfolio is just a weighted average.

Before reading further, watch how three holdings become weights and then one expected return.

<div data-diagram="portfolio-weights"></div>

Change any single value and every weight moves, because each weight is a share of the *total*; the expected return then follows the weights.

## 1. Portfolio weights

The **portfolio weight** of investment $i$ is the fraction of the total portfolio value held in that investment:

$$
w_i = \frac{\text{Value of investment } i}{\text{Total value of portfolio}} \qquad (12.1)
$$

The weights always add up to 100%: $w_1 + w_2 + \dots + w_N = 1$.

<div class="memo">

**The pie must close.** Weights = value of holding ÷ total value, and the weights sum to 1. Use it twice: as a check (do your weights add to 1.0000?) and as a shortcut (the last weight is 1 minus all the others).

</div>

Two things to notice:

- The value of a holding is **shares × price**. Weights are about *money*, never about the number of shares. 1,000 shares of a \$5 stock weigh less than 100 shares of a \$60 stock.
- Weights change whenever prices change, even if you do not trade. A stock that rises takes up a bigger slice of your portfolio.

<div class="memo">

**Weights follow money, not share counts.** Before you can write a weight you need a *value* (shares × price). If the question already gives euros or dollars invested, those are the values; if it gives shares and prices, multiply first. The share count alone is never a weight.

</div>

<div class="key">

**Worked example (from the slides).** You hold 200 shares of Apple at \$200 and 1,000 shares of Coca-Cola at \$60.

Apple: $200 \times \$200 = \$40{,}000$. Coca-Cola: $1{,}000 \times \$60 = \$60{,}000$. Total: \$100,000.

$w_{Apple} = 40{,}000 / 100{,}000 = 0.40 = 40\%$, $\quad w_{Coke} = 60{,}000 / 100{,}000 = 0.60 = 60\%$.

You hold five times as many Coca-Cola shares, but only 1.5 times as much money in it.

</div>

## 2. The return on a portfolio

The **portfolio return** $R_P$ is the weighted average of the returns on the investments, using the weights *at the start* of the period:

$$
R_P = w_1 R_1 + w_2 R_2 + \dots + w_n R_n \qquad (12.2)
$$

Equivalently, you can compute the new total value and divide by the old one: $R_P = \dfrac{\text{New value}}{\text{Old value}} - 1$. Both routes give the same answer; exam questions sometimes ask you to show both (Example 12.1 in the slides does exactly that).

<div class="memo">

**Two roads, one return.** Road 1: new total ÷ old total − 1. Road 2: each stock's return × its *starting* weight, added up. If the two roads disagree, you used end-of-period weights or forgot a holding. In the exam, take road 1 for the answer and road 2 as the check.

</div>

<div class="key">

**Worked example (Example 12.1).** Same portfolio: \$100,000 invested, 40% Apple, 60% Coca-Cola. Apple rises from \$200 to \$240 and Coca-Cola falls from \$60 to \$57. No dividends.

**(a) New value of the portfolio.**
Apple: $200 \times 240 = 48{,}000$. Coca-Cola: $1{,}000 \times 57 = 57{,}000$. Total: $105{,}000$.

**(b) Portfolio return.**
Route 1 (values): $105{,}000 / 100{,}000 - 1 = 0.05 = 5\%$.

Route 2 (Equation 12.2): the individual returns are capital gains only, because there were no dividends.
$R_{Apple} = (240 - 200)/200 = 40/200 = 20\%$; $\quad R_{Coke} = (57 - 60)/60 = -3/60 = -5\%$.
$R_P = 0.40 \times 20\% + 0.60 \times (-5\%) = 8\% - 3\% = 5\%$. Same answer.

**(c) New weights if you do not trade.**
$w_{Apple} = 48{,}000 / 105{,}000 = 0.4571 = 45.71\%$; $\quad w_{Coke} = 57{,}000 / 105{,}000 = 0.5429 = 54.29\%$.

Apple's weight rose from 40% to 45.71% because its 20% return beat the portfolio's 5%: without trading, the weights rise for the stocks whose return exceeds the portfolio's return and fall for the others. (Rounded to 2 decimals of a percent.)

</div>

*Study tip: cover the Execute lines of Example 12.1, redo all three parts on paper from the problem statement alone, then compare. If part (c) is off, you divided by the old total instead of the new one.*

<div class="warn">

**Common mistake.** Using the *new* weights to compute the return. The return over a period uses the weights you had at the *start*. New weights are only an answer to "what does the portfolio look like now?"

</div>

## 3. Expected return of a portfolio

Before the period starts, you do not know the returns; you have *expected* returns $E[R_i]$ for each stock. The **expected return of the portfolio** is the weighted average of those expectations, with the same portfolio weights:

$$
E[R_P] = w_1 E[R_1] + w_2 E[R_2] + \dots + w_n E[R_n] \qquad (12.3)
$$

To use it you need exactly two ingredients: the expected return of each asset, and the weight of each asset (Critical Thinking question 1).

A theory twist from the textbook problems (problem 6; problem 5 in the 3rd edition): you could instead compute the portfolio's expected return directly, from the expected end value and dividends of the portfolio as a whole. Which method gives the higher number? Neither: both give exactly the same expected return, because the expectation of a weighted sum is the weighted sum of the expectations.

<div class="memo">

**Two ingredients, not four.** $E[R_P]$ needs only weights and expected returns. If a question also hands you volatilities or a correlation, they belong to the *risk* question (lesson 03), not to this one. Do not let extra numbers pull you into the wrong formula.

</div>

<div class="key">

**Worked example (from the slides).** You invest \$10,000 in Boeing and \$30,000 in Merck. You expect Boeing to return 10% and Merck 16%.

Total invested: \$40,000. Weights: $w_{BA} = 10{,}000/40{,}000 = 0.25$, $w_{MRK} = 30{,}000/40{,}000 = 0.75$.

$E[R_P] = 0.25 \times 10\% + 0.75 \times 16\% = 2.5\% + 12\% = 14.5\%$.

Because 75% of the money is in Merck, the portfolio's expected return (14.5%) sits much closer to Merck's 16% than to Boeing's 10%.

</div>

### When weights are given as amounts for some stocks only

A typical twist (textbook problem 5): "20% in stock X, \$30,000 of a \$70,000 portfolio in stock Y, the rest in stock Z." Convert everything to fractions and use the fact that weights sum to 1:

$w_Y = 30{,}000/70{,}000 = 0.4286$, $\quad w_Z = 1 - 0.20 - 0.4286 = 0.3714$. Then apply Equation 12.3.

<div class="tip">

**Exam habit.** Before any portfolio calculation, write a small table: *stock | shares | price | value | weight*. Compute the total value, then each weight to 4 decimals, and check that the weights add to 1.0000. Nine out of ten portfolio errors are weight errors.

</div>

## Summary table (Table 12.1 in the slides)

| Term | Meaning | Equation |
|---|---|---|
| Portfolio weight | Relative money invested in each holding | $w_i = \dfrac{\text{Value of investment } i}{\text{Total value of portfolio}}$ |
| Portfolio return | Total return earned on the portfolio | $R_P = w_1 R_1 + w_2 R_2 + \dots + w_n R_n$ |
| Portfolio expected return | Return you can expect, given each stock's expected return and weight | $E[R_P] = w_1 E[R_1] + w_2 E[R_2] + \dots + w_n E[R_n]$ |

The first two lines are printed on your exam formula sheet (as $w_i$ and $R_p$). The third is the same formula with $E[\,\cdot\,]$ around each return.

<div class="recall">

1. Define the portfolio weight in one line, and state the check every set of weights must pass.
2. You hold 50 shares at €20 and 100 shares at €15. What are the weights?
3. A portfolio is 40% in stock A, which returned 10%, and 60% in stock B, which returned −5%. What was the portfolio return? Which weights did you use, start or end of period?
4. Name the two ingredients you need for the expected return of a portfolio, and two numbers a question might give you that you do *not* need for it.

<details class="solution"><summary>Show answers</summary>

1. $w_i$ = value of holding $i$ ÷ total portfolio value, where value = shares × price. The weights must sum to 1 (100%).
2. Values €1,000 and €1,500, total €2,500: $w_1 = 1{,}000/2{,}500 = 40\%$, $w_2 = 60\%$.
3. $0.40 \times 10\% + 0.60 \times (-5\%) = 4\% - 3\% = 1\%$, using the weights at the *start* of the period.
4. Need: each asset's expected return and each asset's weight. Not needed: the assets' volatilities and their correlation (those are for portfolio *risk*).

</details>
</div>

<div class="tip">

**In the book:** §12.1 The Expected Return of a Portfolio, pp. 364–366 (PDF 393–395), **Must read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
