# Mock Exam 3

**25 questions · 90 minutes suggested · 85 marks · pass mark 47 (55%)**

Sit this on paper with a calculator and the formula sheet, the day before the exam. It is slightly harder than the real exam: the theory is at exam level, but there are more multi-step calculations (auction IPO pricing, ex-rights price, a bond with semiannual coupons, geometric versus arithmetic averages, prediction intervals, portfolio volatility at several correlations, CAPM for a project). None of the questions repeats Mock 1 or Mock 2. Questions 1–6 cover chapter 14, 7–12 chapter 15, 13–18 chapter 11, 19–24 chapter 12, and question 25 crosses chapters. Marks per question are in brackets; the self-grading table is at the end.

<div class="tip">

Time plan: theory questions in the first 25 minutes, then the six analytical questions at about 7 minutes each, then the calculation MCQs. If you pass this mock, the real exam will feel manageable.

</div>

## Chapter 14 – Raising Equity Capital

<div class="question">

**Question 1.** [2 marks] Which statement about an **auction IPO** is correct?

A) The underwriter buys the whole issue at a discount and resells it at a fixed offer price.
B) Investors bid for the number of shares they want and the price they will pay; the offer price is the highest price at which the total number of shares offered can be sold.
C) The underwriter tries to sell the shares at the best price it can but does not guarantee the sale.
D) The shares are sold only to existing shareholders in proportion to their holdings.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

In an auction IPO the *market* sets the offer price. Investors submit bids (quantity and price); the underwriter ranks them from the highest price down, accumulates demand, and the offer price is the highest price at which cumulative demand is at least the number of shares offered. All winning bidders pay that same price. The method reduces the underwriter's role and fees but gives the issuer no certainty about proceeds.

Why the others are wrong: A is a **firm commitment** IPO. C is a **best-efforts** IPO. D is a **rights offer**, which is a type of *seasoned* equity offering, not an IPO.

</details>
</div>

<div class="question">

**Question 2.** [2 marks] True or false? *IPO underpricing benefits the company's pre-IPO shareholders.*

<details class="solution"><summary>Show solution</summary>

**Answer: FALSE.**

Underpricing means the first-day market price is above the offer price. The winners are the investors who bought at the offer price: they earn the first-day jump. The underwriters also benefit: a low offer price cuts their risk of being left with unsold shares in a firm-commitment deal (and pleases their investor clients). The **losers are the pre-IPO shareholders**: the company sold new shares for less than the market was willing to pay, so it raised less cash (or gave up a larger slice of the firm) than necessary. The amount lost is the "money left on the table" $=$ (closing price $-$ offer price) $\times$ shares sold.

</details>
</div>

<div class="question">

**Question 3.** [2 marks] Which of the following best describes a **SPAC** (special purpose acquisition company)?

A) A venture capital fund that invests only in companies about to go public.
B) A "blank-cheque" company that raises capital in its own IPO first and then seeks a private company to acquire, thereby taking that company public.
C) A government programme that guarantees the proceeds of small-company IPOs.
D) A type of secured bond issued to finance an acquisition.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

A SPAC is a shell company with no operations. It lists on the stock exchange to raise cash, then has a limited time to find a private company and merge with it. The private company ends up listed without running its own traditional IPO. The slides describe SPACs as an IPO alternative that boomed in 2020–2021, offering a faster, more certain path to public markets with a negotiated valuation, though later underperformance "cooled enthusiasm".

Why the others are wrong: A describes a late-stage VC fund, not a listed shell. C does not exist in the chapter. D confuses SPACs with acquisition debt (an LBO uses debt secured on the target's assets, which is a chapter 15 topic).

</details>
</div>

<div class="question">

**Question 4.** [6 marks] A company plans to sell 6.5 million shares in an auction IPO. It receives the following bids:

| Price (€) | Shares bid for (millions) |
|---|---|
| 16.00 | 2.0 |
| 15.80 | 1.5 |
| 15.60 | 3.0 |
| 15.40 | 2.5 |
| 15.20 | 4.0 |

a) Build the cumulative demand schedule and determine the offer price. [3]
b) What are the gross proceeds of the IPO? [1]
c) If the underwriter's spread is 5%, what does the company receive? [1]
d) State one advantage of this auction method over a firm-commitment IPO for the company. [1]

<details class="solution"><summary>Show solution</summary>

**Plan.** Rank bids from the highest price down and add up the shares demanded *at or above* each price. The offer price is the highest price at which cumulative demand reaches the 6.5 million shares on offer. Proceeds $=$ price $\times$ shares; net $=$ gross $\times (1 - \text{spread})$.

**Execute.**

a)

| Price (€) | Shares at this price (m) | Cumulative demand at or above this price (m) |
|---|---|---|
| 16.00 | 2.0 | 2.0 |
| 15.80 | 1.5 | 3.5 |
| 15.60 | 3.0 | **6.5** |
| 15.40 | 2.5 | 9.0 |
| 15.20 | 4.0 | 13.0 |

At €15.80 only 3.5 million shares are demanded, not enough. At €15.60 cumulative demand is exactly 6.5 million, which equals the number of shares offered. **Offer price = €15.60.** All bidders at €15.60 or above receive shares and pay €15.60.

b) Gross proceeds $= 6{,}500{,}000 \times €15.60 = €101{,}400{,}000$.

c) Net $= €101{,}400{,}000 \times (1 - 0.05) = €101{,}400{,}000 \times 0.95 = €96{,}330{,}000$.

d) Any one of: the price is set by actual investor demand rather than by the underwriter, which reduces the risk of **underpricing** (money left on the table); the underwriter's role is smaller, so **fees are typically lower**; bidders cannot free-ride on an artificially low fixed price.

**Evaluate.** Had the company wanted to sell 9 million shares, it would have had to drop the price to €15.40 and raise $9 \times 15.40 = €138.6$ million; selling more shares means accepting a lower price for all of them. The trade-off versus a firm commitment is certainty: in an auction the company does not know its proceeds until the bids are in.

</details>
</div>

<div class="question">

**Question 5.** [6 marks] Nordwind NV has 10 million shares outstanding trading at €24.00. It announces a rights issue: every shareholder receives one right per share held, and **four rights plus €19.00** buy one new share. Assume all rights are exercised and the market treats the issue as fairly priced.

a) How many new shares are issued and how much money is raised? [2]
b) What is the theoretical ex-rights share price (the price after the issue)? [2]
c) What is the value of one right, and show that a shareholder who owned 4 shares before the issue is neither richer nor poorer after exercising. [2]

<details class="solution"><summary>Show solution</summary>

**Plan.** New shares $=$ old shares $\div 4$. Money raised $=$ new shares $\times$ subscription price. The ex-rights price is the total value of the company after the issue (old market value $+$ new cash) divided by the total shares after the issue. Value of a right $=$ (ex-rights price $-$ subscription price) $\div$ rights needed per new share.

**Execute.**

a) New shares $= 10{,}000{,}000 / 4 = 2{,}500{,}000$.
Money raised $= 2{,}500{,}000 \times €19.00 = €47{,}500{,}000$.

b) Value of the company before $= 10{,}000{,}000 \times €24.00 = €240{,}000{,}000$.
Value after $= €240{,}000{,}000 + €47{,}500{,}000 = €287{,}500{,}000$.
Shares after $= 12{,}500{,}000$.
Ex-rights price $= \dfrac{€287{,}500{,}000}{12{,}500{,}000} = €23.00$.

c) A new share is worth €23.00 after the issue but costs €19.00, so the 4 rights needed to buy it are together worth $€23.00 - €19.00 = €4.00$; **one right is worth €1.00**.

Shareholder with 4 shares: before, wealth $= 4 \times €24.00 = €96.00$. She exercises: pays €19.00 and ends with 5 shares worth $5 \times €23.00 = €115.00$. Net wealth $= €115.00 - €19.00 = €96.00$. Unchanged. ✓
(If she instead sold her 4 rights for €4.00, she would hold 4 shares worth €92.00 plus €4.00 cash $=$ €96.00. Also unchanged.)

**Evaluate.** The share price falls from €24.00 to €23.00 not because value is destroyed but because new shares were sold below the market price; the "discount" is returned to existing shareholders through the value of their rights. This is why a rights offer protects existing shareholders from underpricing, whereas in a cash offer the discount would go to outside investors.

</details>
</div>

<div class="question">

**Question 6.** [3 marks] A founder owns all 8,000,000 shares of her company. A venture capitalist offers to invest €3,000,000 on condition that he ends up owning exactly 25% of the company. What is the post-money valuation implied by this deal?

A) €3,000,000
B) €9,000,000
C) €11,000,000
D) €12,000,000

<details class="solution"><summary>Show solution</summary>

**Answer: D.**

**Plan.** If €3 million buys 25% of the company, the whole company (post-money) is worth €3 million $\div$ 0.25. Confirm via shares and price.

**Execute.**

Direct route: post-money $= \dfrac{€3{,}000{,}000}{0.25} = €12{,}000{,}000$.

Via shares: the founder's 8,000,000 shares must be 75% of the total, so total $= 8{,}000{,}000 / 0.75 = 10{,}666{,}667$ shares; the VC receives $2{,}666{,}667$ new shares. Price $= €3{,}000{,}000 / 2{,}666{,}667 = €1.125$ per share. Post-money $= 10{,}666{,}667 \times €1.125 = €12{,}000{,}000$. ✓

**Evaluate.** Pre-money $= €12\text{M} - €3\text{M} = €9{,}000{,}000$ (option B), which is what the founder's 8 million shares are worth at €1.125. Option C adds the 8 million *shares* to the €3 million as if shares were euros. Option A is just the cash invested.

</details>
</div>

## Chapter 15 – Debt Financing

<div class="question">

**Question 7.** [2 marks] A company is designing a new bond. Which of the following features would **raise**, rather than lower, the yield it must offer investors?

A) Adding restrictive covenants that limit further borrowing.
B) Making the bond callable at the company's option.
C) Making the bond convertible into the company's shares.
D) Securing the bond with a mortgage on company property.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

A **call provision** lets the issuer repay the bond early, which it will do when interest rates fall and the bond's market price exceeds the call price. That is good for the issuer and bad for the bondholder, who loses the valuable bond just when it is worth most. Investors therefore pay *less* for a callable bond than for an otherwise identical non-callable one, which means a *higher* yield.

Why the others lower the yield: covenants (A) reduce bondholders' risk, so issuers accept them voluntarily to borrow more cheaply. A conversion option (C) is valuable to bondholders, who pay for it by accepting a lower coupon. Collateral (D) gives bondholders a priority claim, which lowers their risk and the yield.

</details>
</div>

<div class="question">

**Question 8.** [2 marks] True or false? *For a callable bond trading at a premium, the yield to call is lower than the yield to maturity, so the yield to call is the "yield to worst".*

<details class="solution"><summary>Show solution</summary>

**Answer: TRUE.**

When a bond trades above par, the issuer is likely to call it (rates have fallen below the coupon). Being repaid the call price early instead of collecting high coupons for years gives the investor a lower return, so the yield to call (YTC) is below the yield to maturity (YTM), and the prudent "yield to worst" is the YTC. When the bond trades at a *discount*, calling is unlikely and the YTC is actually *higher* than the YTM, so the yield to worst is the YTM. The chapter's worked problems show both cases.

</details>
</div>

<div class="question">

**Question 9.** [2 marks] Compared with a public bond issue, a **bank loan** is typically:

A) Easier to renegotiate if the borrower gets into financial difficulty, and more likely to be secured by collateral.
B) Sold to thousands of investors with standardised terms.
C) The cheaper way to raise a very large amount of capital for an investment-grade borrower.
D) Free of covenants.

<details class="solution"><summary>Show solution</summary>

**Answer: A.**

The slides contrast the two. **Bank loans**: negotiated privately with a relationship lender, flexible terms and covenants, easier to renegotiate in distress, typically secured by collateral, often floating-rate, lower transaction costs for smaller amounts. **Corporate bonds**: issued publicly to many investors, standardised terms that are hard to modify, generally unsecured, lower interest rates for investment-grade issuers, efficient for large amounts.

Why the others are wrong: B and C describe public bonds. D is false: bank loans usually carry covenants too, often tighter ones; the difference is that they are easier to renegotiate.

</details>
</div>

<div class="question">

**Question 10.** [6 marks] A company issues a bond with a face value of €1,000, a coupon rate of 5% **paid semiannually**, and four years to maturity. The yield to maturity is 7% (quoted, as usual, as an APR with semiannual compounding).

a) What is the coupon payment per period, the number of periods, and the yield per period? [2]
b) Compute the bond's price using the formula sheet. Show every step. [3]
c) Is the bond issued at a premium or a discount? Explain in one sentence. [1]

<details class="solution"><summary>Show solution</summary>

**Plan.** Convert everything to *semiannual periods*: $CPN = \dfrac{\text{coupon rate} \times FV}{2}$, $N = 4 \times 2$, $y = 7\%/2$. Then bond value $= CPN \times \dfrac{1}{y}\left[1 - \dfrac{1}{(1+y)^N}\right] + \dfrac{FV}{(1+y)^N}$.

**Execute.**

a) $CPN = \dfrac{0.05 \times €1{,}000}{2} = €25$ per half-year. $N = 4 \times 2 = 8$ periods. $y = 7\% / 2 = 3.5\%$ per period.

b) Step 1: $(1 + y)^N = 1.035^8 = 1.3168$, so $\dfrac{1}{1.035^8} = 0.7594$.

Step 2: annuity factor $= \dfrac{1}{0.035}\left[1 - 0.7594\right] = 28.5714 \times 0.2406 = 6.8740$.

Step 3: PV of coupons $= €25 \times 6.8740 = €171.85$.

Step 4: PV of face value $= €1{,}000 \times 0.7594 = €759.41$.

Step 5: price $= €171.85 + €759.41 = €931.26$.

c) A **discount**: the coupon rate (5%) is below the yield investors require (7%), so investors will only pay less than face value, and the €68.74 discount compensates them for the below-market coupons.

**Evaluate.** The most common error is to mix annual and semiannual units: using $y = 7\%$ with $N = 4$ and $CPN = €50$ gives €932.26, close but wrong; using $y = 7\%$ with 8 periods gives a far-too-low price. Keep coupon, periods and yield all in the same (semiannual) units.

</details>
</div>

<div class="question">

**Question 11.** [3 marks] A convertible bond has a face value of €1,000 and a conversion ratio of 32. The company's shares trade at €34. The bond is callable at €1,020 and the company has just announced that it will call the bonds. Which statement is correct?

A) The conversion price is €31.25; bondholders should convert, because the conversion value of €1,088 exceeds the €1,020 call price.
B) The conversion price is €34.00; bondholders should accept the €1,020 call price.
C) The conversion price is €31.25; bondholders should accept the call, because €1,020 exceeds the €1,000 face value.
D) The conversion value is €1,000; bondholders are indifferent.

<details class="solution"><summary>Show solution</summary>

**Answer: A.**

**Plan.** Conversion price $=$ face value $\div$ conversion ratio. Conversion value $=$ conversion ratio $\times$ current share price. When called, a holder compares the conversion value with the call price and takes the larger.

**Execute.**

Conversion price $= €1{,}000 / 32 = €31.25$.

Conversion value $= 32 \times €34 = €1{,}088$.

Call price $= €1{,}020 < €1{,}088$, so **convert**.

**Evaluate.** By calling when the shares trade above the conversion price, the company *forces conversion*: the rational bondholder takes €1,088 of shares rather than €1,020 in cash, and the company replaces debt with equity instead of paying cash. Option B confuses the market price with the conversion price. Option C compares the call price with the face value, which is irrelevant once conversion is worth more. Option D invents a conversion value.

</details>
</div>

<div class="question">

**Question 12.** [2 marks] A pool of car leases is securitised and the resulting asset-backed securities are split into tranches A, B, C and D. Which tranche carries the **highest interest rate**, and why?

A) Tranche A, because it is repaid first and is the largest.
B) Tranche D, because it is backed by the lowest-quality assets and absorbs losses first, so it is the riskiest.
C) All tranches pay the same rate because they are backed by the same pool.
D) Tranche A, because senior investors always demand the most.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

**Tranches** are the different classes of securities that make up a single bond issue. In the slides' example: Class A, quality assets, lowest interest rate; Class B, a bit higher; Class C, medium quality, higher; Class D, low quality, an "extremely higher" rate than A, B and C. The lower class ranks last for repayment and takes the first losses when lessees default, so it must offer the highest yield. The same seniority logic as for subordinated debentures applies.

Why the others are wrong: A and D have it backwards: the senior tranche is the safest and pays the least. C ignores that the point of tranching is to create securities with *different* risk and return from one pool.

</details>
</div>

## Chapter 11 – Risk and Return in Capital Markets

<div class="question">

**Question 13.** [2 marks] If annual returns are approximately normally distributed, about what fraction of years should produce a return **within one standard deviation** of the average?

A) About 50%
B) About two-thirds
C) About 95%
D) About 99%

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

For a normal distribution roughly **two-thirds** (68%) of outcomes fall within one standard deviation of the mean and **95%** within two standard deviations. The 95% figure is what the prediction interval $\bar R \pm 2\,\mathrm{SD}(R)$ uses. The slides' S&P 500 example with average 3.1% and SD 24.1% (the book's Examples 11.3 and 11.4) says "many annual returns will fall roughly within 3.1% ± 24.1%" (one SD, about two-thirds of years) and gives −45.1% to +51.3% as the 95% range (two SDs).

Why the others are wrong: C is the two-standard-deviation band. D is roughly three standard deviations. A has no basis.

</details>
</div>

<div class="question">

**Question 14.** [6 marks] A fund earned the following annual returns over five years: 20%, −10%, 15%, −5%, 10%.

a) Compute the arithmetic average return. [1]
b) Compute the geometric average return (use the formula on the formula sheet). Show the running product. [3]
c) €1,000 was invested at the start of year 1. What was it worth after year 5? [1]
d) Which average should you use to forecast next year's return, and which to describe how the investment actually performed? [1]

<details class="solution"><summary>Show solution</summary>

**Plan.** Arithmetic average $= \frac{1}{T}\sum R_t$. Geometric average $= [(1+R_1)(1+R_2)\cdots(1+R_T)]^{1/T} - 1$. End value $=$ start value $\times$ the product of the $(1 + R_t)$ terms.

**Execute.**

a) $\bar R = \dfrac{20\% - 10\% + 15\% - 5\% + 10\%}{5} = \dfrac{30\%}{5} = 6.00\%$.

b) Running product of $(1 + R_t)$:
$1.20$
$1.20 \times 0.90 = 1.0800$
$1.0800 \times 1.15 = 1.2420$
$1.2420 \times 0.95 = 1.1799$
$1.1799 \times 1.10 = 1.2979$

Geometric average $= 1.2979^{1/5} - 1$. Fifth root: $1.2979^{0.2} = 1.0535$ (on a calculator: $1.2979\ y^x\ 0.2$, or $e^{\ln(1.2979)/5}$). Geometric average $= 0.0535 = 5.35\%$.

c) End value $= €1{,}000 \times 1.2979 = €1{,}297.89$.

d) Use the **arithmetic** average (6.00%) to forecast a single future year: it is the unbiased estimate of the expected return. Use the **geometric** average (5.35%) to describe realised performance: it is the constant annual rate that actually turns €1,000 into €1,297.89 over five years.

**Evaluate.** The geometric average is always below the arithmetic average when returns vary, and the gap widens with volatility. Compounding the arithmetic average would wrongly claim €1,000 grew to $€1{,}000 \times 1.06^5 = €1{,}338.23$, €40 more than the truth. Check: $1.0535^5 = 1.2975 \approx 1.2979$ (rounding). ✓

</details>
</div>

<div class="question">

**Question 15.** [3 marks] You buy a share today for €36.00. You expect it to pay a dividend of €1.20 in one year. What price must it reach in one year (just after the dividend) for your realized return to be exactly 12%?

A) €38.88
B) €39.12
C) €40.32
D) €41.52

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

**Plan.** Set the return formula equal to the target and solve for $P_1$: $\dfrac{Div_1 + P_1 - P_0}{P_0} = 0.12$, so $P_1 = P_0(1 + 0.12) - Div_1$.

**Execute.**

$P_1 = €36.00 \times 1.12 - €1.20 = €40.32 - €1.20 = €39.12$.

Check: $\dfrac{1.20 + 39.12 - 36.00}{36.00} = \dfrac{4.32}{36.00} = 0.12$. ✓

**Evaluate.** You need €4.32 of total gain; the dividend supplies €1.20 so the price must rise by €3.12. Option C forgets that the dividend contributes to the return. Option A subtracts the dividend twice. Option D adds the dividend instead of subtracting it.

</details>
</div>

<div class="question">

**Question 16.** [2 marks] True or false? *For an investor who holds a large, well-diversified portfolio, the standard deviation of an individual stock's return is the right measure of the risk that stock adds to the portfolio.*

<details class="solution"><summary>Show solution</summary>

**Answer: FALSE.**

Standard deviation (volatility) measures a stock's **total** risk: systematic plus firm-specific. In a large portfolio the firm-specific part is diversified away, so it does not add to the portfolio's risk. What the stock adds is only its **systematic** risk, measured by its **beta** (how much it moves with the market). This is why the historical data show a clear relation between volatility and return for large *portfolios* but not for *individual stocks*, and why the CAPM prices stocks on beta rather than on standard deviation.

</details>
</div>

<div class="question">

**Question 17.** [2 marks] Bank A has made 100 loans of €1 million each to unrelated borrowers; each loan has a 5% chance of total default, independently of the others. Bank B has made a single €100 million loan to one borrower with a 5% chance of total default. Which statement is correct?

A) Bank B has the higher expected payoff.
B) The two banks have the same expected payoff, but Bank A's payoff is much less risky because the independent default risks are diversified.
C) Bank A faces more systematic risk because it has more borrowers.
D) Bank B is safer because it only needs to monitor one borrower.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

Expected payoff is the same for both: $0.95 \times €100$ million $= €95$ million. The *distribution* differs enormously. Bank B gets either €100 million or nothing. Bank A's 100 independent loans will have roughly 5 defaults in a typical year; the chance that most of them fail together is negligible, so its payoff is tightly clustered around €95 million. The chapter's version of this problem shows Bank A's standard deviation is one tenth of Bank B's. Diversification eliminates independent risk; a risk-averse investor prefers to own Bank A.

Why the others are wrong: A – the expected payoffs are identical. C – the loans are *independent*, so there is no common (systematic) risk; more borrowers means *less* risk here. D – monitoring convenience does not change the fact that B's entire payoff rides on one event.

</details>
</div>

<div class="question">

**Question 18.** [6 marks] A stock's returns over the last five years were 12%, −8%, 22%, 5% and −1%.

a) Compute the average return and the sample standard deviation. [3]
b) Give the 95% prediction interval for next year's return. [2]
c) An investor says she "cannot accept a loss of more than 25% next year". Using the 95% interval, is a 25% loss within the range she should be prepared for? [1]

<details class="solution"><summary>Show solution</summary>

**Plan.** $\bar R = \frac{1}{T}\sum R_t$; $\mathrm{Var}(R) = \frac{1}{T-1}\sum(R_t - \bar R)^2$ with $T - 1 = 4$; $\mathrm{SD} = \sqrt{\mathrm{Var}}$; interval $\bar R \pm 2\,\mathrm{SD}$.

**Execute.**

a) $\bar R = \dfrac{12\% - 8\% + 22\% + 5\% - 1\%}{5} = \dfrac{30\%}{5} = 6\%$.

| Year | $R_t$ | $R_t - \bar R$ | $(R_t - \bar R)^2$ |
|---|---|---|---|
| 1 | 0.12 | 0.06 | 0.0036 |
| 2 | −0.08 | −0.14 | 0.0196 |
| 3 | 0.22 | 0.16 | 0.0256 |
| 4 | 0.05 | −0.01 | 0.0001 |
| 5 | −0.01 | −0.07 | 0.0049 |
| Sum | | | 0.0538 |

$\mathrm{Var}(R) = \dfrac{0.0538}{5 - 1} = 0.01345$.
$\mathrm{SD}(R) = \sqrt{0.01345} = 0.1160 = 11.60\%$.

b) $6\% - 2 \times 11.60\% = 6\% - 23.19\% = -17.19\%$; $6\% + 23.19\% = 29.19\%$.
95% prediction interval: **−17.19% to +29.19%**.

c) A loss of 25% lies **outside** (below) the 95% interval, whose lower end is −17.19%. So, based on this history, a 25% loss is not something she needs to budget for at the 95% confidence level. Note the caveat: with only five observations the estimates of the average and the SD are themselves rough, and 95% is not 100%: one year in twenty is expected to fall outside the interval.

**Evaluate.** Dividing the sum of squares by 5 instead of 4 would give an SD of 10.37% and a lower bound of −14.75%: the same conclusion here, but the wrong method and the wrong number. Always use $T - 1$ for historical data.

</details>
</div>

## Chapter 12 – Systematic Risk and the Equity Risk Premium

<div class="question">

**Question 19.** [2 marks] Which statement about the **market portfolio** used in the CAPM is correct?

A) It holds an equal euro amount of every security.
B) It is the value-weighted portfolio of all securities, in which each security's weight is its market capitalisation divided by the total market capitalisation, and it has a beta of exactly 1.
C) It has a beta of zero because it is perfectly diversified.
D) It contains only the largest companies in the economy.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

The market portfolio holds every risky security in proportion to its market value (price × shares outstanding), so a company worth 2% of the whole market has a 2% weight. It is the benchmark against which beta is measured, so its own beta is 1 by definition. In practice a broad index such as the S&P 500 is used as a proxy.

Why the others are wrong: A is an *equal*-weighted portfolio, which would require constant rebalancing. C – a perfectly diversified portfolio still has all the *systematic* risk, and the market's systematic risk is the unit of measurement, beta = 1. D – the market portfolio includes small companies too, just with small weights.

</details>
</div>

<div class="question">

**Question 20.** [6 marks] Stock P has a volatility of 25% and stock Q a volatility of 40%. You hold 40% of your money in P and 60% in Q.

a) Compute the portfolio volatility if the correlation between P and Q is **−0.20**. Show the three variance terms. [3]
b) Recompute it for a correlation of **0**. [1]
c) Recompute it for a correlation of **+1**, and compare the three answers with the weighted average of the two volatilities. [2]

<details class="solution"><summary>Show solution</summary>

**Plan.** $\mathrm{Var}(R_P) = w_P^2\sigma_P^2 + w_Q^2\sigma_Q^2 + 2w_Pw_Q\,\mathrm{Corr}\,\sigma_P\sigma_Q$. Only the third term changes with the correlation, so compute the first two once.

**Execute.**

Term 1: $0.40^2 \times 0.25^2 = 0.16 \times 0.0625 = 0.0100$.
Term 2: $0.60^2 \times 0.40^2 = 0.36 \times 0.16 = 0.0576$.
Base for the third term: $2 \times 0.40 \times 0.60 \times 0.25 \times 0.40 = 0.0480$, to be multiplied by the correlation.

a) Correlation −0.20: Term 3 $= 0.0480 \times (-0.20) = -0.0096$.
$\mathrm{Var} = 0.0100 + 0.0576 - 0.0096 = 0.0580$; $\mathrm{SD} = \sqrt{0.0580} = 0.2408 = 24.08\%$.

b) Correlation 0: Term 3 $= 0$.
$\mathrm{Var} = 0.0100 + 0.0576 = 0.0676$; $\mathrm{SD} = \sqrt{0.0676} = 0.2600 = 26.00\%$.

c) Correlation +1: Term 3 $= 0.0480$.
$\mathrm{Var} = 0.0100 + 0.0576 + 0.0480 = 0.1156$; $\mathrm{SD} = \sqrt{0.1156} = 0.3400 = 34.00\%$.

Weighted average of volatilities $= 0.40 \times 25\% + 0.60 \times 40\% = 10\% + 24\% = 34.00\%$.

Comparison: at correlation +1 the portfolio volatility *equals* the weighted average (no diversification at all). At correlation 0 it is 8 points lower (26.00%), and at −0.20 lower still (24.08%). With 60% in a 40%-volatility stock, a negative correlation brings the portfolio's risk down to almost the level of the safer stock alone.

**Evaluate.** The expected return of the portfolio is the same in all three cases (it depends only on weights and expected returns), so lower correlation is pure gain: the same return for less risk. That is why the slides stress "lower correlation between assets provides greater diversification benefits".

</details>
</div>

<div class="question">

**Question 21.** [3 marks] A food retailer is considering a project in a completely different line of business: renewable-energy generation. Comparable listed renewable-energy companies have an average equity beta of 1.6. The risk-free rate is 3.5% and the expected return on the market is 9.5%. What cost of equity should the retailer use to evaluate this project?

A) 9.60%
B) 11.10%
C) 13.10%
D) 18.70%

<details class="solution"><summary>Show solution</summary>

**Answer: C.**

**Plan.** The discount rate must reflect the systematic risk of the **project**, not of the company doing it, so use the comparable firms' beta. CAPM: $r_E = r_f + \beta(E[R_{Mkt}] - r_f)$, with the market risk premium computed as $9.5\% - 3.5\%$.

**Execute.**

Market risk premium $= 9.5\% - 3.5\% = 6.0\%$.

$r_E = 3.5\% + 1.6 \times 6.0\% = 3.5\% + 9.6\% = 13.10\%$.

**Evaluate.** Using the retailer's own (presumably low) beta would understate the risk of an energy project and lead to accepting projects that do not compensate shareholders for the systematic risk they bear. Option A is the risk premium alone. Option D multiplies beta by the market *return* (9.5%) instead of the market *risk premium*. Option B ($3.5\% + 1.6 \times 4.75\%$) uses half the market return as the premium, a made-up shortcut.

</details>
</div>

<div class="question">

**Question 22.** [2 marks] True or false? *According to the CAPM, a stock with a negative beta should have an expected return below the risk-free rate.*

<details class="solution"><summary>Show solution</summary>

**Answer: TRUE.**

$E[R_i] = r_f + \beta_i(E[R_{Mkt}] - r_f)$; with $\beta_i < 0$ and a positive market risk premium, the second term is negative and $E[R_i] < r_f$. A negative-beta stock tends to rise when the market falls, so it acts as "recession insurance" for a diversified portfolio. Investors value that insurance and are willing to pay for it by accepting an expected return below the risk-free rate. Such stocks are rare in practice (the book's example is Bankruptcy Auction Services, a firm whose business picks up in recessions; gold stocks, often cited, show small *positive* betas in the newer edition's beta table), but the logic is a direct consequence of pricing only systematic risk.

</details>
</div>

<div class="question">

**Question 23.** [3 marks] Bay Corp has a beta of 1.2 and, according to the CAPM, an expected return of 11.2%. The risk-free rate is 4%. What expected return does the CAPM give for City Inc, whose beta is 1.8?

A) 10.80%
B) 11.20%
C) 14.80%
D) 16.80%

<details class="solution"><summary>Show solution</summary>

**Answer: C.**

**Plan.** First back out the market risk premium from Bay Corp's data, then apply the CAPM to City Inc.

**Execute.**

Step 1: $11.2\% = 4\% + 1.2 \times \text{MRP}$, so $\text{MRP} = \dfrac{11.2\% - 4\%}{1.2} = \dfrac{7.2\%}{1.2} = 6.0\%$.

Step 2: $E[R_{\text{City}}] = 4\% + 1.8 \times 6.0\% = 4\% + 10.8\% = 14.80\%$.

**Evaluate.** City Inc has 50% more systematic risk than Bay Corp, so its risk premium is 50% larger (10.8% versus 7.2%). Option A is City's risk premium without the risk-free rate. Option B just copies Bay's return. Option D ($4\% + 1.8 \times 7.2\%$) multiplies City's beta by Bay's *risk premium* instead of the *market* risk premium.

</details>
</div>

<div class="question">

**Question 24.** [2 marks] A stock plots **above** the security market line (SML): its expected return, based on your analysis, is higher than the CAPM says a stock with its beta should earn. According to the CAPM, the stock is:

A) Overpriced; you should sell or avoid it.
B) Underpriced; it offers more return than its systematic risk requires, so you should buy it.
C) Correctly priced, because any stock can plot anywhere relative to the SML.
D) Too volatile to hold in a diversified portfolio.

<details class="solution"><summary>Show solution</summary>

**Answer: B.**

The SML plots the CAPM required return against beta. A stock above the line offers *more* expected return than investors require for its beta, which means its current price is *too low*: buying it is attractive, and as investors buy, its price rises and its expected return falls back onto the line. A stock *below* the line is overpriced (the chapter's example: a beta-1.2 stock expected to return 11% when the CAPM requires 12.2% should not be bought).

Why the others are wrong: A describes a stock *below* the line. C contradicts the CAPM's prediction that, in equilibrium, all securities plot on the SML. D confuses total volatility with the systematic risk the SML prices.

</details>
</div>

## Cross-chapter question

<div class="question">

**Question 25.** [8 marks] Helder Energy, a listed company, needs to raise €50 million for a new plant. Two options are on the table:

- **Option 1 – seasoned equity offering**: sell new shares at €25.00 each with an underwriting spread of 5%.
- **Option 2 – bond issue**: sell 7% straight bonds at par, paying issuance fees of 2% of face value.

The corporate tax rate is 25%. Helder's equity beta is 1.1, the risk-free rate is 3% and the market risk premium is 6%.

a) How many shares must Helder sell under option 1 to net €50 million? [2]
b) What face value of bonds must it issue under option 2 to net €50 million, and what annual interest will it pay? [2]
c) What is the annual interest tax shield under option 2? [2]
d) Using the CAPM, what is Helder's cost of equity? Compare it with the after-tax cost of the debt, and state one important risk of option 2 that this comparison ignores. [2]

<details class="solution"><summary>Show solution</summary>

**Plan.** Net proceeds $=$ gross $\times (1 - \text{fee})$, so gross needed $=$ net $\div (1 - \text{fee})$. Interest $=$ coupon rate $\times$ face. Tax shield $=$ interest $\times$ tax rate. CAPM: $r_E = r_f + \beta(E[R_{Mkt}] - r_f)$. After-tax cost of debt $= r_D(1 - T_C)$.

**Execute.**

a) Each share nets $€25.00 \times (1 - 0.05) = €23.75$.
Shares needed $= \dfrac{€50{,}000{,}000}{€23.75} = 2{,}105{,}263.2$, so $2{,}105{,}264$ shares (rounded up). Gross proceeds $= 2{,}105{,}264 \times €25 = €52.63$ million, of which €2.63 million goes to the underwriter.

b) Face value needed $= \dfrac{€50{,}000{,}000}{1 - 0.02} = \dfrac{€50{,}000{,}000}{0.98} = €51{,}020{,}408$ (about €51.02 million). Fees $= 0.02 \times €51.02\text{M} = €1.02$ million.
Annual interest $= 0.07 \times €51{,}020{,}408 = €3{,}571{,}429$ (about €3.57 million).

c) Interest tax shield $= €3{,}571{,}429 \times 0.25 = €892{,}857$ per year (about €0.89 million). The after-tax interest cost is therefore $€3.57\text{M} - €0.89\text{M} = €2.68$ million per year.

d) Cost of equity $= 3\% + 1.1 \times 6\% = 3\% + 6.6\% = 9.6\%$.
After-tax cost of debt $= 7\% \times (1 - 0.25) = 5.25\%$.
Debt looks much cheaper (5.25% versus 9.6%), and it avoids diluting existing shareholders. What the comparison ignores: the **costs of financial distress**. The bonds add a fixed obligation of €3.57 million a year plus €51 million at maturity; if the plant underperforms, Helder faces direct costs (legal fees, fire-sale asset disposals) and indirect costs (lost customers and suppliers, covenant restrictions). Higher leverage also makes the equity riskier, so Helder's **equity beta and cost of equity would rise** after the bond issue: the 9.6% is the cost of equity at the *current* leverage, not after adding €51 million of debt.

**Evaluate.** Option 1 raises €50 million with no fixed payments but gives away about 2.1 million shares (dilution and the adverse-selection price drop that typically accompanies an SEO announcement). Option 2 keeps ownership intact and enjoys a tax shield worth about €0.89 million a year, at the price of fixed commitments and higher distress risk. The right choice depends on how much debt Helder already carries and how stable the plant's cash flows are: this is the trade-off theory of capital structure from the chapter 15 slides.

**Marking.** (a) 1 mark for €23.75 net per share, 1 for the share count. (b) 1 for the face value, 1 for the interest. (c) 1 for the tax shield, 1 for recognising it reduces the effective cost. (d) 1 for 9.6% versus 5.25%, 1 for naming financial distress and/or the rise in equity beta.

</details>
</div>

## Marks and self-grading

| Question | Chapter | Type | Marks | Your score |
|---|---|---|---|---|
| 1 | 14 | Theory MCQ | 2 | |
| 2 | 14 | True/false | 2 | |
| 3 | 14 | Theory MCQ | 2 | |
| 4 | 14 | Analytical a–d | 6 | |
| 5 | 14 | Analytical a–c | 6 | |
| 6 | 14 | Calculation MCQ | 3 | |
| 7 | 15 | Theory MCQ | 2 | |
| 8 | 15 | True/false | 2 | |
| 9 | 15 | Theory MCQ | 2 | |
| 10 | 15 | Analytical a–c | 6 | |
| 11 | 15 | Calculation MCQ | 3 | |
| 12 | 15 | Theory MCQ | 2 | |
| 13 | 11 | Theory MCQ | 2 | |
| 14 | 11 | Analytical a–d | 6 | |
| 15 | 11 | Calculation MCQ | 3 | |
| 16 | 11 | True/false | 2 | |
| 17 | 11 | Theory MCQ | 2 | |
| 18 | 11 | Analytical a–c | 6 | |
| 19 | 12 | Theory MCQ | 2 | |
| 20 | 12 | Analytical a–c | 6 | |
| 21 | 12 | Calculation MCQ | 3 | |
| 22 | 12 | True/false | 2 | |
| 23 | 12 | Calculation MCQ | 3 | |
| 24 | 12 | Theory MCQ | 2 | |
| 25 | Cross | Analytical a–d | 8 | |
| **Total** | | | **85** | |

**Pass mark: 47 / 85 (55%).** Theory questions carry 26 marks, calculations 59 marks: this mock deliberately leans towards calculation, because that is where multi-step errors cost most.

| Your total | What it means |
|---|---|
| Below 47 | Do not panic: this mock is harder than the exam. Tonight, re-read the solutions of the analytical questions you missed and redo them cold tomorrow morning. |
| 47–55 | You are ready for the real exam. Rework the wrong questions once. |
| 56–68 | Strong. Spend the remaining time on speed: re-time yourself on the analytical questions. |
| 69 and above | Excellent. Rest, and reread the "not on the formula sheet" list the morning of the exam. |

<div class="tip">

Chapter subtotals: chapter 14 = 21 marks, chapter 15 = 17, chapter 11 = 21, chapter 12 = 18, cross-chapter = 8. The real exam will not be harder than this. If you passed all three mocks, you have covered every calculation type and every definition the past mock exams tested.

</div>
