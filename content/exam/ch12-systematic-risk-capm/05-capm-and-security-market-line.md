# The CAPM and the security market line: from beta to expected return

You now have a measure of systematic risk (beta). The last step is to turn it into a price: how much extra return should an investor demand for bearing it? That is the job of the **Capital Asset Pricing Model (CAPM)**.

## 1. The market risk premium (equity risk premium)

Investors are risk-averse: they only hold the risky market portfolio instead of risk-free bills if they expect to be paid for it. The **market risk premium** is that payment:

$$
\text{Market risk premium} = E[R_{Mkt}] - r_f
$$

where $E[R_{Mkt}]$ is the expected return on the market portfolio and $r_f$ is the risk-free interest rate (the yield on short-term government bills). Because the market portfolio is a portfolio of equities, the same number is also called the **equity risk premium**; that is the phrase in the chapter title. The textbook estimates it as the historical average excess return of the market: the S&P 500 has beaten U.S. Treasury bonds by 5% to 7% a year on average, depending on the period measured. It is the reward per unit of systematic risk, i.e. per unit of beta. Exam questions give it to you, either directly ("the market risk premium is 6%") or indirectly ("the expected return on the market is 10% and the risk-free rate is 4%", so the premium is 6%).

Two details from the newer sibling edition on the inputs (book material; may not be on the slides). The risk-free rate is taken from government (Treasury) yields, and its maturity is matched to the horizon of the investment: a short-term bill rate for a short-lived project, a long-term (10- to 30-year) bond yield when valuing a stock. For the premium itself, the book reports that the S&P 500 has beaten one-year Treasuries by about 7.7% a year on average since 1926 but by only about 5.0% since 1965 (3.9% over ten-year Treasuries), and that most analysts expect a future premium of roughly 4% to 6% over Treasury bills (3% to 5% over long-term bonds). An alternative "fundamental" estimate of the market's expected return is dividend yield plus expected dividend growth: a 2% yield and 6% growth give 8%.

<div class="warn">

**The most common CAPM mistake.** Multiplying beta by the market's *return* instead of by the market's *excess* return. If the question gives $E[R_{Mkt}] = 10\%$ and $r_f = 4\%$, the risk premium is $10\% - 4\% = 6\%$, not 10%. Always check: is the number I am about to multiply beta by a *premium* (already net of $r_f$) or a *total return*?

</div>

## 2. The Capital Asset Pricing Model

The CAPM says: the expected return of any security equals the risk-free rate plus its beta times the market risk premium.

$$
E[R_i] = r_f + \beta_i \times \underbrace{\left(E[R_{Mkt}] - r_f\right)}_{\text{market risk premium}} \qquad (12.6)
$$

<div class="memo">

**Base + Beta × Bonus.** $E[R] = r_f + \beta \times (E[R_{Mkt}] - r_f)$: the risk-free *base*, plus the stock's *beta*, times the market's *bonus* for risk (the market risk premium). **Premium, not return:** subtract $r_f$ before multiplying. If the question gives the market *return*, the bonus is the premium, never the whole return.

</div>

Build the formula piece by piece below: set the base, the bonus and the beta, and watch the bar for the expected return grow or shrink.

<div data-diagram="capm-builder"></div>

The grey base never changes with beta; only the second block does, and it is beta × premium, so a stock with $\beta = 2$ gets twice the market's bonus on top of the same base.

The part $\beta_i \times (E[R_{Mkt}] - r_f)$ is the **risk premium for security $i$**: its systematic risk times the price of systematic risk. The formula sheet writes the same thing as $R_E = R_f + \beta_E \times (R_m - R_f)$ under "Cost of equity (CAPM)", and in words: *Expected return for investment $i$ = risk-free rate + $\beta_i$ × risk premium per unit of systematic risk.*

What the CAPM claims (Critical Thinking question 5): **systematic risk drives expected returns**. Nothing else about the stock, not its total volatility, not its firm-specific risk, enters the formula.

Because investors will not buy a security unless they expect at least this return, the textbook also calls it the security's **required return**. The CAPM is the main method large firms use for the cost of equity: the surveys the book cites found that more than 70% of CFOs, and 85% of a sample of large firms, rely on it, and William Sharpe received the 1990 Nobel Prize for developing it (book facts; may not be on the slides).

Three sanity checks built into the formula:

- $\beta = 0 \Rightarrow E[R] = r_f$. No systematic risk, no premium (the risk-free asset).
- $\beta = 1 \Rightarrow E[R] = E[R_{Mkt}]$. Average systematic risk earns the market return.
- $\beta < 0 \Rightarrow E[R] < r_f$. A negative-beta stock has a *negative* risk premium: it pays off when the market falls, so it acts as recession insurance and investors accept a return below the risk-free rate to hold it (textbook problem 29). The book's example: a firm with $\beta = -0.30$ when $r_f = 4\%$ and $E[R_{Mkt}] = 10\%$ has $E[R] = 4\% - 0.30 \times 6\% = 2.2\%$.

<div class="memo">

**Zero earns the base, one earns the market, minus earns less than the base.** Use the three checks to catch arithmetic slips: a $\beta = 1$ stock must come out at exactly $E[R_{Mkt}]$; a $\beta$ between 0 and 1 must land between $r_f$ and $E[R_{Mkt}]$; a $\beta > 1$ above the market. If your answer breaks one of these, recompute.

</div>

Where the formula comes from (book material; may not be on the slides). The CAPM rests on three assumptions: (1) investors can buy and sell every security at competitive market prices, without taxes or transaction costs, and can borrow and lend at the risk-free rate; (2) investors hold only efficient portfolios, those with the highest expected return for a given volatility; (3) investors have **homogeneous expectations**, the same estimates of volatilities, correlations and expected returns. Because every security must be owned by someone (supply equals demand), the portfolio all investors then hold, the market portfolio, must be the efficient portfolio, and a security's risk premium is proportional to its beta with the market. The book's two conclusions in one line: the market portfolio is efficient, and the risk premium of any investment is its beta times the market risk premium.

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

The older edition's version of this problem adds a distractor: "the market portfolio has an expected return of 10% and a standard deviation of 16%; Johnson & Johnson has a beta of 0.32." The 16% is never used: $E[R] = 4\% + 0.32 \times 6\% = 5.92\%$. The CAPM needs beta, not volatility.

</div>

*Study tip: redo both examples with the page covered, and before each one say aloud which of the three inputs is the "bonus" and whether it still needs $r_f$ subtracted.*

## 3. The CAPM as the cost of equity capital

Turn the sentence around. If investors *expect* (demand) 8.38% from PepsiCo's shares, then PepsiCo must earn at least 8.38% on equity-financed investments to satisfy them. The CAPM expected return is therefore the firm's **cost of equity capital**, and for a project it is the **cost of capital** to use as the discount rate (the $r$ in NPV), *provided the project has the same risk (beta) as the firm*.

<div class="memo">

**What investors demand is what the firm must deliver.** The CAPM expected return is the cost of equity capital. Same number, two names: to the investor it is the return required for the stock's beta; to the firm it is the hurdle rate for equity-financed projects of that risk.

</div>

Two rules:

1. Use the **beta of the project**, which is the beta of the firm's equity if the project is typical for the firm. If the project is in a different line of business, use the beta of firms in *that* business. The book's phrase is "comparable firms in the same line of business"; if such a comparable firm is financed entirely by equity, its equity beta is the project beta (a comparable firm with debt has an equity beta that overstates the risk of its assets, an adjustment the book makes in the cost-of-capital chapter, not here).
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

The contrast the book draws (book material; may not be on the slides): if you plot the same stocks against *volatility* instead of beta, there is no clear relation between an individual stock's volatility and its expected return, because part of each stock's volatility is diversifiable and earns nothing. Only when risk is measured as beta does the straight-line relation appear. This is the textbook's Figure 12.9: panel (a) scatters expected return against volatility and shows no pattern (Boston Beer's expected return could not be predicted from its volatility); panel (b) lines the same stocks up on the SML. (The longer sibling edition also draws a line through the risk-free asset and the market in the *volatility* picture, the capital market line; not needed here.)

<div class="memo">

**Beta on the floor, return up the wall.** The SML has $\beta$ on the x-axis, $E[R]$ on the y-axis, intercept $r_f$, slope = market risk premium, and passes through $(1, E[R_{Mkt}])$. Above the line = underpriced (buy, positive alpha); below = overpriced.

</div>

Look at the line below, then move the risk-free rate and the market risk premium separately: one lifts the whole line, the other tilts it.

<div data-diagram="sml"></div>

Raising $r_f$ shifts the intercept (every stock's return rises by the same amount); raising the premium steepens the slope (high-beta stocks gain most); the market always sits at $\beta = 1$.

*Study tip: draw the SML freehand from memory, labelling the intercept, the slope, the point $(1, E[R_{Mkt}])$, one dot above the line and one below; repeat until it takes under a minute.*

### Using the SML to judge an investment

If a stock's *expected* return (from your own forecast, an analyst's target, or a price projection) is **above** the SML, it offers more than its systematic risk requires: it is underpriced, a buy. If it is **below** the line, it does not compensate you for its risk: do not buy (you can get the same return with less risk elsewhere on the line).

Click each stock in the picture below to see the gap between what it offers and what the line says it should offer.

<div data-diagram="alpha-on-sml"></div>

That gap is the stock's alpha: positive above the line (underpriced, buy), negative below it (overpriced, avoid); if the CAPM held exactly, every stock would sit on the line and every alpha would be zero. The book defines alpha as the difference between a stock's expected return and the return the SML requires for its beta; estimated from past returns (the regression intercept of lesson 04) it is a risk-adjusted measure of past performance, and the book notes that past alphas do not tend to persist, unlike betas.

<div class="key">

**Worked example (textbook problem 34).** A stock with $\beta = 1.2$ is expected to return 11%. The risk-free rate is 5% and the market risk premium is 6%. Should you buy?

CAPM required return: $5\% + 1.2 \times 6\% = 12.2\%$.

The stock offers only 11% $<$ 12.2%: it plots **below** the SML. Do not buy; it does not fully compensate you for a beta of 1.2.

</div>

<div class="tip">

**Exam habit.** For every CAPM question write the three inputs on one line, $r_f = \ldots,\; \beta = \ldots,\; \text{MRP} = \ldots$, converting a market return into a premium first. Then one line of arithmetic, then the answer in percent to two decimals. If the question is "should you invest / is the stock fairly priced", end with the comparison sentence: "offered X% vs required Y%, so above/below the SML, so buy/do not buy".

</div>

<div class="recall">

1. Write the CAPM from memory and say it in the "Base + Beta × Bonus" words.
2. $r_f = 3\%$, expected market return 9%, $\beta = 1.5$. Expected return? (Watch the trap.)
3. What does the CAPM say determines a stock's expected return, and what does it say does *not*?
4. Describe the SML: axes, intercept, slope, one point it always passes through.
5. A stock with $\beta = 0.8$ is offered at 8%; $r_f = 4\%$, MRP $= 6\%$. Above or below the line, and what do you do?

<details class="solution"><summary>Show answers</summary>

1. $E[R_i] = r_f + \beta_i (E[R_{Mkt}] - r_f)$: base (risk-free rate) plus beta times the market's bonus (risk premium).
2. Premium first: $9\% - 3\% = 6\%$. Then $3\% + 1.5 \times 6\% = 12\%$ (not $3\% + 1.5 \times 9\% = 16.5\%$).
3. Systematic risk (beta) alone determines it; total volatility and firm-specific risk do not.
4. Beta on the horizontal axis, expected return on the vertical; intercept $r_f$; slope = market risk premium; passes through $(1, E[R_{Mkt}])$.
5. Required $= 4\% + 0.8 \times 6\% = 8.8\%$; offered 8% is below the line: overpriced, do not buy.

</details>
</div>

<div class="tip">

**In the book:** §12.4 The CAPM Equation Relating Risk to Expected Return, pp. 383–384 (PDF 412–413), **Must read**; §12.4 The Security Market Line with Example 12.7, pp. 385–387 (PDF 414–416), **Must read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
