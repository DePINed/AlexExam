# Covenants and repayment provisions

Once a bond is sold, the issuer's managers work for the shareholders, not the bondholders. The small print in the indenture exists to manage that conflict. This lesson covers the four pieces the module guide highlights: covenants, call provisions, sinking funds and convertible provisions (plus puttable bonds, LYONs and warrants).

## Bond covenants

**Covenants** are contractual restrictions in the indenture designed to protect bondholders by limiting risky actions management might take. The slides split them in two (other books call them *restrictive* and *affirmative* covenants; same thing):

| **Negative covenants** (what the firm may **not** do) | **Positive covenants** (what the firm **must** do) |
|---|---|
| Limit additional debt (caps on leverage ratios) | Provide regular audited financial statements |
| Restrict asset sales without bondholder approval | Maintain adequate insurance on assets |
| Restrict dividends to equity holders | Pay taxes and other obligations on time |
| Restrict mergers and acquisitions | Maintain minimum ratios (interest coverage, working capital) |

If a covenant is breached, the bond goes into **technical default** and the bondholders can demand immediate repayment or force the company to renegotiate the terms of the bond.

The book's own table of typical covenants (Table 15.4; book content, may not be on the slides) is organised by what is restricted, and its wording is what calculation questions use: **new debt** must be subordinate to existing debt, or no new debt unless specific leverage or interest-coverage ratios are kept; **dividends and share repurchases** may be paid only out of earnings generated *after* the bond issue, or only if earnings exceed a threshold; **mergers** are allowed only if the combined firm keeps a minimum ratio of net tangible assets to debt; **asset disposition** is capped (maximum assets sold, minimum maintained, limits on making loans); and the firm must **maintain accounting measures** such as minimum retained earnings, working capital or net assets and maximum leverage ratios. Every one of them limits the borrower's ability to make the bond riskier: without a new-debt restriction, for instance, the firm could issue debt of equal or higher seniority and dilute the existing bondholders' claim.

Why covenants are needed at all (the book's reasoning; may not be on the slides): once bonds are issued, managers working for shareholders have an incentive to act at bondholders' expense. The book's extreme case: a firm issues a bond, immediately liquidates its assets, pays everything out, including the bond proceeds, as a dividend, and declares bankruptcy, leaving bondholders with nothing. Hence the classic covenants restrict dividends, limit further borrowing and require a minimum level of working capital. The Hertz junk bonds also required the firm to offer to repurchase the bonds at **101% of face value** on a change of control.

Add covenants one at a time in the diagram and watch two things move in opposite directions: the yield the firm pays and the freedom its managers keep.

<div data-diagram="covenant-tradeoff"></div>

*Each covenant lowers the lender's risk, so the lender charges less; each covenant also removes an option from management. The issuer chooses the point on this trade-off.*

<div class="key">

**Why would an issuer accept covenants? (Critical Thinking 6).** Covenants reduce the risk that the firm takes actions that hurt bondholders. Lower risk means bondholders accept a **lower yield**, so the firm borrows more cheaply. Issuers therefore include restrictive covenants **voluntarily**: they trade some flexibility for a lower interest rate.

</div>

<div class="key">

**Covenant arithmetic (book Problems 4 and 5 type).** Two covenants from Table 15.4 turn into short calculations.

*Dividend cap under a liquidity covenant.* A firm may pay dividends only out of earnings made after the bond issue and must keep a **quick ratio** $(\text{current assets} - \text{inventory}) / \text{current liabilities}$ of at least 1.5. Net income this year is \$40 million; cash \$30 million, receivables \$20 million, inventory \$15 million, current liabilities \$25 million. Quick assets $= 30 + 20 = 50$; the covenant requires at least $1.5 \times 25 = 37.5$ of quick assets, so at most $50 - 37.5 = \$12.5$ million of cash can leave as a dividend. The earnings test allows up to \$40 million, so the binding limit is **\$12.5 million**. (Watch for the trap in the book's own version: if the quick ratio is *already* below the minimum, the maximum dividend is zero.)

*Merger covenant.* Your firm has \$200 million of tangible assets and a net-tangible-assets-to-debt ratio of 2.5:1, so debt is $200 / 2.5 = \$80$ million. The target is half your size (tangible assets \$100 million) with a ratio of 1.2:1, so its debt is $100 / 1.2 = \$83.3$ million. Combined: $(200 + 100) / (80 + 83.3) = 300 / 163.3 = 1.84$. If the covenant demands at least 1.5:1 the acquisition is allowed; if it demands 2:1 it is not, and the firm would have to retire debt or issue equity first.

</div>

<div class="memo">

**Covenants are handcuffs the borrower wears to borrow cheaper.** Restrictive covenants protect bondholders and lower the yield the firm pays. Negative covenants say "may not" (more debt, big dividends, asset sales, mergers); positive covenants say "must" (report, insure, pay taxes, keep ratios). Break one and the firm is in technical default.

</div>

## Call provisions

A **callable bond** gives the **issuer** the right (not the obligation) to retire the bonds, on or after a stated **call date**, at a stated **call price**. The call price is specified when the bond is issued, is expressed as a percentage of face value, and is generally set *at or above* face value. The dollar difference between the call price and par is the **call premium** (book term): a call price of 105% means a call premium of \$5 per \$100 of par. Call schedules usually start high and step down to par: Hertz's senior notes became fully callable after four years at 104.438% of face, then 102.219% the following year, then par; in the first three years up to 35% of the issue could be called at 108.875%, but only with the proceeds of an equity issue (book example; may not be on the slides). The years before the call date are the **call protection** period (slide term).

### When does the issuer call?

The book's one-line rule: the firm calls **when the market price of the bond exceeds the call price**, because calling is then cheaper than buying the bonds back in the open market. That happens when market interest rates have **fallen** below the coupon rate, so the bond trades at a premium; the issuer calls at the (lower) call price and refinances at the new, lower rate, pocketing the difference between market price and call price (Critical Thinking 7: the call feature is valuable to the company because it gives it the option to refinance when rates drop). Bondholders are forced to give up the bond for less than it would be worth outstanding, and have to reinvest at lower rates. The book's cautionary tale: in 2004 New York City called \$430 million of 6–8% municipal bonds that had been trading 10–20% above face value; investors who had not expected the call lost 15% or more on AAA-rated bonds. In bond-market jargon the first loss is **call risk** and the second is **reinvestment risk** (standard term; may not be on the slides); both sit alongside the two risks every bond carries, **interest rate risk** (prices fall when market rates rise) and **default risk** (the issuer may not pay).

### Price of a callable vs a non-callable bond (Critical Thinking 8)

Because the issuer can take the bond away just when it becomes most valuable, the call option is **bad for bondholders**. They pay less for it:

- Callable bond price **≤** otherwise identical non-callable bond price.
- Callable bond yield **≥** non-callable yield (lower price, same coupons).
- When yields fall, the non-callable bond's price keeps rising; the callable bond's price flattens out near the call price, because everybody knows it will be called.
- When yields are high (bond trades at a discount), the call is unlikely and the two prices are almost identical.
- The book's consequence for the issuer: a firm issuing callable rather than non-callable bonds must either **pay a higher coupon or accept lower proceeds**; it does so anyway when the option to refinance later is worth more to it than that cost.

Look at the two curves below. Slide the yield down and watch the gap between them open up.

<div data-diagram="callable-bond"></div>

*The straight bond keeps rising as yields fall; the callable bond is capped near the call price. The gap is the value of the call option to the issuer, and the reason the callable bond must offer a higher yield.*

### Puttable bonds: the mirror image

A **puttable bond** gives the **bondholder** the right to sell the bond back to the issuer at a set price before maturity. The holder "pushes it back" when rates rise (the bond would otherwise have lost value) or when the issuer's credit worsens. Because this option belongs to the holder, a puttable bond sells for **more** and yields **less** than a straight bond: the exact opposite of a callable bond.

<div class="memo">

**Callable = Company's choice; Convertible = Creditor's choice; Puttable = holder pushes it back.** The company calls when rates fall, so a callable bond's price is capped near the call price and it pays a higher yield than a straight bond. A convertible pays a lower coupon because of the option. "A LYON has four claws: Zero coupon, Callable, Puttable, Convertible."

</div>

### Yield to call vs yield to maturity (Critical Thinking 9)

The **yield to maturity** of a callable bond is always computed on the assumption that the bond stays outstanding to maturity and makes every promised payment; for a callable bond that assumption is not realistic, so the YTM is best read as the return the holder gets *if the bond is not called*. Because the callable bond's price is lower, its YTM is higher than that of the otherwise identical non-callable bond. The **yield to call (YTC)** is the annual yield assuming the bond is called **on the earliest call date** at the call price, and it is the yield most often quoted for callable bonds. The book's rule (Table 15.6): when the bond's **coupon is above** the market yield for similar bonds, the bond trades at a **premium**, a call is **likely**, and **YTC < YTM**; when the coupon is **below** the market yield, the bond trades at a **discount**, a call is **unlikely** (calling would actually help bondholders), and **YTC > YTM**. To keep this straight, bond traders quote the **yield to worst**: the lower of the yield to call and the yield to maturity (book key term, Table 15.6).

Book check (Example 15.1): IBM's five-year 8% annual-coupon bond, callable at par after one year and priced at 103, has YTM 7.26% and YTC $108/103 - 1 = 4.85\%$; the YTM is higher because it assumes five more years of above-market coupons that the call would take away. The same mechanics as the example below.

<div class="key">

**Worked example, premium bond.** Price 104 (per 100 face), 7% annual coupon, 10 years to maturity, callable in **one year** at par (100).

*YTC:* in one year you receive the coupon 7 plus the call price 100 = 107, for a price of 104 today:

$$
\text{YTC} = \frac{107}{104} - 1 = 1.0288 - 1 = 2.88\%
$$

*YTM:* the rate that makes the 10-year stream worth 104. With a calculator or trial and error, YTM $\approx 6.45\%$ (check: at 6.45% the annuity of 7 for 10 years plus 100 discounted gives $\approx 104$).

YTC (2.88%) < YTM (6.45%). The bond trades at a **premium**, which means market rates are below the coupon, so the issuer will very likely call. The realistic yield is the **lower** one.

**Discount bond, same structure.** Price 97, 5% coupon, 10 years, callable in one year at 100. YTC $= 105/97 - 1 = 8.25\%$; YTM $\approx 5.40\%$. Now YTC > YTM, but the bond trades at a discount (rates are above the coupon), so the issuer has no reason to call and the realistic yield is YTM.

</div>

<div class="key">

**Rule to memorise.** Premium bond → YTC < YTM, call likely, yield to worst = YTC. Discount bond → YTC > YTM, call unlikely, yield to worst = YTM.

</div>

<div class="key">

**Worked example, call date more than one period away (book Problem 7 type and the chapter appendix).** When the first call date is several coupon dates away, the YTC is solved exactly like a YTM, with the number of periods cut off at the call date and the call price in place of the face value. A 4-year 6% bond with **semiannual** coupons trades at 98 (per 100) and is callable at par in **two years**.

*YTM:* CPN $= 3$, $N = 8$, solve $3 \times \frac{1}{y}[1 - \frac{1}{(1+y)^8}] + \frac{100}{(1+y)^8} = 98$ → $y = 3.29\%$ per half-year, so YTM $= 2 \times 3.29\% = 6.58\%$ (calculator: N = 8, PMT = 3, PV = −98, FV = 100).

*YTC:* same bond, but $N = 4$ and FV = call price 100: $y = 3.55\%$ per half-year, YTC $= 7.09\%$ (calculator: N = 4, PMT = 3, PV = −98, FV = 100).

The bond is at a **discount**, so YTC > YTM and the yield to worst is the **YTM, 6.58%**. The one-period formula $(\mathrm{CPN} + \text{call price})/\text{price} - 1$ is just the special case $N = 1$.

</div>

## Sinking funds

A **sinking fund** is, in the book's words, a provision that lets the company make regular payments into a fund administered by a trustee over the life of the bond, instead of repaying the whole principal at maturity; the payments are then used to **repurchase bonds, usually at par**. That way the firm reduces its outstanding debt without changing the cash flows of the bonds that remain. (The sibling Corporate Finance text adds the mechanics: bonds trading below par are bought in the open market, bonds trading above par are repurchased at par with the specific bonds chosen by lottery.) Sinking fund provisions set a minimum contribution rate; where the issuer may *accelerate* the payments, the book points out that this option is another form of call provision, because it lets the issuer buy bonds back at par, and like every call option it is not free: it lowers the price the company gets for the bonds at issue. Payments often start only a few years after issue, and a bond can carry both a sinking fund and a call provision.

- Benefit to bondholders: default risk falls because repayment is spread over time, and there is no huge lump sum at the end.
- Drawback to bondholders: if the bonds trade above par, the firm will use the "call at par" route, forcing some holders to give up a premium bond at par.
- Contrast: some sinking funds retire the whole issue in equal steps by the maturity date; in others the payments are too small to retire the issue, and the company must make a large final payment at maturity, which the book calls a **balloon payment**. A bond with no sinking fund at all is the extreme case: interest only during the life, the whole principal in one lump at the end (lower payments along the way, refinancing risk at the end).

Toggle between the bullet bond and the sinking-fund versions below and watch the principal-outstanding bars.

<div data-diagram="sinking-fund"></div>

*With a sinking fund the outstanding principal steps down year by year and the final payment is small; the bullet (balloon) bond keeps the whole principal outstanding until one large final payment.*

<div class="memo">

**Sinking fund: pay it down before it sinks you.** Gradual repayment through a trustee, by lottery at par or by buying bonds back in the market. For the company it means more cash out each year and a small final payment; for one bondholder nothing changes unless their bonds are drawn or bought.

</div>

<div class="key">

**Cash-flow view (Critical Thinking 11).** From the **company's** side, a sinking fund increases the cash outflows during the bond's life (regular payments into the fund) and reduces the final outflow at maturity (much less principal left). From an **individual bondholder's** side the cash flows do not change unless that holder's bonds are bought back or drawn in the lottery.

</div>

<div class="key">

**Mock-exam calculation.** A firm issues \$300 million of 10-year bonds with an 8% annual coupon and uses a sinking fund to retire 10% of the issue on each coupon date. What must it pay on the tenth and final date?

The mock exam key: principal retired on the last date $= 10\% \times 300 = \$30$ million; coupon $= 0.08 \times 300 = \$24$ million; total $= 30 + 24 = \$54$ million.

</div>

<div class="warn">

Note on that key: strictly, after nine retirements only \$30 million of bonds remain, so the economically correct final coupon would be $0.08 \times 30 = \$2.4$ million (total \$32.4 million). The answer options (32, 38, 43, 54) do not contain 32.4, and the official key computes the coupon on the full original face value. If this exact question appears, pick the option that matches the key's method (\$54 million). If an open question asks you to reason, state the assumption you use.

</div>

## Convertible bonds

A **convertible bond** gives the **bondholder** the option to exchange the bond for a fixed number of shares of the issuer's common stock. It is a hybrid: the downside protection of a bond with the upside of equity.

$$
\text{Conversion price} = \frac{\text{Face value}}{\text{Conversion ratio}}
\qquad
\text{Conversion value} = \text{Conversion ratio} \times \text{Current share price}
$$

- **Conversion ratio**: shares received per bond (slide: 20 shares per \$1,000 bond).
- **Conversion price**: the share price at which conversion breaks even (\$1,000 / 20 = \$50 per share). Convert only when the share price is **above** the conversion price.
- **Conversion value**: what the shares you would get are worth today.
- **Straight bond** (book term): a **non-callable, non-convertible** bond, also called a plain-vanilla bond. Its value is what the convertible would be worth without the conversion option, and it is the **floor** of the convertible's value.

The book's picture (Figure 15.2) uses exactly the slide numbers: \$1,000 face, conversion ratio 20, conversion price \$50. At maturity the bond is worth the *larger* of \$1,000 and the value of 20 shares, so the holder converts whenever the stock is above \$50. Before maturity the convertible is worth **more than both** the straight bond and the 20 shares, because the holder keeps the option to decide later. When the stock is low the convertible trades close to the straight bond; when the stock is far above the conversion price it trades close to the value of the shares; and when the stock is **near the conversion price** the uncertainty about conversion is greatest, so the option to wait is worth the most and the convertible exceeds both lines by the widest margin. (The sibling Corporate Finance text describes the same option as a **warrant**, a call option the company writes on its own new stock, so that a convertible = straight bond + warrant.)

<div class="memo">

**Conversion: "Price = Face ÷ Ratio; Value = Ratio × share price"; convert when the share price is above the conversion price.** The ratio is a number of shares; divide the face by it to get a price per share, multiply it by today's share price to get a value in money. If the question gives the share price in a conversion-price question, it is a distractor.

</div>

<div data-diagram="convertible"></div>

*Convertible bond value against the share price. Below the conversion price the bond is worth about its straight-bond value; above it the conversion value takes over. The convertible always trades a little above both lines because the option has time value.*

<div class="key">

**Worked example.** A \$1,000 convertible bond has a conversion ratio of 25.

Conversion price $= 1{,}000 / 25 = \$40$.

If the stock trades at \$48: conversion value $= 25 \times 48 = \$1{,}200$. Converting gives you \$1,200 of shares for a \$1,000 bond: the option is **in the money**.

If the stock trades at \$32: conversion value $= 25 \times 32 = \$800$. You would be swapping a \$1,000 claim for \$800 of shares, so you keep the bond; its value stays close to the straight-bond value.

</div>

### Why convertibles carry lower coupons (Critical Thinking 10)

The conversion option (which is a right, not an obligation) is valuable to bondholders, so they are willing to pay more for a convertible than for an otherwise identical straight bond. Higher price for the same promised payments means a **lower yield**, so if both are issued at par the straight bond must offer the higher coupon. That is why growth companies like them. The book's balancing sentence: the company, meaning its existing shareholders, must weigh the benefit of the lower coupon against the **cost of giving bondholders the option to buy new shares at a fixed price**; the lower rate is not free money (a likely true/false). Combining features can even invert the usual ranking: a *subordinated* bond normally yields more than a senior one, but a subordinated **convertible** can yield *less* than the firm's senior straight debt (book point; may not be on the slides).

### Forced conversion (Problem 16)

Most convertibles are also callable. If the issuer calls the bond when the conversion value is **above** the call price, the only rational choice for bondholders is to convert rather than accept the call price. The firm has then replaced debt with equity without paying cash. Compare the two numbers: call price versus conversion ratio × share price. In the book's words, when called the holder faces exactly the decision he would face at maturity (convert if the stock price exceeds the conversion price, otherwise take the call price), so by calling, the company forces that decision **earlier** than bondholders would have preferred.

<div class="key">

**Book example (RealNetworks, Table 15.7 and Problem 11 of the book; module-guide Problem 16 type).** In 2003 RealNetworks issued \$100 million of **convertible subordinated notes** under Rule 144A: 0% coupon, conversion ratio **107.565 shares per \$1,000**, callable at **par (100%)** from 1 July 2008, maturing 1 July 2010; net proceeds were \$97.0 million. On 1 July 2008 the stock was \$6.74. Conversion value $= 107.565 \times 6.74 = \$725$ per bond, against \$1,000 under the call, so bondholders **accept the call** and the firm paid \$100 million in cash (which it did). They would have converted only above the conversion price $1{,}000 / 107.565 = \$9.30$.

</div>

### LYONs

A classic example of bundled options (it is in neither the course book's chapter nor the sibling Corporate Finance chapter; treat it as slide material if it appears there) is the **LYON** (liquid yield option note): a bond that is **zero-coupon, callable, puttable and convertible** all at once. The issuer can call it, the holder can put it back or convert it into shares, and it pays no coupons, so it is issued at a deep discount. You only need to be able to name the four features.

## Warrants

A **warrant** is a call option written by the company itself on **new** stock (a regular call option is written on *existing* shares): the holder may buy a stated number of new shares at a stated price. When exercised, the company issues the new shares and receives the exercise price; because the new shares dilute the existing holders, a warrant is worth slightly less than an otherwise identical call option (sibling-book footnote; the course book's chapter does not cover warrants). Warrants are often attached to bonds as a "sweetener" that lets the issuer pay a lower coupon, much like the conversion feature, except that with a warrant the bond itself stays outstanding.

*Study tip: for each of callable, puttable, convertible, sinking fund and warrant, write on paper who holds the option and whether it raises or lowers the bond's price. Check against the tip below.*

<div class="tip">

Exam habit: for any "which is more valuable / which yields more" question, ask **who holds the option**. Issuer holds it (callable) → bad for bondholders → lower price, higher yield. Bondholder holds it (convertible, puttable, warrant attached) → good for bondholders → higher price, lower yield.

</div>

<div class="recall">

1. Why does an issuer voluntarily accept restrictive covenants? Give one negative and one positive covenant.
2. When does a firm call its bonds, and who gains the difference between market price and call price?
3. A bond trades at 103, pays a 6% annual coupon and is callable in one year at 100. YTC? Is YTC above or below YTM, and which is the yield to worst?
4. A \$1,000 convertible has a conversion ratio of 50; the stock is at \$24. Conversion price, conversion value, convert or not?
5. Name the four features of a LYON, and say what a sinking fund does to the company's final payment.

<details class="solution"><summary>Show answers</summary>

1. Covenants lower bondholders' risk, so the firm pays a lower yield. Negative: cap on new debt (or dividend limit). Positive: deliver audited statements (or maintain insurance, ratios).
2. When market rates have fallen so the bond's price exceeds the call price; the firm (its shareholders) gains, bondholders lose and must reinvest at lower rates.
3. YTC $= 106/103 - 1 = 2.91\%$. The bond is at a premium, so YTC < YTM and the yield to worst is the YTC.
4. Conversion price $= 1{,}000/50 = \$20$; conversion value $= 50 \times 24 = \$1{,}200$; the share price (\$24) is above the conversion price, so converting is attractive.
5. Zero coupon, callable, puttable, convertible. A sinking fund makes the final payment much smaller because most of the principal has already been retired.

</details>
</div>

<div class="tip">

**In the book:** §15.2 Bond Covenants, pp. 465–466 (PDF 494–495), **Must read**; §15.3 Repayment Provisions (calls, yield to call, sinking funds, convertibles), pp. 466–471 (PDF 495–500), **Must read**. In the 6th edition these are §15.3 and §15.4. Full reading plan: [Read in the book](/chapters/ch15-debt-financing/read-in-the-book).

</div>
