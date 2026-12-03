# The CAPM and the security market line: from beta to expected return

You now have a measure of systematic risk (beta). The last step is to turn it into a price: how much extra return should an investor demand for bearing it? That is the job of the **Capital Asset Pricing Model (CAPM)**.

## 1. The market risk premium (equity risk premium)

Investors are risk-averse: they only hold the risky market portfolio instead of risk-free bills if they expect to be paid for it. The **market risk premium** is that payment:

$$
\text{Market risk premium} = E[R_{Mkt}] - r_f
$$

where $E[R_{Mkt}]$ is the expected return on the market portfolio and $r_f$ is the risk-free interest rate (the yield on short-term government bills). Because the market portfolio is a portfolio of equities, the same number is also called the **equity risk premium**; that is the phrase in the chapter title. It is the reward per unit of systematic risk, i.e. per unit of beta. Exam questions give it to you, either directly ("the market risk premium is 6%") or indirectly ("the expected return on the market is 10% and the risk-free rate is 4%", so the premium is 6%).

<div class="warn">

**The most common CAPM mistake.** Multiplying beta by the market's *return* instead of by the market's *excess* return. If the question gives $E[R_{Mkt}] = 10\%$ and $r_f = 4\%$, the risk premium is $10\% - 4\% = 6\%$, not 10%. Always check: is the number I am about to multiply beta by a *premium* (already net of $r_f$) or a *total return*?

</div>

## 2. The Capital Asset Pricing Model

The CAPM says: the expected return of any security equals the risk-free rate plus its beta times the market risk premium.

$$
E[R_i] = r_f + \beta_i \times \underbrace{\left(E[R_{Mkt}] - r_f\right)}_{\text{market risk premium}} \qquad (12.6)
$$

The part $\beta_i \times (E[R_{Mkt}] - r_f)$ is the **risk premium for security $i$**: its systematic risk times the price of systematic risk. The formula sheet writes the same thing as $R_E = R_f + \beta_E \times (R_m - R_f)$ under "Cost of equity (CAPM)", and in words: *Expected return for investment $i$ = risk-free rate + $\beta_i$ × risk premium per unit of systematic risk.*

What the CAPM claims (Critical Thinking question 5): **systematic risk drives expected returns**. Nothing else about the stock, not its total volatility, not its firm-specific risk, enters the formula.

Three sanity checks built into the formula:

- $\beta = 0 \Rightarrow E[R] = r_f$. No systematic risk, no premium (the risk-free asset).
- $\beta = 1 \Rightarrow E[R] = E[R_{Mkt}]$. Average systematic risk earns the market return.
- $\beta < 0 \Rightarrow E[R] < r_f$. A negative-beta stock has a *negative* risk premium: it pays off when the market falls, so it acts as recession insurance and investors accept a return below the risk-free rate to hold it (textbook problem 29).

<div class="key">

**Worked example (Example 12.8 inputs).** Risk-free rate 3%, market risk premium 6%. Pfizer has $\beta = 0.7$; Mastercard has $\beta = 1.2$.

$E[R_{PFE}] = 3\% + 0.7 \times 6\% = 3\% + 4.2\% = 7.2\%$

$E[R_{MA}] = 3\% + 1.2 \times 6\% = 3\% + 7.2\% = 10.2\%$

Mastercard's higher beta earns a higher premium (7.2 points versus 4.2) above the same risk-free rate.

</div>

<div class="key">

**Worked example with the market return given (textbook problem 28).** PepsiCo has $\beta = 0.73$, the risk-free rate is 4%, and the expected market return is 10%.

Step 1: market risk premium $= 10\% - 4\% = 6\%$.

Step 2: $E[R] = 4\% + 0.73 \times 6\% = 4\% + 4.38\% = 8.38\%$.

</div>

## 3. The CAPM as the cost of equity capital

Turn the sentence around. If investors *expect* (demand) 8.38% from PepsiCo's shares, then PepsiCo must earn at least 8.38% on equity-financed investments to satisfy them. The CAPM expected return is therefore the firm's **cost of equity capital**, and for a project it is the **cost of capital** to use as the discount rate (the $r$ in NPV), *provided the project has the same risk (beta) as the firm*.

Two rules:

1. Use the **beta of the project**, which is the beta of the firm's equity if the project is typical for the firm. If the project is in a different line of business, use the beta of firms in *that* business.
2. The cost of capital does not depend on who the investor is or how volatile the project is in isolation; only on its systematic risk.

<div class="key">

**Worked example (textbook problem 35).** A coffee company's stock has $\beta = 0.6$. The risk-free rate is 5% and the market risk premium is 5.5%. What return must the company produce to compensate its equity investors?

$r_E = 5\% + 0.6 \times 5.5\% = 5\% + 3.3\% = 8.3\%$.

Any new coffee shop the firm opens should be evaluated with an 8.3% discount rate (equity-financed, same risk as the firm).

</div>

## 4. The security market line

Plot the CAPM on a graph with beta on the horizontal axis and expected return on the vertical axis. Equation 12.6 is a straight line:

- intercept $= r_f$ (at $\beta = 0$),
- slope $=$ market risk premium $E[R_{Mkt}] - r_f$,
- passing through the market portfolio at $(\beta = 1,\; E[R_{Mkt}])$.

This line is the **security market line (SML)**. It describes the relation between systematic risk and expected return (Critical Thinking question 6). According to the CAPM, **every** security and every portfolio should plot on it, because the only thing that differs between them, as far as expected return is concerned, is beta.

<div data-diagram="sml"></div>

*The security market line: expected return against beta. The line starts at the risk-free rate and rises with slope equal to the market risk premium; the market sits at $\beta = 1$. Slide the beta to read the CAPM return for any stock.*

### Using the SML to judge an investment

If a stock's *expected* return (from your own forecast, an analyst's target, or a price projection) is **above** the SML, it offers more than its systematic risk requires: it is underpriced, a buy. If it is **below** the line, it does not compensate you for its risk: do not buy (you can get the same return with less risk elsewhere on the line).

<div class="key">

**Worked example (textbook problem 34).** A stock with $\beta = 1.2$ is expected to return 11%. The risk-free rate is 5% and the market risk premium is 6%. Should you buy?

CAPM required return: $5\% + 1.2 \times 6\% = 12.2\%$.

The stock offers only 11% $<$ 12.2%: it plots **below** the SML. Do not buy; it does not fully compensate you for a beta of 1.2.

</div>

<div class="tip">

**Exam habit.** For every CAPM question write the three inputs on one line, $r_f = \ldots,\; \beta = \ldots,\; \text{MRP} = \ldots$, converting a market return into a premium first. Then one line of arithmetic, then the answer in percent to two decimals. If the question is "should you invest / is the stock fairly priced", end with the comparison sentence: "offered X% vs required Y%, so above/below the SML, so buy/do not buy".

</div>
