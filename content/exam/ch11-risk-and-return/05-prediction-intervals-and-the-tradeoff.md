# Prediction intervals, estimation error and the historical trade-off

## Turning average and volatility into a forecast range

If yearly returns are roughly **normally distributed** (bell-shaped around the average), two rules of thumb hold (slide 14):

- about two-thirds of outcomes fall within **1** standard deviation of the average;
- about **95%** of outcomes fall within **2** standard deviations of the average.

That gives the **95% prediction interval** for next year's return (book Eq. 11.6, last row of Table 11.2):

$$
\text{95\% prediction interval} = \bar{R} \pm 2 \times \mathrm{SD}(R)
$$

The mock exam calls the same thing a "95% confidence interval for 2021's returns". Treat the two names as identical in this course: average minus two SDs to average plus two SDs.

Look at the shaded band under the bell curve below and count how many standard deviations wide it is on each side of the centre.

<div data-diagram="distribution"></div>

*The bell curve of yearly returns. The centre is the expected return; the shaded band from mean − 2 SD to mean + 2 SD holds about 95% of outcomes. Drag the SD slider and watch the band widen.*

<div class="memo">

**"Two SDs cover 95."** The 95% prediction interval is average ± 2 × SD. Write the lower limit first (average minus twice the SD), then the upper; the examiner's distractors use one SD or half an SD.

</div>

<div class="key">

**Worked example (slides, Example 11.4).** From lesson 04, the S&P 500 over 2005–2009 had an average return of 3.1% and a standard deviation of 24.1%. What is a 95% prediction interval for 2010's return?

$$
3.1\% - 2 \times 24.1\% = -45.1\% \qquad\text{to}\qquad 3.1\% + 2 \times 24.1\% = 51.3\%
$$

Even though the average was a modest 3.1%, the volatility is so high that the best we can say with 95% confidence is that 2010's return will lie between −45.1% and +51.3%.

</div>

<div class="key">

**Worked example (mock exam question 17/30).** The S&P 500's average annual return is 15% with a standard deviation of 25%. 95% confidence interval for next year?

$15\% - 2 \times 25\% = -35\%$ and $15\% + 2 \times 25\% = 65\%$. Answer A: (−35%, 65%). Option B (−17.5%, 32.5%) is the trap of using *half* an SD; option D is one SD.

</div>

<div class="key">

**Worked example (asset classes, problem 19).** Using the 1926–2021 averages and volatilities from lesson 03:

| | $\bar{R}$ | SD | $\bar{R} - 2\,\mathrm{SD}$ | $\bar{R} + 2\,\mathrm{SD}$ |
|---|---|---|---|---|
| Small stocks | 18.6% | 38.6% | −58.6% | 95.8% |
| S&P 500 | 12.2% | 19.7% | −27.2% | 51.6% |
| Corporate bonds | 6.2% | 6.3% | −6.4% | 18.8% |
| Treasury bills | 3.3% | 3.1% | −2.9% | 9.5% |

A follow-up the book asks (problem 20): "Which investments could you hold and be 95% confident of not losing more than 8% in a year?" Only those whose lower limit is above −8%: corporate bonds and Treasury bills.

Another (problem 22): average 12%, SD 20%, you cannot tolerate a loss beyond 30%. Lower limit $= 12\% - 40\% = -28\%$, which is above −30%, so yes, just barely.

</div>

<div class="memo">

**"Lower limit versus pain limit."** When a question gives a loss you can tolerate, compute only the bottom of the interval, $\bar{R} - 2\,\mathrm{SD}$, and compare it with the loss: above the pain limit means you can hold it with 95% confidence; below means you cannot. Nothing else is needed.

</div>

## A sharper question: how sure are we about the *average* itself?

The prediction interval describes next year's **single** return. A different question is: how accurate is our estimate of the **expected return**? The historical average is only an estimate, and its accuracy is measured by the **standard error** (SE). (Sibling-book topic: the course book's chapter does not cover the standard error, and the exam's "95% confidence interval" questions have so far meant the ± 2 SD prediction interval above. Learn this section as background and for the √N idea it introduces.)

$$
\mathrm{SE} = \frac{\mathrm{SD}(R)}{\sqrt{\text{number of observations}}} \qquad\qquad \text{95\% confidence interval for } E[R] = \bar{R} \pm 2 \times \mathrm{SE}
$$

Averaging many independent yearly observations shrinks the error by the square root of their number. This is the same $\sqrt{N}$ you will meet again in lesson 06, where it drives diversification.

<div class="memo">

**"SD for one year, SE for the average."** Standard error = SD/√T, and the 95% confidence interval for the true expected return is average ± 2 × SE. If the question gives a number of years and asks how precise the *estimate* is, the √T has to appear in your working.

</div>

<div class="key">

**Worked example.** S&P 500, 96 years (1926–2021), $\bar{R} = 12.2\%$, SD $= 19.7\%$.

$\mathrm{SE} = 0.197/\sqrt{96} = 0.197/9.798 = 0.0201 = 2.01\%$.

95% confidence interval for the true expected return: $12.2\% \pm 2 \times 2.01\% = 8.2\%$ to $16.2\%$.

Compare: next year's return is predicted between −27.2% and 51.6% (very wide), but the long-run average is pinned down to within about ±4 percentage points. Even 96 years of data leaves real uncertainty about the expected return, which is one reason estimates of the market risk premium differ between textbooks.

The book's shorter version (book example; may not be on the slides): with only the 17 years 2005–2021 (average 12.0%, volatility 16.7%), $\mathrm{SE} = 16.7\%/\sqrt{17} = 4.0\%$ and the 95% confidence interval is $12.0\% \pm 8.0\%$, from 4.0% to 20.0%. With a few years of data we cannot reliably estimate a stock's expected return at all.

</div>

**Why past returns are an imperfect guide** (sibling-book points; not in the course chapter, which only says that an average over a few years is imprecise and that more data gives more precision). The book names two difficulties with reading the expected return off history. First, we never observe what investors *expected*, only what they *realized*: nobody expected −37% from the S&P 500 in 2008. Only if investors are on average neither too optimistic nor too pessimistic will the average realized return match the expected return. Second, even then the average is only an *estimate* and carries estimation error, measured by the standard error. The $\mathrm{SD}/\sqrt{T}$ formula assumes the yearly returns are **independent and identically distributed (IID)**: the same distribution every year, with no year's return depending on earlier years, like repeated coin flips. Because individual stocks are more volatile than portfolios and often have short histories, their past average return is *not* a reliable estimate of their expected return; that is why the book turns to measuring risk (and, in Chapter 12, beta) instead.

*Study tip: say the distinction aloud until it is automatic: "prediction interval, next year's return, two SDs; confidence interval for the average, two SEs, SE is SD over root T."*

<div class="warn">

**Do not mix the two intervals.** "95% prediction interval for next year's return" → $\bar{R} \pm 2\,\mathrm{SD}$. "95% confidence interval for the expected (average) return" → $\bar{R} \pm 2\,\mathrm{SE}$, with $\mathrm{SE} = \mathrm{SD}/\sqrt{T}$. The mock exam uses the words "confidence interval" but means the first one (they give you only an average and an SD, no number of years). If the question gives a number of years and asks about the *estimate* of the expected return, use the standard error.

</div>

## The historical trade-off between risk and return

Plot each **large portfolio** (T-bills, corporate bonds, world portfolio, S&P 500, small stocks) with volatility on the horizontal axis and average return on the vertical axis. The points line up: more volatility, more average return. That is the **risk–return trade-off**, and it is why investors must be compensated with a **risk premium** (average return above the risk-free T-bill rate) for holding volatile portfolios.

The course book computes this without naming it: over 2005–2009 the S&P 500 averaged 3.1% and T-bills 2.0%, so investors earned 1.1% more for holding stocks. The sibling text calls the figure the **excess return**: the average return of an investment minus the average return of Treasury bills over the same period, which measures the average risk premium investors actually earned (sibling-book term; may not be on the slides). For 1926–2021: small stocks $18.6\% - 3.3\% = 15.3\%$, S&P 500 $8.9\%$, corporate bonds $2.9\%$, T-bills $0.0\%$. The book also adds a mid-cap portfolio to the plot; it lands between the S&P 500 and small stocks, on the same rising line.

Look at where the four asset classes sit and check that they climb from bottom-left to top-right.

<div data-diagram="risk-return-history"></div>

*Average annual return against volatility for the asset classes, 1926–2021 style. The large portfolios fall on a rising line: the historical risk–return trade-off.*

Now add **individual stocks** to the same plot. Two things stand out (book Figure 11.6; critical-thinking question 5):

1. Almost every individual stock has **higher volatility** than the S&P 500 portfolio, even though the S&P 500 is made of those stocks. Mock exam: "The volatility of an individual stock is more than the volatility of a well-diversified portfolio of stocks" → **TRUE**.
2. Among individual stocks there is **no clear relationship** between volatility and average return. A stock with 50% volatility does not reliably earn more than one with 30%. Larger stocks tend to have lower volatility than smaller stocks, but the tidy line that works for portfolios breaks down.
3. (Book point 3 of 3; may not be on the slides.) All individual stocks have **lower returns and/or higher risk** than the large portfolios: they sit below and to the right of the portfolio line, so extrapolating that line to a single stock overstates the return it earned.

Look at the cloud of single stocks below and try to draw a line through it; you cannot.

<div data-diagram="volatility-vs-return"></div>

*Individual stocks: a scatter with no relation between volatility and average return, all of them to the right of the S&P 500. Portfolios: a line. Whatever the market pays for, it is not total volatility.*

<div class="memo">

**"Volatility is not the price tag; beta is."** For individual stocks there is no clear link between volatility and average return. Part of a single stock's volatility can be diversified away, and the market does not pay for what can be made to disappear; Chapter 12 prices the part that stays, with beta.

</div>

So volatility, by itself, is **not** the measure of risk that the market rewards for an individual stock. Something in a single stock's volatility disappears when you put it in a portfolio, and the market does not pay for what can be made to disappear. Lesson 06 explains what that something is.

<div class="tip">

**Exam habit.** When asked "why don't individual stocks line up on the risk–return line?", answer in two sentences: (1) part of each stock's volatility is firm-specific and is diversified away in a portfolio, so total volatility overstates the risk an investor actually has to bear; (2) only the systematic (undiversifiable) part is rewarded with a risk premium. Then name the two kinds of risk. That is a full-mark answer.

</div>

<div class="recall">

Answer on paper, from memory, before opening the answers.

1. Write the 95% prediction interval formula and say what fraction of outcomes falls within one SD.
2. Average 8%, SD 20%: 95% prediction interval for next year?
3. Same fund, 25 years of data: standard error, and 95% confidence interval for the expected return?
4. True or false: an individual stock is more volatile than a well-diversified portfolio.
5. Do individual stocks line up on the risk–return line? One sentence on why.

<details class="solution"><summary>Show answers</summary>

1. $\bar{R} \pm 2 \times \mathrm{SD}(R)$; about two-thirds within one SD, about 95% within two.
2. $8\% - 40\% = -32\%$ to $8\% + 40\% = 48\%$.
3. $\mathrm{SE} = 20\%/\sqrt{25} = 4\%$; $8\% \pm 8\% = 0\%$ to $16\%$.
4. True: it carries the common risk plus its own independent risk; the portfolio has averaged the independent part away.
5. No. Part of each stock's volatility is diversifiable and earns no premium, so total volatility does not predict its average return; only systematic risk does.

</details>
</div>

<div class="tip">

**In the book:** §11.2 The Normal Distribution (Example 11.4, Table 11.2), pp. 345–347 (PDF 374–376), **Must read**; §11.3 The Historical Tradeoff Between Risk and Return, pp. 347–348 (PDF 376–377), **Must read**. Full reading plan: [Read in the book](/chapters/ch11-risk-and-return/read-in-the-book).

</div>
