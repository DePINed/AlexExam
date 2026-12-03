# What a return is, and how to measure it

Everything in this chapter and the next rests on one idea: an investment turns money today into an uncertain amount of money later. The **return** measures how much you gained, as a fraction of what you put in.

## Realized return

If you buy a share at price $P_0$, receive a dividend $D_1$ during the year, and sell at $P_1$, the realized return over the year is

$$
R = \frac{D_1 + P_1 - P_0}{P_0} = \underbrace{\frac{D_1}{P_0}}_{\text{dividend yield}} + \underbrace{\frac{P_1 - P_0}{P_0}}_{\text{capital gain}}
$$

<div class="key">

**Worked example.** You buy a share for €40, receive a €1 dividend, and sell for €43.

Dividend yield: $1 / 40 = 2.5\%$. Capital gain: $(43 - 40)/40 = 7.5\%$. Total return: $10\%$.

</div>

## Expected return

Before the year happens you do not know $R$. You know (or assume) a set of possible outcomes with probabilities. The expected return is the probability-weighted average:

$$
E[R] = \sum_R p_R \times R
$$

## Variance and standard deviation (volatility)

Risk is measured by how far outcomes spread around the expected return.

$$
\mathrm{Var}(R) = \sum_R p_R \,(R - E[R])^2 \qquad \mathrm{SD}(R) = \sqrt{\mathrm{Var}(R)}
$$

Finance calls the standard deviation of a return its **volatility**. It is in the same units as the return (percent), which is why it is quoted instead of the variance.

<div class="tip">

**Exam habit.** Lay out a table with four columns: probability, return, deviation from the mean, squared deviation times probability. Sum the last column to get the variance. Examiners give method marks for the table even if the final arithmetic slips.

</div>
