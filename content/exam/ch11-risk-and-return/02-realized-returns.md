# Realized returns: dividend yield plus capital gain

## The idea in plain language

You buy a share today for a price $P_t$. Over the next period two things can happen: the company pays you a **dividend** $Div_{t+1}$, and the share price moves to $P_{t+1}$. Your **realized return** is everything you gained, expressed as a fraction of what you paid.

The return is "realized" because it already happened. It is a historical fact, not a forecast. (Lesson 04 handles what you *expect* to happen.)

## Definitions

- **Realized return** $R_{t+1}$: the total return actually earned from $t$ to $t+1$.
- **Dividend yield**: the dividend as a percentage of the price you paid, $Div_{t+1}/P_t$.
- **Capital gain yield** (also "capital gain rate" or just "capital gain"): the price change as a percentage of the price you paid, $(P_{t+1} - P_t)/P_t$. It can be negative (a capital loss).

## Formula (book Eq. 11.1; on the formula sheet as "Total return")

$$
R_{t+1} = \frac{Div_{t+1} + P_{t+1} - P_t}{P_t} = \underbrace{\frac{Div_{t+1}}{P_t}}_{\text{dividend yield}} + \underbrace{\frac{P_{t+1} - P_t}{P_t}}_{\text{capital gain yield}}
$$

Everything is divided by the **starting** price $P_t$. That is the most common slip in the exam.

Look at the bar below and find the two pieces it is made of.

<div data-diagram="return-decomposition"></div>

*The total return is one bar made of two pieces: the dividend yield and the capital gain yield. The second piece can be negative, and then the dividend has to carry the total.*

<div class="memo">

**Total return = "what it PAYS plus what it GAINS".** Dividend yield + capital gain rate. Both pieces sit on the same bottom: the price you paid at the start. If you catch yourself dividing by the selling price, stop and restart.

</div>

<div class="key">

**Worked example (from the slides).** Microsoft paid a one-time special dividend of \$3.08 on 15 November 2004. You bought the stock on 1 November 2004 for \$28.08 and sold it immediately after the dividend was paid for \$27.39. What was your realized return?

$$
R = \frac{3.08 + 27.39 - 28.08}{28.08} = \frac{2.39}{28.08} = 0.0851 = 8.51\%
$$

Split it:

- Dividend yield $= 3.08 / 28.08 = 0.1097 = 10.97\%$
- Capital gain yield $= (27.39 - 28.08)/28.08 = -0.69/28.08 = -0.0246 = -2.46\%$
- Check: $10.97\% - 2.46\% = 8.51\%$ ✓

The price fell (a capital loss) but the big dividend more than made up for it.

</div>

<div class="key">

**Worked example (module-guide problems 1 to 3).** You bought a share one year ago for \$50. Today it paid a \$1 dividend and you sold it for \$55.

Realized return $= (1 + 55 - 50)/50 = 6/50 = 12\%$. Dividend yield $= 1/50 = 2\%$; capital gain yield $= 5/50 = 10\%$. Most of the return came from price appreciation.

Now suppose the price had fallen to \$45 instead. Capital gain yield $= (45 - 50)/50 = -10\%$, so the total return is $2\% - 10\% = -8\%$. The dividend yield is unchanged at 2% because neither the dividend nor the purchase price changed; only the capital gain part moved.

</div>

*Study tip: redo the Microsoft example now with the numbers covered. If your split does not add back to 8.51%, you divided by the wrong price.*

## Working backwards: what price do I need?

The same formula can be solved for a price. Two patterns appear in the module-guide problems.

<div class="key">

**Required sale price (problem 5).** You just bought a share for \$20. In one year it will pay a dividend of \$0.50. What must the price be right after the dividend for you to earn 10%?

$$
0.10 = \frac{0.50 + P_1 - 20}{20} \;\Rightarrow\; 0.50 + P_1 - 20 = 2 \;\Rightarrow\; P_1 = 21.50
$$

Shortcut: $P_1 = P_0(1 + R) - Div_1 = 20 \times 1.10 - 0.50 = 21.50$.

**Maximum purchase price (problem 6).** You expect a stock to pay a \$2 dividend and to sell for \$100 in one year. If you require 15%, what will you pay today?

$$
0.15 = \frac{2 + 100 - P_0}{P_0} \;\Rightarrow\; 1.15\,P_0 = 102 \;\Rightarrow\; P_0 = \frac{102}{1.15} = 88.70
$$

The logic is the same as a one-year present value: you discount what you will receive (\$102) at the return you demand.

</div>

<div class="memo">

**"Grow the start, drop the dividend" / "Discount what you will get".** Sale price needed: $P_1 = P_0(1+R) - Div_1$ (grow what you paid by the return, then the dividend has already delivered part of it). Price to pay today: $P_0 = (Div_1 + P_1)/(1+R)$ (everything you will receive, discounted once). Both are Eq. 11.1 rearranged, so you never need to memorise them separately.

</div>

## Several periods: compound, do not add

If you hold a stock for a year and it pays quarterly dividends, compute each quarter's return with Eq. 11.1 (using the price at the start of *that* quarter as the denominator), then **compound**:

$$
1 + R_{\text{annual}} = (1 + R_{Q1})(1 + R_{Q2})(1 + R_{Q3})(1 + R_{Q4}) \qquad \text{(book Eq. 11.2)}
$$

Compounding is right because a dividend received in March is reinvested and earns the later returns too. Adding the four quarterly returns is only an approximation.

The book's own illustration (Example 11.2; may not be on the slides) continues the Microsoft story for a full year, 1 November 2004 to 31 October 2005. It computes the return between each pair of dividend dates with Eq. 11.1 (the first is the 8.51% above; the next, from 15 Nov 2004 at \$27.39 to 15 Feb 2005 at \$25.93 with a \$0.08 dividend, is $(0.08 + 25.93 - 27.39)/27.39 = -5.04\%$; then $-1.39\%$, $+6.75\%$, $-5.27\%$) and compounds them: $(1.0851)(0.9496)(0.9861)(1.0675)(0.9473) - 1 = 1.0275 - 1 = 2.75\%$. The book's two take-aways, both quotable in a theory answer: ignoring either dividends or capital gains gives a misleading picture of performance, and realized returns are risky, up and down within the year and only slightly positive at the end.

<div class="memo">

**"Multiply the (1 + R)s, then take the 1 back."** Several periods in a row: turn each return into a growth factor $1 + R$, multiply the factors, subtract 1. Adding returns is the trap; it ignores that earlier gains (and reinvested dividends) earn the later returns.

</div>

<div class="key">

**Worked example (problem 7).** Prices are quoted after the dividend has been paid.

| Date | Price | Dividend |
|---|---|---|
| 1 Jan | \$10.00 | |
| 31 Mar | \$11.00 | \$0.20 |
| 30 Jun | \$10.50 | \$0.20 |
| 30 Sep | \$11.10 | \$0.20 |
| 31 Dec | \$11.00 | \$0.20 |

Quarterly returns:

- $R_1 = (0.20 + 11.00 - 10.00)/10.00 = 1.20/10.00 = 0.1200$
- $R_2 = (0.20 + 10.50 - 11.00)/11.00 = -0.30/11.00 = -0.0273$
- $R_3 = (0.20 + 11.10 - 10.50)/10.50 = 0.80/10.50 = 0.0762$
- $R_4 = (0.20 + 11.00 - 11.10)/11.10 = 0.10/11.10 = 0.0090$

Annual return: $(1.1200)(0.9727)(1.0762)(1.0090) - 1 = 1.1830 - 1 = 0.1830 = 18.30\%$ (rounded to 2 decimals from unrounded factors).

Simply adding the quarterly returns gives $17.79\%$, which is close but not what you earned.

</div>

## Dividend yield and capital gain over a year with several dividends (module-guide problems 13–14)

When the book's problem gives a year of prices with four or five dividends and then asks "what was your dividend yield, and what was your capital gain?", it means the two pieces over the *whole year*: **dividend yield = total dividends received ÷ starting price**, and **capital gain yield = (ending price − starting price) ÷ starting price**. Their sum is close to, but not exactly, the compounded realized return, because the reinvested dividends also earned the later returns.

<div class="key">

**Worked example (book problems 12–13 data).** A stock cost \$33.88 on 1 Jan, paid \$0.17 on 5 Feb (price \$30.67), 14 May (\$29.49), 13 Aug (\$32.38) and 12 Nov (\$39.07), and was sold on 31 Dec for \$41.99. All prices are after the dividend.

Realized return for the year (compound the five periods): $-8.97\%$, $-3.29\%$, $+10.38\%$, $+21.19\%$, $+7.47\%$, so $(0.9103)(0.9671)(1.1038)(1.2119)(1.0747) - 1 = 26.55\%$.

Dividend yield for the year $= (4 \times 0.17)/33.88 = 0.68/33.88 = 2.01\%$. Capital gain yield $= (41.99 - 33.88)/33.88 = 8.11/33.88 = 23.94\%$. Sum $= 25.95\%$: a little below 26.55% because the reinvested dividends grew too. Almost all of the year's return was price appreciation. The course's solutions manual computes the dividend yield a second way: each dividend divided by the share price at the start of *its own* period (0.17/33.88, 0.17/30.67, 0.17/29.49, 0.17/32.38), then those four small returns compounded, which gives **2.17%**. Both are accepted ways to answer; if a multiple-choice option shows 2.17% rather than 2.01%, it is the manual's period-by-period version. The capital gain, 23.94%, is the same either way.

</div>

## The return on a portfolio of shares

If you hold several stocks, the easiest route is to value the whole portfolio before and after: $R_P = V_{\text{end}}/V_{\text{start}} - 1$. The equivalent route is the weighted average of the individual returns, with weights equal to each holding's share of the starting value. Both give exactly the same answer (Chapter 12 builds on the second route).

<div class="key">

**Worked example (problem 4 / mock "Harley-Davidson and Yahoo").** You buy 100 shares of CSH at \$20 and 50 shares of EJH at \$30. CSH rises to \$23, EJH falls to \$29.

Starting values: CSH $2{,}000$, EJH $1{,}500$, total $3{,}500$. Weights: $2000/3500 = 0.5714$ and $1500/3500 = 0.4286$.

Returns: CSH $(23 - 20)/20 = 0.15$; EJH $(29 - 30)/30 = -0.0333$.

Portfolio return $= 0.5714 \times 0.15 + 0.4286 \times (-0.0333) = 0.0857 - 0.0143 = 0.0714 = 7.14\%$.

Check by values: $2{,}300 + 1{,}450 = 3{,}750$; $3750/3500 - 1 = 7.14\%$ ✓

</div>

<div class="memo">

**"Value it before, value it after."** For a portfolio, the fastest exam route is total ending value ÷ total starting value − 1. The weighted average of returns (weights = starting value of each holding ÷ total) must give the same number; use it as the check. The mock's HOG/YHOO question is exactly this: \$9,600 / \$9,750 − 1 = −1.54%.

</div>

<div class="warn">

**Common mistakes.**
- Dividing by the *ending* price. The denominator is always the price at the **start** of the period.
- Forgetting the dividend when the question says "it paid a dividend of … today and then you sold it". The mock question (DVY: bought at \$59, dividend \$0.38, sold at \$66) is designed to catch this: $(66 + 0.38 - 59)/59 = 7.38/59 = 12.51\%$, not $11.86\%$.
- Adding quarterly returns instead of compounding them.

</div>

<div class="tip">

**Exam habit.** Write the formula first, then substitute with the numbers in the same order: dividend, end price, minus start price, all over start price. Then split into the two yields and check that they add back to the total. Showing the split earns marks even when the question only asks for the total.

</div>

<div class="recall">

Answer on paper, from memory, before opening the answers.

1. Write the realized-return formula and name its two pieces.
2. You bought at €20, received a €0.50 dividend and sold at €22. Total return, dividend yield, capital gain yield?
3. Half-year returns of +10% and −5%: what is the return for the whole year?
4. A share costs €50 today and will pay a €1 dividend in a year. What price after the dividend gives you 8%?
5. The trap: what goes in the denominator, and what is the second most common slip?

<details class="solution"><summary>Show answers</summary>

1. $R_{t+1} = (Div_{t+1} + P_{t+1} - P_t)/P_t$ = dividend yield $Div_{t+1}/P_t$ + capital gain yield $(P_{t+1} - P_t)/P_t$.
2. $(0.50 + 22 - 20)/20 = 2.50/20 = 12.5\%$; dividend yield $0.50/20 = 2.5\%$; capital gain yield $2/20 = 10\%$.
3. $(1.10)(0.95) - 1 = 1.045 - 1 = 4.5\%$ (not 5%: compound, do not add).
4. $P_1 = 50 \times 1.08 - 1 = 54 - 1 = €53$.
5. The **starting** price. The second slip is forgetting the dividend when the question mentions it in passing (DVY: 12.51%, not 11.86%).

</details>
</div>

<div class="tip">

**In the book:** §11.2 Historical Risks and Returns of Stocks: Computing Historical Returns (Examples 11.1–11.2), pp. 336–339 (PDF 365–368), **Must read**. Full reading plan: [Read in the book](/chapters/ch11-risk-and-return/read-in-the-book).

</div>
