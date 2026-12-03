# The question-type gallery: what each formula's question looks like

Formulas are easier to recognise when you have seen the *shape* of the question they belong to: how the data is laid out, which words appear, what the picture is. This gallery shows, for each calculation type in the four chapters, a typical question stem, the shape of the data, the picture, and a one-line solution. Theory question types are mapped at the end.

Start with the map of the whole exam. Click any question type for an example stem.

<div data-diagram="question-map"></div>

## Chapter 11: returns and risk of one investment

### Type 1. "What was the return?"

**Stem:** *You bought a share at €40, received a €1.20 dividend, and sold it a year later at €43. What was your realised return?*
**Data shape:** two prices and one dividend. **Picture:** the return split into "what it pays" and "what it gains".

<div data-diagram="return-decomposition"></div>

**Solution line:** $R = \frac{1.20}{40} + \frac{43 - 40}{40} = 3\% + 7.5\% = 10.5\%$.

### Type 2. "What are the average return and the volatility?"

**Stem:** *A stock returned 10%, −5%, 20%, 5% and −10% over five years. Estimate its expected return and volatility.*
**Data shape:** a list of yearly returns (sometimes a table of prices you must first turn into returns). **Picture:** the four moves, spread, square, share, square-root.

<div data-diagram="variance-steps"></div>

**Solution line:** $\overline{R} = 4\%$; squared deviations sum to 570 (in %²); $\mathrm{Var} = 570/4 = 142.5$; $\mathrm{SD} = \sqrt{142.5} = 11.94\%$. If the stem says "compound" or "geometric", multiply the $(1+R)$'s instead and take the fifth root.

### Type 3. "In what range will next year's return fall (95%)?" and "How accurate is the average?"

**Stem:** *Given the average of 4% and volatility of 11.94% above, give the 95% prediction interval for next year, and the 95% confidence interval for the expected return.*
**Data shape:** an average and an SD, possibly with $T$. **Picture:** the bell curve with two SDs each side.

<div data-diagram="distribution"></div>

**Solution line:** next year: $4\% \pm 2 \times 11.94\% = [-19.9\%,\ 27.9\%]$. The average itself: $SE = 11.94\%/\sqrt{5} = 5.34\%$, so $[4\% - 10.7\%,\ 4\% + 10.7\%] = [-6.7\%,\ 14.7\%]$.

### Type 4. "Volatility of an equal-weighted portfolio of independent stocks"

**Stem:** *Each of 25 uncorrelated stocks has a volatility of 40%. What is the volatility of an equally weighted portfolio?*
**Data shape:** one σ, one $n$, the word "independent" or "uncorrelated". **Picture:** the diversification curve.

<div data-diagram="diversification"></div>

**Solution line:** $40\%/\sqrt{25} = 8\%$. If the stocks are *not* independent the curve flattens at the systematic risk and this shortcut does not apply.

## Chapter 12: portfolios, beta and the CAPM

### Type 5. "Expected return and volatility of a two-stock portfolio"

**Stem:** *You put 60% in A (E[R] 14%, SD 30%) and 40% in B (E[R] 7%, SD 15%); the correlation is 0.3. Find the portfolio's expected return and volatility.*
**Data shape:** two rows of (weight or value, expected return, volatility) plus one correlation or covariance. **Picture:** the curve bending left as correlation falls.

<div data-diagram="two-stock"></div>

**Solution line:** $E[R_P] = 0.6 \times 14\% + 0.4 \times 7\% = 11.2\%$. $a = 0.6 \times 0.30 = 0.18$, $b = 0.4 \times 0.15 = 0.06$; $\mathrm{Var} = 0.18^2 + 0.06^2 + 2 \times 0.18 \times 0.06 \times 0.3 = 0.0324 + 0.0036 + 0.00648 = 0.04248$; $\mathrm{SD} = 20.6\%$. Check: below the weighted average $0.6 \times 30 + 0.4 \times 15 = 24\%$, as it must be.

### Type 6. "What is the beta?"

**Stem:** *A stock's correlation with the market is 0.5, its volatility is 40% and the market's volatility is 20%. What is its beta?* or *The covariance with the market is 0.02 and the market variance is 0.04.* or *When the market rises 10% the stock rises 15%.*
**Data shape:** statistics about the stock *relative to the market*, or two matched moves. **Picture:** the slope of stock return on market return.

<div data-diagram="beta"></div>

**Solution line:** $\beta = 0.5 \times 0.40/0.20 = 1.0$; or $0.02/0.04 = 0.5$; or $15/10 = 1.5$.

### Type 7. "What return should investors require?" (cost of equity)

**Stem:** *The risk-free rate is 3%, the expected market return is 9% and the stock's beta is 1.4. What is its cost of equity?*
**Data shape:** $r_f$, a market number (premium or return), a beta. The words "cost of equity", "required", "expected", "fair", "according to the CAPM". **Picture:** base + beta × bonus.

<div data-diagram="capm-builder"></div>

**Solution line:** premium $= 9\% - 3\% = 6\%$; $E[R] = 3\% + 1.4 \times 6\% = 11.4\%$. Same formula solved backwards when beta or the premium is the unknown.

### Type 8. "Is the stock over- or underpriced?" and "Beta of a portfolio"

**Stem:** *Stock X has beta 0.8 and an expected return of 10%; the SML gives 8.8%. Is it correctly priced?* or *A portfolio is 30% in a beta-1.5 stock and 70% in a beta-0.6 stock; what is its beta?*
**Picture:** the security market line with points above and below.

<div data-diagram="alpha-on-sml"></div>

**Solution line:** 10% is above the SML's 8.8%, so X offers more than its risk requires: underpriced, buy (alpha +1.2%). Portfolio beta $= 0.3 \times 1.5 + 0.7 \times 0.6 = 0.87$.

## Chapter 14: raising equity capital

### Type 9. "Who owns what after the round?"

**Stem:** *A start-up with 2 million shares is valued at €6 million pre-money. A VC invests €2 million. Find the post-money valuation, the price per share, the shares issued and the VC's stake.*
**Data shape:** pre-money (or a price per share), new money, existing shares. **Picture:** the pie before and after.

<div data-diagram="dilution"></div>

**Solution line:** post $= 6 + 2 = 8$m; price $= 6\text{m}/2\text{m} = €3$; new shares $= 2\text{m}/3 = 666{,}667$; VC stake $= 2/8 = 25\%$ (check: $666{,}667/2{,}666{,}667 = 25\%$).

### Type 10. "How much did the IPO cost?"

**Stem:** *Shares were offered at \$18 and closed the first day at \$24.30. 10 million shares were sold with a 7% spread. What was the underpricing, the money left on the table and the underwriters' fee?*
**Picture:** offer price next to first-day close.

<div data-diagram="underpricing-pop"></div>

**Solution line:** underpricing $= 6.30/18 = 35\%$; money left on the table $= 6.30 \times 10\text{m} = \$63\text{m}$; fee $= 0.07 \times 18 \times 10\text{m} = \$12.6\text{m}$.

### Type 11. "What happens in a rights offer?"

**Stem:** *A firm with 1 million shares at €50 offers one new share at €40 for every four held. What is the share price after the offer, and is a shareholder who exercises better or worse off?*

<div data-diagram="rights-issue"></div>

**Solution line:** new shares $= 250{,}000$; value after $= (50\text{m} + 10\text{m})/1.25\text{m} = €48$. A holder of 4 shares had €200; now holds 5 shares worth €240 having paid €40: unchanged. The rights offer protects existing holders from the discount.

## Chapter 15: debt and bond pricing

### Type 12. "What is the bond worth?"

**Stem:** *A 5-year bond with face value 1,000 pays a 6% annual coupon. The yield to maturity is 8%. What is its price?*
**Data shape:** coupon rate, yield, years, face (and the words "annual" or "semi-annual"). **Picture:** the coupons and the face value on a timeline, each shrunk to its present value.

<div data-diagram="bond-cashflows"></div>

**Solution line:** $CPN = 60$; $60 \times \frac{1}{0.08}\left[1 - \frac{1}{1.08^5}\right] + \frac{1000}{1.08^5} = 60 \times 3.9927 + 680.58 = 239.56 + 680.58 = 920.15$. Below par, as it must be when the coupon (6%) is under the yield (8%).

### Type 13. "Premium or discount?" (no price asked)

**Stem:** *A bond has a coupon rate of 5% and a yield to maturity of 4%. Does it trade above or below par?*

<div data-diagram="premium-par-discount"></div>

**Solution line:** coupon over yield, premium (above 1,000). No calculation needed.

### Type 14. "Zero-coupon bond", "convertible", "callable"

**Stems:** *A 3-year zero-coupon bond with face 1,000 sells for 863.84; what is its yield?* / *A convertible bond with face 1,000 converts into 25 shares; the stock trades at 44. Conversion price? Conversion value? Convert?* / *A bond callable at 1,050 in 3 years...*

<div data-diagram="convertible"></div>

**Solution lines:** zero: $(1000/863.84)^{1/3} - 1 = 5.0\%$. Convertible: conversion price $= 1000/25 = 40$; conversion value $= 25 \times 44 = 1{,}100$; the share price (44) is above the conversion price (40), so conversion is in the money. Callable: price the bond with 1,050 as the face value and $N = 3$ to get the yield to call.

## Theory question types

The two past mocks are mostly multiple choice, and the theory questions come in five shapes. Recognise the shape and you know what the examiner wants.

| Shape | Example stem | What is really being tested | Where to find it |
|---|---|---|---|
| **Define** | "Which of the following best describes a debenture?" | the one-line definition in the vocabulary table | each chapter's lesson 07, section C |
| **Compare / contrast** | "What is the difference between a primary and a secondary offering?" | two definitions and the single word that separates them | the "versus" memory hooks |
| **Which is NOT** | "Which of the following is NOT an advantage of going public?" | a list of three to five items you must know completely | lists in the big-picture lesson of each chapter |
| **True or false / always, never** | "Diversification eliminates all risk." | the limit of a rule (systematic risk remains) | the warn boxes |
| **Explain why** | "Why are IPOs underpriced on average?" | a mechanism in two sentences | the key boxes (winner's curse, adverse selection, covenants lower yield) |

<div class="memo">

**Shape first, then content.** Define → recite the table line. Compare → find the one separating word. NOT → list all the items, the odd one out is the answer. Always/never → ask "what about systematic risk / what about the exception?". Why → name the mechanism.

</div>

<div class="recall">

1. Describe in one sentence what the data looks like for a "two-stock volatility" question versus a "volatility of one stock" question.
2. A stem gives a coupon rate and a yield and asks nothing numeric. Which type is it and what is the answer method?
3. Which picture do you draw when a CAPM question appears, and what are its intercept and slope?

<details class="solution"><summary>Show answers</summary>

1. Two-stock: two rows with weights, expected returns and volatilities plus one correlation. One stock: a single list of yearly returns (or prices) over time.
2. The premium/par/discount rule: compare coupon rate to yield; coupon under yield means discount, over means premium, equal means par.
3. The security market line: beta on the x-axis, expected return on the y-axis, intercept at the risk-free rate, slope equal to the market risk premium.

</details>
</div>
