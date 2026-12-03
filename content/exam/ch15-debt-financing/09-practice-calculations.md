# Practice: calculations

Modelled on module-guide Problems 1, 2, 3, 5, 11, 13, 14, 15, 16 and the mock-exam bond questions, with the numbers changed. Easy first. Write CPN, $y$, $N$, FV before every bond-price question.

## Which formula? Read the question's clue words

Every calculation in this chapter is one of eleven types. Find the clue, name the formula, write the first line, and the rest is arithmetic.

| Clue words in the question | Formula to reach for | First line to write on paper |
|---|---|---|
| "closing fee", "fees of x% of face value", "net amount the issue provides", "how much do you receive" | Net proceeds = gross × (1 − fee) | Net $=$ gross $\times (1 - \text{fee})$; coupon rate ignored |
| two loans with different fees **and** interest rates, "true interest rate", "which loan is cheaper" | True rate = interest on gross ÷ net proceeds | Net $=$ gross $\times (1 - \text{fee})$; interest $=$ rate $\times$ gross |
| "coupon rate x%", "paid semiannually / annually", "what is each coupon" | CPN = rate × face ÷ payments per year | CPN $= \text{rate} \times FV / m$ |
| "yield to maturity", "price of the bond", coupon rate and years given, "premium or discount" | Bond value = CPN × annuity factor + FV/(1+y)^N | CPN $=$ …, $y =$ …, $N =$ …, FV $=$ … (halve, halve, double if semiannual) |
| "zero-coupon", "pays no coupons", "pure discount bond" | P = FV/(1+r)^n, or r = (FV/P)^(1/n) − 1 | $P = FV/(1+r)^n$ |
| "TIPS", "CPI was … and is now …", "inflation-adjusted principal" | Adjusted principal = FV × CPI now ÷ CPI then; coupon = rate/2 × adjusted principal; floor at FV | Factor $= \text{CPI}_{\text{now}}/\text{CPI}_{\text{then}}$ |
| "conversion ratio", "conversion price", "face value of \$…" | Conversion price = face ÷ ratio | Conversion price $= FV / \text{ratio}$ |
| "share price", "should the holder convert", "transaction costs of converting", "call the bonds" | Conversion value = ratio × share price; compare with face (or face + costs, or the call price) | Conversion value $= \text{ratio} \times P_{\text{share}}$ |
| "callable in one year at …", "yield to call", "yield to worst", price per 100 | One-period YTC = (CPN + call price)/price − 1; YTM by trial and error with the bond formula | YTC $= (\mathrm{CPN} + \text{call})/\text{price} - 1$ |
| "callable in two years", "semiannual", "yield to call" | YTC = the $y$ that prices the coupons up to the call date plus the call price (bond formula with $N$ = periods to call, FV = call price) | CPN $=$ …, $N_{\text{call}} =$ …, FV $=$ call price |
| "covenant", "quick ratio", "dividends only out of earnings after the issue", "net tangible assets to debt" | Max dividend = quick assets − minimum ratio × current liabilities (capped by post-issue earnings); merger allowed if combined net tangible assets ÷ combined debt ≥ minimum | Quick assets $=$ CA $-$ inventory; debt $=$ assets $\div$ ratio |

*Study tip: before you start the set, cover the middle and right-hand columns and reproduce them from the clue words alone.*

<div class="question">

**Question 1 (loan fees, Problem 1).** You arrange a \$250,000 bank loan. The bank charges a closing fee of 1.5% of the loan amount. How much do you actually receive?

<details class="solution"><summary>Show solution</summary>

**Plan.** The question gives a loan amount and a fee percentage and asks how much you receive, so this is the net-proceeds formula: net = gross × (1 − fee).

**Execute.** Fee $= 250{,}000 \times 0.015 = \$3{,}750$. Net $= 250{,}000 - 3{,}750 = \$246{,}250$ (equivalently $250{,}000 \times 0.985$).

**Evaluate.** You owe \$250,000 but only received \$246,250; fees raise the true cost of borrowing.

</details>
</div>

<div class="question">

**Question 2 (bond issuance fees, Problem 3).** Your firm issues \$80 million of 10-year bonds at par with a 5% coupon. Underwriting and legal fees are 2.75% of face value. What are the net proceeds?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Fees of x% of face value" and "net proceeds" point to net = gross × (1 − fee). Fees are on face value; the coupon rate is irrelevant to today's proceeds.

**Execute.** Fees $= 80{,}000{,}000 \times 0.0275 = \$2{,}200{,}000$. Net $= 80{,}000{,}000 - 2{,}200{,}000 = \$77{,}800{,}000$.

**Evaluate.** The firm receives \$77.8 million but must service and repay \$80 million.

</details>
</div>

<div class="question">

**Question 3 (coupon payment).** (a) A \$1,000 bond has a 4.5% coupon rate paid semiannually. What is each coupon? (b) A €5,000 bond pays a 7.2% coupon annually. What is each coupon?

<details class="solution"><summary>Show solution</summary>

**Plan.** A coupon rate, a face value and a payment frequency, asking for "each coupon": this is the coupon-payment formula $\mathrm{CPN} = \text{rate} \times FV / \text{payments per year}$.

**Execute.** (a) $0.045 \times 1{,}000 / 2 = \$22.50$ every six months. (b) $0.072 \times 5{,}000 / 1 = €360$ per year.

**Evaluate.** The coupon rate is always quoted per year; divide by the number of payments to get the cash per period.

</details>
</div>

<div class="question">

**Question 4 (comparing loans with fees, Problem 2).** You need \$600,000 for one year. Bank A offers 6.0% interest with a 2.5% arrangement fee. Bank B offers 6.4% interest with a 0.5% fee. (a) What do you net from each? (b) What is the true interest rate of each? Which do you choose?

<details class="solution"><summary>Show solution</summary>

**Plan.** Two loans with different fees and different interest rates, asking for the "true interest rate": net = gross × (1 − fee), then true rate = interest on the gross ÷ net proceeds. Interest is charged on the gross \$600,000.

**Execute.**

Bank A: net $= 600{,}000 \times 0.975 = \$585{,}000$; interest $= 0.06 \times 600{,}000 = 36{,}000$; true rate $= 36{,}000 / 585{,}000 = 0.0615 = 6.15\%$.

Bank B: net $= 600{,}000 \times 0.995 = \$597{,}000$; interest $= 0.064 \times 600{,}000 = 38{,}400$; true rate $= 38{,}400 / 597{,}000 = 0.0643 = 6.43\%$.

**Evaluate.** Bank A is cheaper (6.15% vs 6.43%) despite the bigger fee, though B hands over \$12,000 more cash up front. If you need the full \$597,000 in hand, A would require borrowing a slightly larger gross amount.

</details>
</div>

<div class="question">

**Question 5 (bond price, annual coupons).** A €1,000 bond pays a 5% annual coupon and matures in 4 years. The yield to maturity is 7%. What is its price? Is it at a premium or a discount?

<details class="solution"><summary>Show solution</summary>

**Plan.** Coupon rate, years and a yield to maturity, asking for the price: this is the bond value formula. CPN $= 50$, $y = 0.07$, $N = 4$, FV $= 1{,}000$. Bond value $= \mathrm{CPN} \times \frac{1}{y}[1 - \frac{1}{(1+y)^N}] + \frac{FV}{(1+y)^N}$. Coupon 5% < yield 7%, so expect a price below par.

**Execute.**

$1.07^4 = 1.3108$, so $\frac{1}{1.07^4} = 0.7629$.

Annuity factor $= \frac{1}{0.07}(1 - 0.7629) = 14.2857 \times 0.2371 = 3.3872$.

PV coupons $= 50 \times 3.3872 = 169.3606$.

PV face $= 1{,}000 \times 0.7629 = 762.8952$.

Price $= 169.3606 + 762.8952 = €932.26$.

**Evaluate.** Coupon 5% < yield 7%, so the bond trades at a **discount** to its €1,000 face value, as expected.

</details>
</div>

<div class="question">

**Question 6 (bond price, semiannual coupons).** A \$1,000 bond pays an 8% coupon semiannually and matures in 3 years. The YTM is 6%. Price?

<details class="solution"><summary>Show solution</summary>

**Plan.** Bond value formula again, but "semiannually" means halve, halve, double first: CPN $= 0.08 \times 1{,}000 / 2 = 40$; $y = 0.06 / 2 = 0.03$; $N = 3 \times 2 = 6$. Coupon 8% > yield 6%, so expect a premium.

**Execute.**

$1.03^6 = 1.1941$, so $\frac{1}{1.03^6} = 0.8375$.

Annuity factor $= \frac{1}{0.03}(1 - 0.8375) = 33.3333 \times 0.1625 = 5.4172$.

PV coupons $= 40 \times 5.4172 = 216.6877$.

PV face $= 1{,}000 \times 0.8375 = 837.4843$.

Price $= 216.6877 + 837.4843 = \$1{,}054.17$.

**Evaluate.** Coupon 8% > yield 6% → **premium** bond. If you had halved the coupon but forgotten to halve the yield (using $y = 0.06$ with $N = 6$) you would have got a wrong answer of about \$902, a discount price for a premium bond; always halve all three inputs together.

</details>
</div>

<div class="question">

**Question 7 (zero-coupon bonds).** (a) A 3-year zero-coupon bond with \$1,000 face has a YTM of 5.5%. Price? (b) An 8-year zero with \$1,000 face sells for \$700. YTM?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Zero-coupon" means no annuity term: $P = FV/(1+r)^n$ to price, and rearranged $r = (FV/P)^{1/n} - 1$ to find the yield.

**Execute.** (a) $1.055^3 = 1.1742$; $P = 1{,}000 / 1.1742 = \$851.61$.

(b) $FV/P = 1{,}000 / 700 = 1.4286$; $1.4286^{1/8} = 1.0456$; $r = 4.56\%$.

**Evaluate.** No coupons, so the whole return is the climb from price to face value; the yield is just the compound growth rate that gets you there.

</details>
</div>

<div class="question">

**Question 8 (TIPS, Problem 5).** On 15 January 2016 you bought a 10-year TIPS with \$1,000 face value and a 3% coupon paid semiannually. The CPI was 250 at issue and 290 at maturity. (a) What principal is repaid? (b) What is the final coupon? (c) What total payment do you receive at maturity? (d) If instead the CPI had fallen from 300 to 270, what principal would be repaid?

<details class="solution"><summary>Show solution</summary>

**Plan.** "TIPS" and two CPI readings: adjusted principal $= 1{,}000 \times \text{CPI}_{\text{end}} / \text{CPI}_{\text{start}}$, coupon $= (3\%/2) \times$ adjusted principal, and a deflation floor of \$1,000 on the final principal.

**Execute.**

(a) $290 / 250 = 1.16$ (16% inflation). Principal $= 1{,}000 \times 1.16 = \$1{,}160$.

(b) Coupon $= 0.015 \times 1{,}160 = \$17.40$.

(c) Total $= 1{,}160 + 17.40 = \$1{,}177.40$.

(d) $270 / 300 = 0.90$; adjusted principal $= \$900$. Coupons during the life would be based on \$900 ($0.015 \times 900 = \$13.50$ each), but at maturity the final principal payment is $\max(900, 1{,}000) = \$1{,}000$.

**Evaluate.** The coupon *rate* is fixed; the coupon *cash* and the principal rise with inflation, which is the protection TIPS provide. Deflation reduces coupons but not the final principal.

</details>
</div>

<div class="question">

**Question 9 (conversion price, Problem 13 and mock exam).** (a) A \$1,000 convertible bond has a conversion ratio of 40. What is the conversion price? (b) A bond with \$10,000 face and a conversion ratio of 530 trades while the stock is at \$16.50. What is the conversion price, and is conversion attractive today?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Conversion ratio" and "conversion price": conversion price = face value ÷ conversion ratio. For "is conversion attractive", compare the share price with the conversion price (or conversion value = ratio × share price with the face value).

**Execute.** (a) $1{,}000 / 40 = \$25.00$ per share.

(b) $10{,}000 / 530 = \$18.87$ per share. The stock is at \$16.50 < \$18.87, so converting would give $530 \times 16.50 = \$8{,}745$ of shares for a \$10,000 bond: not attractive. Keep the bond.

**Evaluate.** The \$16.50 in part (b) is a distractor for the conversion-price question (mock-exam answer: \$18.87), but it is exactly what you need for the "should I convert?" follow-up.

</details>
</div>

<div class="question">

**Question 10 (conversion with transaction costs, Problem 14).** You hold a \$1,000 convertible bond with a conversion ratio of 32. Converting costs you 2% of face value in transaction costs. At what share price are you indifferent between converting and keeping the bond?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Transaction costs of converting" and "indifferent": set conversion value = cost of converting. Converting costs the \$1,000 bond plus 2% fees; the benefit is 32 shares × price.

**Execute.** Cost $= 1{,}000 \times 1.02 = \$1{,}020$. Required price $= 1{,}020 / 32 = \$31.875 \approx \$31.88$.

**Evaluate.** Above \$31.88 you prefer to convert. Without the fee the break-even would be the plain conversion price $1{,}000 / 32 = \$31.25$; the fee pushes it up by 2%.

</details>
</div>

<div class="question">

**Question 11 (choosing a conversion ratio, Problem 15).** Your firm is designing a \$1,000 convertible bond. The share price is \$28. What is the smallest whole-number conversion ratio at which conversion would make sense for a bondholder at today's price?

<details class="solution"><summary>Show solution</summary>

**Plan.** A share price and a face value, asking for the ratio: conversion makes sense when conversion value ≥ face value, so ratio × 28 ≥ 1,000.

**Execute.** Ratio $\ge 1{,}000 / 28 = 35.71$ shares. The smallest whole number is **36** (36 × 28 = \$1,008 > \$1,000; 35 × 28 = \$980 < \$1,000).

**Evaluate.** In practice firms set the conversion price *above* today's share price (a ratio below 35.7) so that conversion only pays off if the stock rises; this question just finds the break-even.

</details>
</div>

<div class="question">

**Question 12 (forced conversion, Problem 16).** Your firm's convertible bonds have a conversion ratio of 60 shares per \$1,000 bond and are callable at 102% of face value. The share price is \$18.50. (a) What is the conversion value per bond? (b) What is the call price? (c) If you call the bonds, what will bondholders do, and why might you call?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Callable" plus "conversion ratio" plus a share price: conversion value = ratio × share price, then compare it with the call price. Whichever is larger is what bondholders take.

**Execute.** (a) $60 \times 18.50 = \$1{,}110$. (b) $1.02 \times 1{,}000 = \$1{,}020$. (c) \$1,110 > \$1,020, so bondholders **convert** rather than accept the call price.

**Evaluate.** By calling, you force conversion: the debt disappears and is replaced by 60 new shares per bond, with no cash leaving the firm. That is the point of a call on an in-the-money convertible.

</details>
</div>

<div class="question">

**Question 13 (yield to call vs yield to maturity, Problem 11).** A bond with 8 years to maturity has a 7% annual coupon and trades at 103 (per 100 face). It is callable in one year at par. (a) Estimate the YTM. (b) Compute the YTC. (c) Which is the yield to worst, and why?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Callable in one year" and "yield to call": YTC with one year to the call is a single-period return, $(\mathrm{CPN} + \text{call price})/\text{price} - 1$. The YTM is the $y$ that solves $7 \times \frac{1}{y}[1 - \frac{1}{(1+y)^8}] + \frac{100}{(1+y)^8} = 103$; on paper, bracket it by trial and error (a financial calculator's RATE function does this directly).

**Execute.**

(a) The bond is at a premium, so YTM < 7%. Try $y = 6.5\%$: $1.065^8 = 1.6550$, PV factor $0.6042$; annuity factor $= (1 - 0.6042)/0.065 = 6.0888$; price $= 7 \times 6.0888 + 100 \times 0.6042 = 42.6216 + 60.4232 = 103.04$. That is essentially 103, so **YTM ≈ 6.5%** (the exact figure is 6.51%).

(b) YTC $= \dfrac{7 + 100}{103} - 1 = 1.0388 - 1 = \mathbf{3.88\%}$.

(c) The bond trades at a **premium**, so the call is likely and the yield to worst is the **YTC, 3.88%**.

**Evaluate.** Paying 103 for something that may be redeemed at 100 in a year wipes out most of the 7 coupon; the YTM figure assumes eight years of 7% coupons you will probably never see.

</details>
</div>

<div class="question">

**Question 14 (callable vs non-callable price).** Two 5-year bonds are identical: \$1,000 face, 6% annual coupon. Bond X is non-callable. Bond Y is callable today at 102 (\$1,020). Market yields have fallen to 4%. (a) Compute the price of Bond X. (b) What is the most a rational investor would pay for Bond Y, and why?

<details class="solution"><summary>Show solution</summary>

**Plan.** Coupon rate, years and a yield: price X with the bond value formula at 4%. "Callable today at 102" means Y's price is capped by the call price, so compare X's price with \$1,020.

**Execute.**

(a) CPN $= 60$, $y = 0.04$, $N = 5$. $1.04^5 = 1.2167$, PV factor $0.8219$. Annuity factor $= (1 - 0.8219)/0.04 = 4.4518$. PV coupons $= 60 \times 4.4518 = 267.1093$; PV face $= 821.9271$. Price X $= \$1{,}089.04$.

(b) Bond Y promises the same cash flows, but the issuer can take it back at \$1,020 at any moment, and with yields at 4% it will. Nobody pays more than roughly **\$1,020** (plus at most one coupon's worth if the call is not immediate) for it. The call provision costs the holder about $1{,}089 - 1{,}020 = \$69$ of value.

**Evaluate.** This is the numerical version of Critical Thinking 8: the callable bond's price is capped near the call price, so it sells for less and yields more than the non-callable bond.

</details>
</div>

<div class="question">

**Question 15 (yield to call with a two-year call date, book Problem 7 type).** A 5-year bond pays a 7% coupon **semiannually** and trades at 104 (per 100 face). It can be called at par in **two years** or on any coupon date after that. (a) What is its yield to maturity? (b) Its yield to call? (c) Its yield to worst?

<details class="solution"><summary>Show solution</summary>

**Plan.** "Semiannual" means halve, halve, double: CPN $= 3.5$ per half-year. For the YTM, $N = 10$ and FV $= 100$. For the YTC, stop at the call date: $N = 4$ and FV $=$ call price $= 100$. Solve each for the half-year rate $y$ (trial and error on paper, RATE on a calculator) and double it.

**Execute.**

(a) YTM: $3.5 \times \frac{1}{y}[1 - \frac{1}{(1+y)^{10}}] + \frac{100}{(1+y)^{10}} = 104$ → $y = 3.03\%$ per half-year (check: at 3.03% the price is 103.9), so **YTM $= 6.06\%$**.

(b) YTC: $3.5 \times \frac{1}{y}[1 - \frac{1}{(1+y)^{4}}] + \frac{100}{(1+y)^{4}} = 104$ → $y = 2.44\%$ per half-year (check: at 2.44% the price is 104.0), so **YTC $= 4.88\%$**.

(c) The bond trades at a **premium** (7% coupon above the 6.06% market yield), so the call is likely and the **yield to worst is the YTC, 4.88%**.

**Evaluate.** The one-period shortcut $(3.5 + 100)/104 - 1$ would be wrong here because the first call is four coupon dates away; the YTC is a YTM that stops at the call date. Premium → YTC below YTM, as the rule says.

</details>
</div>

<div class="question">

**Question 16 (dividend covenant, book Problem 4 type).** Your bonds carry two covenants: dividends may be paid only out of earnings made after the issue, and the firm must keep a quick ratio $(\text{current assets} - \text{inventory}) / \text{current liabilities}$ of at least 1.2. This year's net income is \$55 million. Cash is \$24 million, receivables \$16 million, inventory \$12 million and current liabilities \$20 million. (a) What is the largest dividend you can pay? (b) What if net income had been only \$10 million?

<details class="solution"><summary>Show solution</summary>

**Plan.** A dividend is paid in cash, which is a quick asset, so each dollar paid lowers the numerator of the quick ratio. Find how much cash can leave before the ratio hits 1.2, then compare with the earnings limit.

**Execute.** Quick assets $= 24 + 16 = \$40$ million (inventory is excluded). Minimum quick assets $= 1.2 \times 20 = \$24$ million. Room $= 40 - 24 = \$16$ million.

(a) Earnings allow up to \$55 million; the quick-ratio covenant allows \$16 million. **Maximum dividend \$16 million**, with the quick ratio ending exactly at $24 / 20 = 1.2$.

(b) With net income of \$10 million the earnings covenant binds first: **maximum dividend \$10 million**.

**Evaluate.** Always compute both limits and take the smaller. If the quick ratio is already below the minimum before any payout (the book's own problem is built that way), the answer is zero.

</details>
</div>

<div class="question">

**Question 17 (merger covenant, book Problem 5 type).** Your firm has \$300 million of net tangible assets and a net-tangible-assets-to-debt ratio of 3:1. You want to acquire a firm one third your size (net tangible assets \$100 million) whose ratio is 1.25:1. Your bond covenant requires the combined firm to keep a ratio of at least 2:1. (a) Can you do the deal? (b) What if the covenant minimum were 2.5:1?

<details class="solution"><summary>Show solution</summary>

**Plan.** Turn each ratio into a debt figure (debt = assets ÷ ratio), add the assets and the debts, and recompute the ratio for the combined firm.

**Execute.** Your debt $= 300 / 3 = \$100$ million. Target's debt $= 100 / 1.25 = \$80$ million. Combined ratio $= (300 + 100) / (100 + 80) = 400 / 180 = 2.22$.

(a) $2.22 \ge 2$: the covenant is satisfied, you **can** acquire the firm.

(b) $2.22 < 2.5$: the deal would **violate** the covenant; you would need to repay some debt or finance part of the deal with equity first.

**Evaluate.** The target's low ratio drags the combined ratio down; a covenant like this is exactly how bondholders stop the firm from loading up on an acquisition's debt.

</details>
</div>

<div class="question">

**Question 18 (call a convertible or not, book Problem 11 and module-guide Problem 16 type).** A company's convertible notes (\$1,000 face, 0% coupon) have a conversion ratio of 107.565 shares and are now callable at par. The share price is \$6.74. (a) What would bondholders receive per bond by converting? (b) By accepting the call? (c) If the firm calls, what do bondholders do? (d) Above what share price would the answer flip?

<details class="solution"><summary>Show solution</summary>

**Plan.** Conversion value = ratio × share price; compare with the call price (par, \$1,000). The flip point is the conversion price = face ÷ ratio.

**Execute.** (a) $107.565 \times 6.74 = \$725$. (b) \$1,000 (par). (c) \$725 < \$1,000, so bondholders **accept the call** and take \$1,000 in cash. (d) Conversion price $= 1{,}000 / 107.565 = \$9.30$; above that, converting beats the call.

**Evaluate.** These are the book's RealNetworks numbers: on 1 July 2008 the firm called its 2003 convertible subordinated notes and, with the stock at \$6.74, paid out \$100 million in cash because nobody converted. A call only forces conversion when the stock is above the conversion price (compare Question 12).

</details>
</div>
