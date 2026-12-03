# Chapter 15 formula and vocabulary sheet

## Formulas (as written on the official exam formula sheet)

| Formula | Symbols | How to remember it |
|---|---|---|
| $\mathrm{CPN} = \dfrac{\text{Coupon rate} \times \text{Face value}}{\text{number of payments per year}}$ | CPN = coupon payment per period | "Rate times face, shared out over the year": the rate is always annual, so divide by the number of payments |
| $\text{Bond value} = \mathrm{CPN} \times \dfrac{1}{y}\left[1 - \dfrac{1}{(1+y)^N}\right] + \dfrac{FV}{(1+y)^N}$ | $y$ = yield to maturity **per period**; $N$ = number of **periods**; FV = face value | "Annuity of coupons plus a lump at the end"; see-saw: yield up, price down; coupon under yield, discount |
| $P = \dfrac{\text{Face value}}{(1+r)^n}$ ("YTM zero coupon bond") | Price a zero; rearrange to $r = (FV/P)^{1/n} - 1$ to find its yield | "A zero has no annuity": only the lump survives; flip it (face over price, n-th root, minus 1) for the yield |
| Annuity: $PV = C\left[\dfrac{1 - \frac{1}{(1+r)^T}}{r}\right]$ | The coupon part of the bond formula | Same bracket as the bond formula with $C = \mathrm{CPN}$, $r = y$, $T = N$ |

## Formulas not on the sheet but needed for this chapter

| Formula | Use | How to remember it |
|---|---|---|
| Semiannual conversion: $\mathrm{CPN} = \frac{\text{rate} \times FV}{2}$, $y = \frac{\text{YTM}}{2}$, $N = 2 \times \text{years}$ | Before any semiannual bond price | "Halve, Halve, Double": all three or none |
| $\text{Net proceeds} = \text{Gross} \times (1 - \text{fee\%})$ | Loan closing fees, bond underwriting fees | "Fees eat the face"; the coupon rate is a distractor |
| $\text{True rate} = \dfrac{\text{Interest on gross loan}}{\text{Net proceeds}}$ | Comparing loans with different fees | "Interest on the gross, divided by what you actually got": always above the quoted rate |
| $\text{Interest tax shield} = \text{Interest} \times \text{Tax rate}$ | Tax advantage of debt | "The taxman pays his share of your interest"; EBIT is scenery |
| One-period YTC: $\text{YTC} = \dfrac{\mathrm{CPN} + \text{Call price}}{\text{Price}} - 1$ | Bond callable at the next coupon date | "What you get back over what you paid, minus 1"; premium bond → YTC is the worst |
| Multi-period YTC: solve the bond formula for $y$ with $N$ = periods to the call date and FV = call price | Bond callable two or more coupon dates away (book appendix) | "A YTM that stops at the call date"; semiannual → halve, halve, double as usual |
| Covenant maths: quick ratio $= \dfrac{\text{CA} - \text{inventory}}{\text{CL}}$; max dividend $=$ quick assets $-$ minimum ratio $\times$ CL (and $\le$ post-issue earnings); merger test $= \dfrac{\text{combined net tangible assets}}{\text{combined debt}} \ge$ minimum | Book Problems 4 and 5 type | "Pay out only what keeps the ratio"; find each firm's debt as assets ÷ ratio, then add |
| $\text{Conversion price} = \dfrac{\text{Face value}}{\text{Conversion ratio}}$ | Convertible bonds | "Price = Face ÷ Ratio" |
| $\text{Conversion value} = \text{Conversion ratio} \times \text{Share price}$ | Convert if this exceeds the bond's value (or the call price) | "Value = Ratio × share price"; convert when the share price is above the conversion price |
| TIPS: adjusted principal $= FV \times \dfrac{\text{CPI}_{\text{now}}}{\text{CPI}_{\text{issue}}}$; coupon $= \frac{\text{rate}}{2} \times$ adjusted principal | Final repayment never below original FV | "Rate fixed, base floats, floor is face" |

## Quick rules

- Coupon rate = YTM → par; coupon > YTM → premium; coupon < YTM → discount.
- Price and yield move in opposite directions.
- Premium bond → YTC < YTM (call likely). Discount bond → YTC > YTM (call unlikely). Yield to worst = the lower one.
- Callable bond: lower price, higher yield than non-callable. Convertible or puttable bond: higher price, lower yield than a straight bond. Ask who holds the option.
- Lower seniority → higher yield. Secured → lower yield than unsecured.

<div class="memo">

**The hooks in one breath.** Naked notes and debentures, married mortgage and asset-backed bonds; senior gets served first; Lump, Line, Lots, Limited for private debt; Bills before Notes before Bonds; Yankee, Samurai, Bulldog; covenants are handcuffs for a cheaper loan; Callable = Company's choice, Convertible = Creditor's choice, Puttable = pushed back; a LYON has four claws; pay it down before it sinks you; yield up, price down.

</div>

## Vocabulary

*Study tip: cover the right-hand column, define each term aloud in one sentence, then uncover. Mark the ones you missed and come back to them tomorrow.*

| Term | One-line definition |
|---|---|
| **Indenture** | Formal contract between the bond issuer and a trust company, included in the prospectus: principal, maturity, coupon, covenants, default events, call provisions |
| **Trustee (trust company)** | Represents the bondholders, enforces the indenture, acts for them in default |
| **Prospectus** | Offering document describing the bond issue to the public (an unregistered Rule 144A issue uses an "offering memorandum") |
| **Face value / par / principal** | Amount repaid at maturity |
| **Coupon rate** | Fixed annual interest rate as % of face value |
| **Coupon (CPN)** | Cash interest paid each period |
| **Yield to maturity (YTM)** | Discount rate equating PV of promised payments to price; the investor's return if held to maturity |
| **Current yield** | Annual coupon ÷ current price; above YTM for a premium bond, below it for a discount bond, equal at par (book glossary term; may not be on the slides) |
| **Secured debt** | Backed by specific collateral; priority claim on it; lower rate |
| **Unsecured debt** | General promise to pay; higher rate; most corporate bonds |
| **Note** | Unsecured corporate debt, typically maturity under 10 years |
| **Debenture** | Unsecured corporate debt with maturity of 10 years or longer |
| **Mortgage bond** | Secured by real property |
| **Asset-backed bond** | Secured by a specific asset other than real property (receivables, leases, IP) |
| **Seniority** | Priority of a bondholder's claim on assets not securing other debt |
| **Subordinated debenture** | Later debenture issue ranking below the firm's outstanding debt; paid only after all senior debt |
| **Junk / high-yield bond** | Bond rated below investment grade (Hertz's LBO notes: 8.875% senior, 10.5% subordinated) |
| **Absolute priority rule** | Order of payment in liquidation: secured creditors (from collateral), senior unsecured, subordinated debt, preferred stock, common stock; each class paid in full before the next (standard term; may not be on the slides) |
| **Tranches** | Classes of one issue with different risk and interest (Class A safest … Class D riskiest) |
| **Bearer bond** | Owned by whoever holds the certificate |
| **Registered bond** | Issuer records the owner and pays coupons to them |
| **Original issue discount (OID) bond** | A coupon bond issued at a price below face value |
| **Zero-coupon bond** | No coupons; return is the discount to face value (T-bills) |
| **Domestic bond** | Local issuer, home market, home currency |
| **Foreign bond** | Foreign issuer, local market, local currency (Yankee, Samurai, Bulldog, Maple) |
| **Eurobond** | Denominated in a currency other than that of the market where it is sold; outside domestic regulation |
| **Global bond** | Sold simultaneously in several markets |
| **Private debt** | Not publicly traded; avoids registration cost and delay; illiquid |
| **Term loan** | Bank loan for a fixed period, usually secured, often floating rate |
| **Syndicated loan** | One loan funded by a group of banks arranged by a lead bank |
| **Revolving line of credit** | Credit commitment for a specific period (typically 2–3 years) up to a limit; draw, repay, redraw; secured by a pledged asset it is an **asset-backed line of credit** (book term) |
| **Private placement** | Bond issue sold to a small group of investors, not traded publicly; no registration, so cheaper; often a promissory note instead of an indenture |
| **Rule 144A** | 1990 SEC rule letting privately placed debt trade among large financial institutions, so it is only slightly less liquid than public debt (book term; may not be on the slides) |
| **Leveraged syndicated loan** | Syndicated term loan tied to an LBO, rated speculative grade (most syndicated loans are investment grade) (book term; may not be on the slides) |
| **Sovereign debt** | Bonds of national governments; benchmark risk-free rate |
| **T-bills / T-notes / T-bonds** | Treasury securities: under 1 year zero-coupon / 2–10 years / 20–30 years, both coupon-bearing semiannually (book: bills a few days to 1 year, notes 1–10, bonds over 10 with only 30-year "long bonds" issued now) |
| **Stop-out yield** | Highest yield accepted in a Treasury auction; every successful bidder, competitive or noncompetitive, receives it (book term; may not be on the slides) |
| **TIPS** | Treasury bonds whose principal and coupons adjust with the CPI; principal floored at face value |
| **STRIPS** | Zero-coupon bonds created by selling each coupon and the principal of a Treasury separately |
| **Municipal bond** | Issued by state and local governments; interest not taxable at the federal level ("tax-exempt bonds"); revenue bonds (specific project revenues) vs general obligation bonds (full faith and credit of the government) |
| **Serial bonds / double-barreled** | Muni issue whose bonds mature serially over several years / general obligation bond also tied to a specific revenue source (book terms; may not be on the slides) |
| **Agency securities** | Issued by government agencies / GSEs, mostly mortgage-backed; prepayment risk |
| **Securitisation** | Pooling loans or receivables and issuing securities backed by their cash flows via an SPV |
| **ABS / MBS / CDO** | Security made up of other financial securities / ABS backed by home mortgages / ABS created by re-securitising other ABS and fixed-income securities, in tranches |
| **Subprime mortgage / CMO** | Mortgage to a borrower below normal credit standards / tranched security built on a pool of mortgages (book terms; may not be on the slides) |
| **LBO** | A group of private investors buys all the equity of a public company, financed mostly with debt secured on the target's own assets |
| **Covenant** | Restrictive clause in the bond contract limiting actions that would undercut the issuer's ability to repay; negative / restrictive (may not) or positive / affirmative (must); breach = technical default |
| **Callable bond** | Issuer may repurchase at the call price on/after the call date |
| **Call price / call date / call protection** | Price (as % of face, at or above par) set at issue for redeeming the bond / first date on or after which the issuer may call / years before that date |
| **Call premium** | Call price minus par, in dollars (call price 105% → \$5 per \$100 of par) (book term; may not be on the slides) |
| **Call risk / reinvestment risk** | Risk that the bond is called away when rates fall / risk of having to reinvest the proceeds at those lower rates (standard term; may not be on the slides) |
| **Interest rate risk / default risk** | Bond prices fall when market rates rise (worse for long maturities and low coupons) / the issuer may fail to pay; the two basic risks of any bond, the second measured by credit ratings (standard term; may not be on the slides) |
| **Puttable bond** | Holder may sell the bond back to the issuer at a set price; higher price, lower yield than a straight bond |
| **Yield to call (YTC)** | Yield of a callable bond assuming it is called on the earliest call date; the yield most often quoted for callable bonds. YTM assumes the bond is never called |
| **Yield to worst** | The lower of YTC and YTM, quoted by bond traders (book term, Table 15.6): YTC for a premium bond, YTM for a discount bond |
| **Sinking fund** | Issuer pays regularly into a trustee-run fund that repurchases bonds, usually at par (sibling text: in the market if below par, by lottery at par if above); an option to accelerate is a form of call and lowers the issue price |
| **Balloon payment** | Large final payment at maturity when sinking-fund payments do not retire the whole issue |
| **Convertible bond** | Holder may exchange the bond for a fixed number of shares |
| **Conversion ratio / price / value** | Shares per bond / face ÷ ratio / ratio × share price |
| **Straight bond** | A non-callable, non-convertible ("plain-vanilla") bond; its value is the floor of a convertible's value |
| **Forced conversion** | Calling a convertible when conversion value exceeds the call price, so holders convert |
| **LYON** | Liquid yield option note: zero-coupon, callable, puttable and convertible (not in the book's chapter) |
| **Warrant** | Call option written by the company itself on new shares; a convertible bond = straight bond + warrant (sibling-book term) |
| **Interest tax shield** | Tax saved because interest is deductible: Interest × tax rate |
| **Financial distress costs** | Direct (legal, fire sales), indirect (lost customers, staff), agency, covenant restrictions |
| **Investment grade / high yield** | BBB− and above / BB+ and below ("junk") |

## Ten things to be able to say from memory

1. The chief advantage of debt is that it does not dilute the owners; the second is the interest tax shield (Interest × tax rate); the cost is financial distress.
2. Notes and debentures are unsecured; mortgage bonds are secured by real property; asset-backed bonds by any other specific asset.
3. Lower seniority means higher risk in default, so a higher yield; tranches rank Class A (safest, lowest rate) to Class D.
4. A foreign bond is a foreign issuer in a local market in the local currency (Yankee, Samurai, Bulldog); a Eurobond is denominated in a currency other than that of the market where it is sold; a global bond is sold in several markets at once.
5. Private debt (term loan, revolving line, syndicated loan, private placement) avoids registration costs but is illiquid; a private placement is still a bond.
6. T-bills (under 1 year, zero coupon), T-notes, T-bonds, TIPS (principal moves with the CPI, floored at face at maturity); municipal interest is tax-exempt.
7. Bond price = PV of the coupon annuity + PV of the face value; coupon under yield means discount, over means premium, equal means par; yield up, price down.
8. Net proceeds = gross × (1 − fee); the true rate of a loan with fees is interest on the gross divided by the net received.
9. Covenants lower the bondholders' risk and so the yield, which is why issuers accept them; a callable bond sells for less and yields more because the issuer holds the option; a convertible or puttable bond sells for more and yields less because the holder holds the option.
10. Conversion price = face ÷ ratio, conversion value = ratio × share price; a premium callable bond has YTC < YTM and its yield to worst is the YTC; a sinking fund raises the company's yearly outflows and shrinks the final one.

<div class="tip">

**In the book:** Key Points and Equations, pp. 472–473 (PDF 501–502), **Should read**; Key Terms, pp. 472–473 (PDF 501–502), **Should read**. Full reading plan: [Read in the book](/chapters/ch15-debt-financing/read-in-the-book).

</div>
