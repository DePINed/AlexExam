# Practice: returns, expected return and volatility

<div class="question">

**Question 1.** A share costs €25 at the start of the year, pays a dividend of €0.50, and is worth €27 at the end. Compute the dividend yield, the capital gain yield and the total return.

<details class="solution"><summary>Show solution</summary>

Dividend yield $= 0.50 / 25 = 2.0\%$.

Capital gain yield $= (27 - 25) / 25 = 8.0\%$.

Total return $= 2.0\% + 8.0\% = 10.0\%$.

Check with the full formula: $(0.50 + 27 - 25)/25 = 2.50/25 = 10\%$. ✓

</details>
</div>

<div class="question">

**Question 2.** A stock has three possible returns next year: $-10\%$ with probability 0.25, $+8\%$ with probability 0.50, and $+30\%$ with probability 0.25. Find the expected return and the volatility.

<details class="solution"><summary>Show solution</summary>

**Step 1: expected return.**

$E[R] = 0.25(-0.10) + 0.50(0.08) + 0.25(0.30) = -0.025 + 0.040 + 0.075 = 0.09 = 9\%$.

**Step 2: variance table.**

| $p$ | $R$ | $R - E[R]$ | $(R-E[R])^2$ | $p \times (R-E[R])^2$ |
|---|---|---|---|---|
| 0.25 | −0.10 | −0.19 | 0.0361 | 0.009025 |
| 0.50 | 0.08 | −0.01 | 0.0001 | 0.000050 |
| 0.25 | 0.30 | 0.21 | 0.0441 | 0.011025 |

$\mathrm{Var}(R) = 0.009025 + 0.000050 + 0.011025 = 0.0201$.

**Step 3: volatility.** $\mathrm{SD}(R) = \sqrt{0.0201} \approx 0.1418 = 14.2\%$.

</details>
</div>
