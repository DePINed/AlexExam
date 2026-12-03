# Covenants and repayment provisions

Once a bond is sold, the issuer's managers work for the shareholders, not the bondholders. The small print in the indenture exists to manage that conflict. This lesson covers the four pieces the module guide highlights: covenants, call provisions, sinking funds and convertible provisions (plus warrants).

## Bond covenants

**Covenants** are contractual restrictions in the indenture designed to protect bondholders by limiting risky actions management might take. The slides split them in two:

| **Negative covenants** (what the firm may **not** do) | **Positive covenants** (what the firm **must** do) |
|---|---|
| Limit additional debt (caps on leverage ratios) | Provide regular audited financial statements |
| Restrict asset sales without bondholder approval | Maintain adequate insurance on assets |
| Restrict dividends to equity holders | Pay taxes and other obligations on time |
| Restrict mergers and acquisitions | Maintain minimum ratios (interest coverage, working capital) |

If a covenant is breached, the firm is in **technical default** and bondholders can demand immediate repayment.

<div class="key">

**Why would an issuer accept covenants? (Critical Thinking 6).** Covenants reduce the risk that the firm takes actions that hurt bondholders. Lower risk means bondholders accept a **lower yield**, so the firm borrows more cheaply. Issuers therefore include restrictive covenants **voluntarily**: they trade some flexibility for a lower interest rate.

</div>

## Call provisions

A **callable bond** gives the **issuer** the right (not the obligation) to buy the bond back, on or after a stated **call date**, at a stated **call price** (often par, or a small premium above par such as 102% of face). The years before the call date are the **call protection** period.

### When does the issuer call?

When market interest rates have **fallen**, the bond's market price rises above the call price. The issuer calls the bond at the (lower) call price and refinances at the new, lower rate. The issuer pockets the difference between market price and call price (Critical Thinking 7). Bondholders lose exactly that difference, and have to reinvest at lower rates.

### Price of a callable vs a non-callable bond (Critical Thinking 8)

Because the issuer can take the bond away just when it becomes most valuable, the call option is **bad for bondholders**. They pay less for it:

- Callable bond price **≤** otherwise identical non-callable bond price.
- Callable bond yield **≥** non-callable yield (lower price, same coupons).
- When yields fall, the non-callable bond's price keeps rising; the callable bond's price flattens out near the call price, because everybody knows it will be called. Switch on the call-price cap in the Lesson 05 diagram to see this.
- When yields are high (bond trades at a discount), the call is unlikely and the two prices are almost identical.

### Yield to call vs yield to maturity (Critical Thinking 9)

The **yield to call (YTC)** is the yield assuming the bond is called at the first call date at the call price. The **yield to maturity** assumes it lives to maturity. Investors look at both and quote the lower one as the **yield to worst**.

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

## Sinking funds

A **sinking fund** is a provision requiring the issuer to retire part of the bond issue periodically before maturity, by making regular payments to a trustee. The money is used either to **repurchase bonds in the open market** at the current price, or to **call bonds at par**, with the specific bonds chosen by lottery.

- Benefit to bondholders: default risk falls because repayment is spread over time, and there is no huge lump sum at the end.
- Drawback to bondholders: if the bonds trade above par, the firm will use the "call at par" route, forcing some holders to give up a premium bond at par.
- Contrast: a **balloon payment** structure pays only interest during the life and repays the whole principal in one lump sum at maturity. Lower payments along the way, but refinancing risk at the end.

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
- **Straight bond value**: what the bond would be worth without the conversion option; this is the **floor** of the convertible's value.

<div data-diagram="convertible"></div>

*Convertible bond value against the share price. Below the conversion price the bond is worth about its straight-bond value; above it the conversion value takes over. The convertible always trades a little above both lines because the option has time value.*

<div class="key">

**Worked example.** A \$1,000 convertible bond has a conversion ratio of 25.

Conversion price $= 1{,}000 / 25 = \$40$.

If the stock trades at \$48: conversion value $= 25 \times 48 = \$1{,}200$. Converting gives you \$1,200 of shares for a \$1,000 bond: the option is **in the money**.

If the stock trades at \$32: conversion value $= 25 \times 32 = \$800$. You would be swapping a \$1,000 claim for \$800 of shares, so you keep the bond; its value stays close to the straight-bond value.

</div>

### Why convertibles carry lower coupons (Critical Thinking 10)

The conversion option is valuable to bondholders, so they are willing to pay more for a convertible than for an otherwise identical straight bond. Higher price for the same promised payments means a **lower yield**, so the issuer can set a lower coupon. That is why growth companies like them.

### Forced conversion (Problem 16)

Most convertibles are also callable. If the issuer calls the bond when the conversion value is **above** the call price, the only rational choice for bondholders is to convert rather than accept the call price. The firm has then replaced debt with equity without paying cash. Compare the two numbers: call price versus conversion ratio × share price.

## Warrants

A **warrant** is a call option written by the company on its own stock: the holder may buy a stated number of **new** shares at a stated price. When exercised, the company issues the new shares and receives the exercise price. Warrants are often attached to bonds as a "sweetener" that lets the issuer pay a lower coupon, much like the conversion feature, except that with a warrant the bond itself stays outstanding.

<div class="tip">

Exam habit: for any "which is more valuable / which yields more" question, ask **who holds the option**. Issuer holds it (callable) → bad for bondholders → lower price, higher yield. Bondholder holds it (convertible, puttable, warrant attached) → good for bondholders → higher price, lower yield.

</div>
