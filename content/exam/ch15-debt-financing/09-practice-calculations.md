# Practice: calculations

Modelled on module-guide Problems 1, 2, 3, 5, 11, 13, 14, 15, 16 and the mock-exam bond questions, with the numbers changed. Easy first. Write CPN, $y$, $N$, FV before every bond-price question.

<div class="question">

**Question 1 (loan fees, Problem 1).** You arrange a \$250,000 bank loan. The bank charges a closing fee of 1.5% of the loan amount. How much do you actually receive?

<details class="solution"><summary>Show solution</summary>

**Plan.** Net proceeds = gross × (1 − fee).

**Execute.** Fee $= 250{,}000 \times 0.015 = \$3{,}750$. Net $= 250{,}000 - 3{,}750 = \$246{,}250$ (equivalently $250{,}000 \times 0.985$).

**Evaluate.** You owe \$250,000 but only received \$246,250; fees raise the true cost of borrowing.

</details>
</div>

<div class="question">

**Question 2 (bond issuance fees, Problem 3).** Your firm issues \$80 million of 10-year bonds at par with a 5% coupon. Underwriting and legal fees are 2.75% of face value. What are the net proceeds?

<details class="solution"><summary>Show solution</summary>

**Plan.** Fees are on face value; the coupon rate is irrelevant to today's proceeds.

**Execute.** Fees $= 80{,}000{,}000 \times 0.0275 = \$2{,}200{,}000$. Net $= 80{,}000{,}000 - 2{,}200{,}000 = \$77{,}800{,}000$.

**Evaluate.** The firm receives \$77.8 million but must service and repay \$80 million.

</details>
</div>

<div class="question">

**Question 3 (coupon payment).** (a) A \$1,000 bond has a 4.5% coupon rate paid semiannually. What is each coupon? (b) A €5,000 bond pays a 7.2% coupon annually. What is each coupon?

<details class="solution"><summary>Show solution</summary>

**Plan.** $\mathrm{CPN} = \text{rate} \times FV / \text{payments per year}$.

**Execute.** (a) $0.045 \times 1{,}000 / 2 = \$22.50$ every six months. (b) $0.072 \times 5{,}000 / 1 = €360$ per year.

**Evaluate.** The coupon rate is always quoted per year; divide by the number of payments to get the cash per period.

</details>
</div>

<div class="question">

**Question 4 (comparing loans with fees, Problem 2).** You need \$600,000 for one year. Bank A offers 6.0% interest with a 2.5% arrangement fee. Bank B offers 6.4% interest with a 0.5% fee. (a) What do you net from each? (b) What is the true interest rate of each? Which do you choose?

<details class="solution"><summary>Show solution</summary>

**Plan.** Net = gross × (1 − fee). Interest is charged on the gross \$600,000. True rate = interest ÷ net proceeds.

**Execute.**

Bank A: net $= 600{,}000 \times 0.975 = \$585{,}000$; interest $= 0.06 \times 600{,}000 = 36{,}000$; true rate $= 36{,}000 / 585{,}000 = 0.0615 = 6.15\%$.

Bank B: net $= 600{,}000 \times 0.995 = \$597{,}000$; interest $= 0.064 \times 600{,}000 = 38{,}400$; true rate $= 38{,}400 / 597{,}000 = 0.0643 = 6.43\%$.

**Evaluate.** Bank A is cheaper (6.15% vs 6.43%) despite the bigger fee, though B hands over \$12,000 more cash up front. If you need the full \$597,000 in hand, A would require borrowing a slightly larger gross amount.

</details>
</div>

<div class="question">

**Question 5 (bond price, annual coupons).** A €1,000 bond pays a 5% annual coupon and matures in 4 years. The yield to maturity is 7%. What is its price? Is it at a premium or a discount?

<details class="solution"><summary>Show solution</summary>

**Plan.** CPN $= 50$, $y = 0.07$, $N = 4$, FV $= 1{,}000$. Bond value $= \mathrm{CPN} \times \frac{1}{y}[1 - \frac{1}{(1+y)^N}] + \frac{FV}{(1+y)^N}$.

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

**Plan.** Convert to per-period: CPN $= 0.08 \times 1{,}000 / 2 = 40$; $y = 0.06 / 2 = 0.03$; $N = 3 \times 2 = 6$.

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

**Plan.** $P = FV/(1+r)^n$; rearranged, $r = (FV/P)^{1/n} - 1$.

**Execute.** (a) $1.055^3 = 1.1742$; $P = 1{,}000 / 1.1742 = \$851.61$.

(b) $FV/P = 1{,}000 / 700 = 1.4286$; $1.4286^{1/8} = 1.0456$; $r = 4.56\%$.

**Evaluate.** No coupons, so the whole return is the climb from price to face value; the yield is just the compound growth rate that gets you there.

</details>
</div>

<div class="question">

**Question 8 (TIPS, Problem 5).** On 15 January 2016 you bought a 10-year TIPS with \$1,000 face value and a 3% coupon paid semiannually. The CPI was 250 at issue and 290 at maturity. (a) What principal is repaid? (b) What is the final coupon? (c) What total payment do you receive at maturity? (d) If instead the CPI had fallen from 300 to 270, what principal would be repaid?

<details class="solution"><summary>Show solution</summary>

**Plan.** Adjusted principal $= 1{,}000 \times \text{CPI}_{\text{end}} / \text{CPI}_{\text{start}}$. Coupon $= (3\%/2) \times$ adjusted principal. Deflation floor at \$1,000.

**Execute.**

(a) $290 / 250 = 1.16$ (16% inflation). Principal $= 1{,}000 \times 1.16 = \$1{,}160$.

(b) Coupon $= 0.015 \times 1{,}160 = \$17.40$.

(c) Total $= 1{,}160 + 17.40 = \$1{,}177.40$.

(d) $270 / 300 = 0.90$; adjusted principal $= \$900$. Coupons during the life would be based on \$900 (e.g. $0.01 \times 900 = \$9$ for a 2% coupon), but at maturity the final principal payment is $\max(900, 1{,}000) = \$1{,}000$.

**Evaluate.** The coupon *rate* is fixed; the coupon *cash* and the principal rise with inflation, which is the protection TIPS provide. Deflation reduces coupons but not the final principal.

</details>
</div>

<div class="question">

**Question 9 (conversion price, Problem 13 and mock exam).** (a) A \$1,000 convertible bond has a conversion ratio of 40. What is the conversion price? (b) A bond with \$10,000 face and a conversion ratio of 530 trades while the stock is at \$16.50. What is the conversion price, and is conversion attractive today?

<details class="solution"><summary>Show solution</summary>

**Plan.** Conversion price = face value ÷ conversion ratio. Compare with the share price.

**Execute.** (a) $1{,}000 / 40 = \$25.00$ per share.

(b) $10{,}000 / 530 = \$18.87$ per share. The stock is at \$16.50 < \$18.87, so converting would give $530 \times 16.50 = \$8{,}745$ of shares for a \$10,000 bond: not attractive. Keep the bond.

**Evaluate.** The \$16.50 in part (b) is a distractor for the conversion-price question (mock-exam answer: \$18.87), but it is exactly what you need for the "should I convert?" follow-up.

</details>
</div>

<div class="question">

**Question 10 (conversion with transaction costs, Problem 14).** You hold a \$1,000 convertible bond with a conversion ratio of 32. Converting costs you 2% of face value in transaction costs. At what share price are you indifferent between converting and keeping the bond?

<details class="solution"><summary>Show solution</summary>

**Plan.** Converting costs the \$1,000 bond plus 2% fees. The benefit is 32 shares × price. Set benefit = cost.

**Execute.** Cost $= 1{,}000 \times 1.02 = \$1{,}020$. Required price $= 1{,}020 / 32 = \$31.875 \approx \$31.88$.

**Evaluate.** Above \$31.88 you prefer to convert. Without the fee the break-even would be the plain conversion price $1{,}000 / 32 = \$31.25$; the fee pushes it up by 2%.

</details>
</div>

<div class="question">

**Question 11 (choosing a conversion ratio, Problem 15).** Your firm is designing a \$1,000 convertible bond. The share price is \$28. What is the smallest whole-number conversion ratio at which conversion would make sense for a bondholder at today's price?

<details class="solution"><summary>Show solution</summary>

**Plan.** Conversion makes sense when conversion value ≥ face value: ratio × 28 ≥ 1,000.

**Execute.** Ratio $\ge 1{,}000 / 28 = 35.71$ shares. The smallest whole number is **36** (36 × 28 = \$1,008 > \$1,000; 35 × 28 = \$980 < \$1,000).

**Evaluate.** In practice firms set the conversion price *above* today's share price (a ratio below 35.7) so that conversion only pays off if the stock rises; this question just finds the break-even.

</details>
</div>

<div class="question">

**Question 12 (forced conversion, Problem 16).** Your firm's convertible bonds have a conversion ratio of 60 shares per \$1,000 bond and are callable at 102% of face value. The share price is \$18.50. (a) What is the conversion value per bond? (b) What is the call price? (c) If you call the bonds, what will bondholders do, and why might you call?

<details class="solution"><summary>Show solution</summary>

**Plan.** Conversion value = ratio × share price. Compare with the call price.

**Execute.** (a) $60 \times 18.50 = \$1{,}110$. (b) $1.02 \times 1{,}000 = \$1{,}020$. (c) \$1,110 > \$1,020, so bondholders **convert** rather than accept the call price.

**Evaluate.** By calling, you force conversion: the debt disappears and is replaced by 60 new shares per bond, with no cash leaving the firm. That is the point of a call on an in-the-money convertible.

</details>
</div>

<div class="question">

**Question 13 (yield to call vs yield to maturity, Problem 11).** A bond with 8 years to maturity has a 7% annual coupon and trades at 103 (per 100 face). It is callable in one year at par. (a) Estimate the YTM. (b) Compute the YTC. (c) Which is the yield to worst, and why?

<details class="solution"><summary>Show solution</summary>

**Plan.** YTM: find $y$ such that $7 \times \frac{1}{y}[1 - \frac{1}{(1+y)^8}] + \frac{100}{(1+y)^8} = 103$. On paper, bracket it by trial and error (a financial calculator's RATE function does this directly). YTC with one year to the call is a single-period return.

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

**Plan.** Price X with the bond formula at 4%. For Y, compare with the call price.

**Execute.**

(a) CPN $= 60$, $y = 0.04$, $N = 5$. $1.04^5 = 1.2167$, PV factor $0.8219$. Annuity factor $= (1 - 0.8219)/0.04 = 4.4518$. PV coupons $= 60 \times 4.4518 = 267.1093$; PV face $= 821.9271$. Price X $= \$1{,}089.04$.

(b) Bond Y promises the same cash flows, but the issuer can take it back at \$1,020 at any moment, and with yields at 4% it will. Nobody pays more than roughly **\$1,020** (plus at most one coupon's worth if the call is not immediate) for it. The call provision costs the holder about $1{,}089 - 1{,}020 = \$69$ of value.

**Evaluate.** This is the numerical version of Critical Thinking 8: the callable bond's price is capped near the call price, so it sells for less and yields more than the non-callable bond.

</details>
</div>
