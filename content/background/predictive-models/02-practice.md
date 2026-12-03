# Practice: Z-score, growth rates and EVA

Five short mixed problems. Work each on paper first; every step is shown in the solution. All amounts in one problem use the same currency.

<div class="question">

**Question 1 (Z-score).** Delta Tools, a listed manufacturer, reports: working capital €60,000; total assets €300,000; retained earnings €45,000; EBIT €36,000; market value of equity €120,000; total liabilities €180,000; sales €330,000.

a) Compute Altman's Z-score (original model, weight 1.0 on $X_5$).
b) Which zone is Delta in, and which single ratio contributes most to the score?

<details class="solution"><summary>Show solution</summary>

**Plan.** Compute the five ratios, multiply by the weights 1.2, 1.4, 3.3, 0.6, 1.0, add up, and compare to 1.81 and 2.99.

**Execute.**

| | Ratio | Value | Weight | Weighted |
|---|---|---|---|---|
| $X_1$ | 60,000 / 300,000 | 0.2000 | 1.2 | 0.2400 |
| $X_2$ | 45,000 / 300,000 | 0.1500 | 1.4 | 0.2100 |
| $X_3$ | 36,000 / 300,000 | 0.1200 | 3.3 | 0.3960 |
| $X_4$ | 120,000 / 180,000 | 0.6667 | 0.6 | 0.4000 |
| $X_5$ | 330,000 / 300,000 | 1.1000 | 1.0 | 1.1000 |
| **Z** | | | | **2.3460** |

a) $Z = 2.35$ (rounded to 2 decimals).

b) $1.81 < 2.35 < 2.99$: **grey zone**. The largest contribution is $X_5$ (sales / total assets) at 1.10, followed by $X_4$ at 0.40.

**Evaluate.** Delta is not in distress but not safe either; its score leans on asset turnover rather than on profitability or retained earnings, so a sales dip would pull it towards the distress line.

</details>
</div>

<div class="question">

**Question 2 (SGR and IGR).** Nova Foods has shareholders' equity of €250 m, total assets of €500 m and net income of €50 m. It pays €15 m in dividends.

a) Compute the sustainable growth rate.
b) Compute the internal growth rate.
c) Management plans to grow sales by 20% next year. What does your answer to (a) imply?

<details class="solution"><summary>Show solution</summary>

**Plan.** SGR = ROE × (1 − d); IGR = ROA × (1 − d). Then compare 20% to SGR.

**Execute.**

ROE $= 50 / 250 = 0.2000 = 20\%$. Payout $d = 15 / 50 = 0.3000$. Retention $= 1 - 0.30 = 0.7000$.

a) $\text{SGR} = 0.20 \times 0.70 = 0.1400 = 14\%$.

ROA $= 50 / 500 = 0.1000 = 10\%$.

b) $\text{IGR} = 0.10 \times 0.70 = 0.0700 = 7\%$.

c) $20\% > 14\%$: growing at 20% exceeds what retained earnings plus proportional borrowing can fund. Nova will need **external financing**: issue new equity, borrow beyond its current debt-to-equity ratio, cut the payout, or raise margins and asset efficiency.

**Evaluate.** Note the ordering IGR (7%) < SGR (14%) < planned growth (20%): with no outside money at all only 7% is fundable; keeping leverage constant allows 14%; anything above that changes the capital structure.

</details>
</div>

<div class="question">

**Question 3 (Realistic growth rate).** Orion Logistics: net income €100 m, dividends €40 m, depreciation and amortisation €25 m, shareholders' equity €400 m, long-term debt €200 m.

Compute the lecturer's realistic growth rate (RGR) and state in one sentence how it differs from the SGR.

<details class="solution"><summary>Show solution</summary>

**Plan.** RGR = (NI − Dividends − D&A) / (Equity + Long-term debt).

**Execute.**

Numerator $= 100 - 40 - 25 = 35$.

Denominator $= 400 + 200 = 600$.

$\text{RGR} = 35 / 600 = 0.0583 = 5.83\%$ (rounded to 2 decimals of a percent).

For comparison, $\text{SGR} = \text{ROE} \times (1 - d) = (100 / 400) \times (1 - 0.40) = 0.25 \times 0.60 = 15\%$.

**Evaluate.** The RGR (5.83%) is far below the SGR (15%) because it deducts depreciation and amortisation and spreads the remaining cash over *both* equity and long-term debt. The slides call the SGR a *maximum* rate and the RGR the rate you can *realistically expect*.

</details>
</div>

<div class="question">

**Question 4 (EVA).** Helios Energy has EBIT of €300 m, a tax rate of 25%, invested capital of €1,500 m and a WACC of 9%.

a) Compute NOPAT, the capital charge and EVA.
b) Compute ROIC and confirm EVA with the spread formula.
c) Is Helios creating or destroying value?

<details class="solution"><summary>Show solution</summary>

**Plan.** NOPAT = EBIT × (1 − T); capital charge = WACC × invested capital; EVA = NOPAT − capital charge; ROIC = NOPAT / invested capital; EVA = (ROIC − WACC) × invested capital.

**Execute.**

a) NOPAT $= 300 \times (1 - 0.25) = 300 \times 0.75 = 225$.

Capital charge $= 0.09 \times 1{,}500 = 135$.

EVA $= 225 - 135 = €90$ m.

b) ROIC $= 225 / 1{,}500 = 0.1500 = 15\%$.

Spread $= 15\% - 9\% = 6\%$; EVA $= 0.06 \times 1{,}500 = 90$. Same answer.

c) EVA is positive and ROIC (15%) exceeds WACC (9%): Helios **creates value**. Its accounting profit after tax overstates the achievement by €135 m, the cost of the capital tied up.

**Evaluate.** Every euro of invested capital earns 6 cents more than investors require. If Helios can invest *more* capital at 15%, growth adds value; if new projects only earn 7%, growth would destroy it.

</details>
</div>

<div class="question">

**Question 5 (Simple valuation and interpretation).** Vega Retail expects free cash flow of €50 m next year, growing at 3% a year indefinitely. Its WACC is 8%, net debt is €300 m and it has 100 m shares outstanding.

a) Estimate the enterprise value, the equity value and the value per share.
b) True or false: "A company with ROIC below its WACC should grow revenue as fast as possible to catch up."

<details class="solution"><summary>Show solution</summary>

**Plan.** Growing perpetuity $V_0 = FCF_1 / (r_{wacc} - g)$; equity = EV − net debt; per share = equity / shares. Then apply the ROIC–WACC rule.

**Execute.**

a) Enterprise value $= 50 / (0.08 - 0.03) = 50 / 0.05 = €1{,}000$ m.

Equity value $= 1{,}000 - 300 = €700$ m.

Value per share $= 700 / 100 = €7.00$.

b) **False.** When ROIC < WACC, every euro of new capital earns less than it costs, so EVA is negative and growth *multiplies* the loss (the slide's Company B: ROIC 8%, WACC 12%, growth 25% is "destroying value"). The firm should first raise ROIC above WACC (margins, asset turnover, exit weak businesses) and only then grow.

**Evaluate.** The DCF value is very sensitive to $r_{wacc} - g$: at $g = 4\%$ the enterprise value would be $50 / 0.04 = €1{,}250$ m, so always state your assumptions.

</details>
</div>
