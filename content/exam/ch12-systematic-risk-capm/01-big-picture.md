# Big picture: from one stock to a portfolio, and from risk to the return you should demand

Look at the one picture this whole chapter builds towards: a straight line with beta along the bottom and expected return up the side.

<div data-diagram="sml"></div>

Every security in the chapter ends up as a dot on that line: its height (the return investors demand) is set by its position along the floor (its beta, the systematic risk it carries).

Chapter 11 taught you to measure the return and the risk (volatility) of **one** stock, and ended with the key insight that diversification removes the independent (firm-specific) risk but not the common (market) risk. Chapter 12 finishes that story in two moves:

1. **Portfolios.** How do you compute the return and the volatility of a *combination* of stocks? The return is easy (a weighted average). The volatility is not, because it depends on how the stocks move together: their **correlation**.
2. **Pricing risk.** Since investors can diversify for free, the market only rewards the risk that cannot be diversified away: **systematic risk**. We measure a stock's systematic risk with its **beta** ($\beta$), and the **Capital Asset Pricing Model (CAPM)** turns that beta into the expected return (the cost of equity capital) a stock should earn.

The chapter title, "Systematic Risk and the Equity Risk Premium", is literally the two halves of the CAPM formula: $E[R_i] = r_f + \beta_i \times (E[R_{Mkt}] - r_f)$, i.e. risk-free rate plus (systematic risk) × (market/equity risk premium).

<div class="memo">

**The chapter in five lines.** Say these aloud until they come without the page:
1. *The pie must close:* weight = value ÷ total, weights sum to 1.
2. *Returns average, risk does not:* $E[R_P] = \sum w_i E[R_i]$, but portfolio volatility sits below the weighted average unless $\rho = +1$.
3. *(a + b)² with a correlation knob:* two-stock variance $= a^2 + b^2 + 2ab\rho$ with $a = w_1\sigma_1$, $b = w_2\sigma_2$.
4. *Beta is how much it Bends with the market:* $\beta = \mathrm{Cov}(R_i,R_{Mkt})/\mathrm{Var}(R_{Mkt})$; the market has $\beta = 1$; portfolio beta is a plain weighted average.
5. *Base + Beta × Bonus:* $E[R] = r_f + \beta \times (E[R_{Mkt}] - r_f)$ is the cost of equity; drawn against beta it is the security market line, and a stock above the line is a buy.

</div>

## Why it matters for the exam

The lecturer's slides cover four things in depth: portfolio weights and returns (Example 12.1), expected return of a portfolio, the volatility of a two-stock portfolio (Example 12.3: Microsoft with Hewlett-Packard and with Alaska Air), and the CAPM applied to a portfolio two ways (Example 12.8: Pfizer and Mastercard). The module guide adds beta, the market portfolio, and the security market line. Every one of these appeared in the mock exams in some form.

## The questions the exam can ask

1. **Weights and return of a portfolio.** "You hold 100 shares at \$40 and 230 shares at \$25. Prices change to … What is the portfolio return? What are the new weights?"
2. **Expected return of a portfolio.** Weighted average of the expected returns, with weights built from money amounts, not share counts.
3. **Volatility of a two-stock portfolio.** Given two volatilities, two weights and a correlation (or covariance), compute the variance and take the square root. Know what happens when $\rho = +1$, $0$, $-1$.
4. **Theory of diversification.** Why portfolio risk is *less* than the weighted average of the stocks' risks; why volatility of a single stock exceeds that of a diversified portfolio; what correlation means.
5. **Beta.** What it measures, how to read it off a regression line or a "stock moves 1.2% when the market moves 1%" statement, how to compute it from covariance and variance, and what $\beta = 0, 1, >1, <0$ mean. Beta versus volatility.
6. **The market portfolio.** Value-weighted; proxied by an index such as the S&P 500. Compute market-cap weights.
7. **CAPM.** Expected return / cost of equity from $r_f$, $\beta$ and the market risk premium. Also backwards: solve for $\beta$ or for the market risk premium.
8. **Portfolio beta and the SML.** Portfolio beta is a weighted average of betas; the security market line plots expected return against beta; a stock above the line is a buy, below it is not.

<div class="tip">

**How to study this chapter.** Read lessons 02 to 06 in order with a pen. Each lesson has one worked example per formula; redo it yourself before moving on, and do not open the next lesson until you have passed the recall check at the end of the current one (write the answers, then compare). Then do the practice sets. The formula sheet you get in the exam prints every formula of this chapter (portfolio weight and return, the two-stock variance, correlation = covariance ÷ product of volatilities, market capitalisation, beta = covariance ÷ market variance, portfolio beta, the CAPM), but in a cramped block with no words. Lesson 07 walks through that block line by line so you can find each formula under exam pressure; the skill you must bring is knowing *which* line answers *which* question.

</div>

<div class="tip">

**In the book:** Chapter opener and introduction, pp. 363–364 (PDF 392–393), **Skim**; §12.4 Summary of the Capital Asset Pricing Model and The Big Picture, pp. 388–389 (PDF 417–418), **Should read**. Full reading plan: [Read in the book](/chapters/ch12-systematic-risk-capm/read-in-the-book).

</div>
