# Predictive models and financial metrics

Background for Session 10. These tools belong to the group report, but they are the most "exam-like" of the background sessions because they are formulas. Learn the five Z-score ratios, the two growth-rate formulas and the EVA logic; each has one worked example below, taken from the lecturer's Excel templates where possible.

## Why assess financial performance at all?

Because the stakeholder model is Max (F + S + E + G), not Max (S + E + G). After the ESG assessment, the report still has to show the **financial impact**: is the company profitable, solvent, growing at a rate it can afford, and creating value above its cost of capital?

## 1. Financial statement analysis (ratios)

The slides ask for at least two ratios per category and a **horizontal analysis** (trend over at least five years). The categories and the ratios you will meet most:

| Category | Ratio | Formula |
|---|---|---|
| Liquidity | Current ratio | Current assets / Current liabilities |
| Liquidity | Quick ratio | (Current assets − Inventory) / Current liabilities |
| Asset management | Total asset turnover | Sales / Total assets |
| Debt management | Debt-to-equity | Total debt / Shareholders' equity |
| Debt management | Interest coverage | EBIT / Interest expense |
| Profitability | Net profit margin | Net income / Sales |
| Profitability | Return on assets (ROA) | Net income / Total assets |
| Profitability | Return on equity (ROE) | Net income / Shareholders' equity |
| Market value | P/E ratio | Share price / Earnings per share |

**EBIT** = earnings before interest and taxes = operating profit. **Retained earnings** = cumulative profits kept in the business. **Working capital** = current assets − current liabilities.

## 2. Corporate failure prediction: Altman's Z-score

Altman (1968) used *multiple discriminant analysis* (MDA) to find the combination of five ratios that best separated bankrupt from healthy manufacturing firms. Each ratio gets a fixed weight; the weighted sum is the **Z-score**.

$$
Z = 1.2\,X_1 + 1.4\,X_2 + 3.3\,X_3 + 0.6\,X_4 + 1.0\,X_5
$$

| Ratio | Definition | What it measures |
|---|---|---|
| $X_1$ | Working capital / Total assets | Liquidity |
| $X_2$ | Retained earnings / Total assets | Leverage (how much of the firm is self-financed) |
| $X_3$ | EBIT (profit before interest and tax) / Total assets | Productivity of assets |
| $X_4$ | Market value of equity / Book value of total liabilities | Market's view, captures a decline in market value |
| $X_5$ | Sales / Total assets | Asset efficiency |

**Interpretation (original public-company model):**

| Z-score | Zone | Meaning |
|---|---|---|
| above 2.99 | Safe zone | Low probability of failure |
| 1.81 to 2.99 | Grey zone | Watch; inconclusive |
| below 1.81 | Distress zone | High probability of failure within about two years |

**Variants on the slide** (same logic, different weights, for firms the original model was not built for):

- Original public manufacturing: $Z = 1.2X_1 + 1.4X_2 + 3.3X_3 + 0.6X_4 + 0.999X_5$ (the 0.999 is usually rounded to 1.0).
- **Model A, private manufacturing** ($X_4$ uses *book* value of equity / total liabilities): $Z' = 0.717X_1 + 0.847X_2 + 3.107X_3 + 0.420X_4 + 0.998X_5$; zones 1.23 and 2.90.
- **Model B, private non-manufacturing** (drops $X_5$, sales/total assets, because asset turnover differs too much across industries): $Z'' = 6.56X_1 + 3.26X_2 + 6.72X_3 + 1.05X_4$; zones 1.10 and 2.60.

<div class="key">

**Worked example (lecturer's Z-score template, year 2011).** Working capital 95,000; total assets 370,000; retained earnings 70,000; EBIT 60,000; shareholders' equity 170,000 (the template uses book equity for $X_4$); total liabilities 200,000; sales 400,000.

| | Ratio | Value | Weight | Weighted |
|---|---|---|---|---|
| $X_1$ | 95,000 / 370,000 | 0.2568 | 1.2 | 0.3081 |
| $X_2$ | 70,000 / 370,000 | 0.1892 | 1.4 | 0.2649 |
| $X_3$ | 60,000 / 370,000 | 0.1622 | 3.3 | 0.5351 |
| $X_4$ | 170,000 / 200,000 | 0.8500 | 0.6 | 0.5100 |
| $X_5$ | 400,000 / 370,000 | 1.0811 | 1.0 | 1.0811 |
| **Z** | | | | **2.6992** |

$Z \approx 2.70$: **grey zone** (between 1.81 and 2.99). The template's 2015 column gives $Z = 2.22$, still grey but deteriorating because liabilities grew from 200,000 to 370,000 (so $X_4$ fell to 0.51). Its "what if" column, with liabilities cut to 100,000, gives $Z = 3.30$: safe zone. That is the point of the model: you can see which lever moves the score.

</div>

<div class="warn">

**Common mistake.** $X_4$ is a market-to-book comparison: *market* value of equity over *book* value of liabilities in the original model. If only book equity is available (private company, or the lecturer's template) say so and consider Model A. Also, $X_5$ enters with weight 1.0, so a firm with high asset turnover can look "safe" on $X_5$ alone; read the zone, not just the number.

</div>

## 3. Growth rates: how fast can the firm afford to grow?

Growing sales needs more assets, which need financing. Three rates tell you how much growth the firm can fund itself.

**Sustainable growth rate (SGR)**: the maximum growth rate using internally generated funds *without issuing new equity or raising the debt-to-equity ratio* (the firm may borrow in proportion to the new equity).

$$
\text{SGR} = \text{ROE} \times (1 - d) = \text{ROE} \times \text{retention rate}
$$

where $\text{ROE} = \dfrac{\text{Net income}}{\text{Shareholders' equity}}$ and the payout ratio $d = \dfrac{\text{Dividends}}{\text{Net income}} = \dfrac{\text{DPS}}{\text{EPS}}$. The retention rate (plough-back) is $1 - d$.

**Internal growth rate (IGR)**: the maximum growth rate using retained earnings only, with **no new external financing at all** (no new debt, no new equity). Replace ROE by ROA:

$$
\text{IGR} = \text{ROA} \times (1 - d), \qquad \text{ROA} = \frac{\text{Net income}}{\text{Total assets}}
$$

Because ROA ≤ ROE whenever the firm has debt, IGR ≤ SGR. (The textbook's exact versions divide by one minus the product, $\text{IGR} = \frac{\text{ROA}\,b}{1-\text{ROA}\,b}$ with $b = 1-d$, and similarly for SGR with ROE; the course uses the simple product form shown on the slide.)

**Realistic growth rate (RGR)**: the lecturer's correction for the weakness that SGR ignores debt and non-cash charges. It asks what growth the firm can *realistically* fund from cash it actually keeps, relative to all its long-term capital:

$$
\text{RGR} = \frac{\text{Net income} - \text{Dividends} - \text{Depreciation \& Amortisation}}{\text{Shareholders' equity} + \text{Long-term debt}}
$$

<div class="key">

**Worked example (from the slide).** Shareholders' equity $400, net income $100, of which $40 is paid as dividends.

ROE $= 100 / 400 = 0.25 = 25\%$. Payout $d = 40 / 100 = 0.40$. Retention $= 0.60$.

$\text{SGR} = 0.25 \times 0.60 = 0.15 = 15\%$.

The company can grow sales and earnings up to 15% a year without new equity and without changing its debt-to-equity ratio. (The slide prints "0.15%"; it means 0.15, i.e. 15%.)

**Extend it.** Suppose total assets are $1,000 and long-term debt is $100, with depreciation and amortisation of $20.

$\text{ROA} = 100 / 1{,}000 = 0.10$; $\text{IGR} = 0.10 \times 0.60 = 0.06 = 6\%$ (no external financing at all).

$\text{RGR} = (100 - 40 - 20) / (400 + 100) = 40 / 500 = 0.08 = 8\%$.

Reading: 6% with no outside money; 8% on the lecturer's realistic basis; 15% if debt grows in step with equity.

</div>

**How to interpret.** If actual growth is **faster** than the SGR, the firm needs extra cash: it must raise equity or borrow beyond its target leverage (or cut dividends, or improve margins). If it grows **slower**, it accumulates excess cash. Compare actual five-year sales growth to SGR, IGR and RGR in the report.

## 4. Economic profit and Economic Value Added (EVA)

**Accounting profit** (GAAP/IFRS net income) deducts interest paid to lenders but not the return shareholders require. **Economic profit** deducts the cost of *all* capital: it is the return above the required rate of return.

Two ways to see it:

1. **Compare ratios**: ROIC versus WACC. If $\text{ROIC} > \text{WACC}$ the company creates value; if $\text{ROIC} < \text{WACC}$ it destroys value.

$$
\text{ROIC} = \frac{\text{NOPAT}}{\text{Invested capital}}, \qquad \text{NOPAT} = \text{EBIT} \times (1 - \text{tax rate})
$$

Invested capital = total debt + total equity − excess cash − non-operating assets (the template's shortcut: total assets − interest-free liabilities = **net assets**).

2. **Economic Value Added (EVA)** turns the spread into a money amount:

$$
\text{EVA} = \text{NOPAT} - \text{WACC} \times \text{Invested capital} = (\text{ROIC} - \text{WACC}) \times \text{Invested capital}
$$

The second term, WACC × capital invested, is the **capital charge** (finance charge). EVA is a form of **residual income**. The template calls ROIC "RONA" (return on net assets): net operating profit after tax divided by fixed assets plus net working capital.

<div class="key">

**Worked example (lecturer's EVA template).** Sales 1,000; variable cost of goods sold 400; overhead 400, so **EBIT = 200**. Tax rate 40%. Total assets 1,000 (fixed 600 + current 400); interest-free liabilities 200. Capital: 60% equity at a cost of equity of 13%, 40% debt at a before-tax cost of 8%.

NOPAT $= 200 \times (1 - 0.40) = 120$.

Net assets (invested capital) $= 1{,}000 - 200 = 800$.

RONA $= 120 / 800 = 0.15 = 15\%$.

WACC $= 0.60 \times 0.13 + 0.40 \times 0.08 \times (1 - 0.40) = 0.0780 + 0.0192 = 0.0972 = 9.72\%$.

Capital charge $= 0.0972 \times 800 = 77.76$.

**EVA** $= 120 - 77.76 = 42.24$. Check: $(0.15 - 0.0972) \times 800 = 42.24$.

The template's value-driver tree shows where EVA comes from: profit margin (120 / 1,000 = 12%) × asset turnover (1,000 / 800 = 1.25) = RONA 15%, minus WACC 9.72%, times net assets 800.

</div>

<div class="tip">

**Exam habit.** Whenever a question gives EBIT, a tax rate, capital and WACC, go in this order: NOPAT → capital charge → EVA → sign. A positive EVA and ROIC > WACC are the same statement in two languages. (Aside: the template takes the 13% cost of equity as an input; CAPM on its own inputs, 7% + 1.1 × 5%, would give 12.5%. Use whatever the question gives you.)

</div>

## 5. Simple company valuation

Three ways to put a value on the company for the report, all using formulas on your exam formula sheet:

- **Market capitalisation** = share price × shares outstanding. **Enterprise value (EV)** = market cap + debt − cash. Compare to book equity and to peers (P/E, EV/EBIT).
- **Discounted free cash flow (DCF)**: the formula sheet's "Discounted FCF" line, $V_0 = \sum \frac{FCF_t}{(1 + r_{wacc})^t}$. With a constant growth rate $g$ after next year, use the growing perpetuity: $V_0 = \dfrac{FCF_1}{r_{wacc} - g}$. Equity value = enterprise value − debt (+ cash); per share = equity value / shares.
- **The ROIC–WACC spread** as a value signal: a firm earning exactly its WACC is worth its invested capital; every euro of positive EVA adds value, every euro of negative EVA subtracts it (market value added is the present value of future EVAs).

<div class="key">

**Worked example.** Expected free cash flow next year €80 m, growing 2% a year forever, WACC 10%, net debt €300 m, 50 m shares.

$V_0 = 80 / (0.10 - 0.02) = 80 / 0.08 = €1{,}000$ m enterprise value.

Equity value $= 1{,}000 - 300 = €700$ m. Per share $= 700 / 50 = €14.00$.

</div>

## Formula and vocabulary card

| Item | Formula or definition |
|---|---|
| Z-score (public) | $Z = 1.2X_1 + 1.4X_2 + 3.3X_3 + 0.6X_4 + 1.0X_5$; safe > 2.99, grey 1.81–2.99, distress < 1.81 |
| $X_1 \ldots X_5$ | WC/TA, RE/TA, EBIT/TA, MV equity/BV liabilities, Sales/TA |
| ROE, ROA | NI / Equity; NI / Total assets |
| Payout ratio $d$ | Dividends / Net income = DPS / EPS; retention = $1 - d$ |
| SGR | ROE × (1 − d) |
| IGR | ROA × (1 − d) |
| RGR | (NI − Dividends − D&A) / (Equity + Long-term debt) |
| NOPAT | EBIT × (1 − tax rate) |
| ROIC (RONA) | NOPAT / Invested capital (net assets) |
| WACC | $\frac{E}{V} r_E + \frac{D}{V} r_D (1 - T_C)$ |
| EVA | NOPAT − WACC × Invested capital = (ROIC − WACC) × Invested capital |
| Capital charge | WACC × Invested capital |
| Growing-perpetuity value | $FCF_1 / (r_{wacc} - g)$ |
