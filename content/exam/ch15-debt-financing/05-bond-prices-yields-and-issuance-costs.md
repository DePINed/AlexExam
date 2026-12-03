# Bond prices, yields and issuance costs

This is the calculation core of the chapter. Three formulas, all on your exam formula sheet under "Raising Equity Capital & Long term Debt Financing". Learn what each symbol means and the arithmetic is mechanical.

## Vocabulary first

- **Face value (FV)**, also par value or principal: the amount repaid at maturity. Usually \$1,000 (or €1,000); bond prices are often quoted **per 100 of face value**.
- **Coupon rate**: the annual interest rate printed on the bond, as a % of face value. It never changes.
- **Coupon (CPN)**: the cash interest payment per period.
- **Maturity**: the date of the last payment. **N** is the number of coupon periods left.
- **Yield to maturity (YTM, written $y$)**: the discount rate that makes the present value of the bond's promised payments equal to its price. It is the return an investor earns by buying at today's price and holding to maturity. It moves with market interest rates and the issuer's risk; the coupon rate does not.

## Formula 1: the coupon payment

$$
\mathrm{CPN} = \frac{\text{Coupon rate} \times \text{Face value}}{\text{Number of payments per year}}
$$

<div class="key">

**Worked example.** A \$1,000 bond with a 6% coupon rate paying semiannually.

$$
\mathrm{CPN} = \frac{0.06 \times 1{,}000}{2} = \$30 \text{ every six months.}
$$

With annual payments it would be $0.06 \times 1{,}000 / 1 = \$60$ once a year.

</div>

## Formula 2: the bond value

A coupon bond is an **annuity** of coupons plus a **single payment** of face value at maturity. Discount both at the yield per period $y$:

$$
\text{Bond value} = \mathrm{CPN} \times \frac{1}{y}\left[1 - \frac{1}{(1+y)^N}\right] + \frac{FV}{(1+y)^N}
$$

The first bracket is the annuity factor from the top of the formula sheet; the second term is a plain present value.

<div class="warn">

**Semiannual bonds: convert everything to per-period numbers before you start.** Halve the coupon rate (that gives CPN), halve the quoted YTM (that gives $y$), double the years (that gives $N$). Mixing an annual yield with semiannual coupons is the most common error in this chapter.

</div>

<div class="key">

**Worked example A, annual coupons.** A 5-year bond, \$1,000 face, 6% annual coupon, YTM 8%. Price?

CPN $= 0.06 \times 1{,}000 = 60$; $y = 0.08$; $N = 5$.

Annuity factor: $\dfrac{1}{0.08}\left[1 - \dfrac{1}{1.08^5}\right] = 12.5 \times (1 - 0.6806) = 12.5 \times 0.3194 = 3.9927$.

PV of coupons $= 60 \times 3.9927 = 239.5626$.

PV of face value $= \dfrac{1{,}000}{1.08^5} = 1{,}000 \times 0.6806 = 680.5832$.

Price $= 239.5626 + 680.5832 = \$920.15$ (rounded to cents).

Meaning: the bond pays 6% but investors want 8%, so nobody pays \$1,000 for it; it sells at a **discount**.

</div>

<div class="key">

**Worked example B, semiannual coupons.** A 10-year bond, \$1,000 face, 6% coupon paid semiannually, YTM 5% (quoted, as always, as an annual rate). Price?

Per period: CPN $= 0.06 \times 1{,}000 / 2 = 30$; $y = 0.05/2 = 0.025$; $N = 10 \times 2 = 20$.

Annuity factor: $\dfrac{1}{0.025}\left[1 - \dfrac{1}{1.025^{20}}\right] = 40 \times (1 - 0.6103) = 40 \times 0.3897 = 15.5892$.

PV of coupons $= 30 \times 15.5892 = 467.6749$.

PV of face value $= 1{,}000 / 1.025^{20} = 1{,}000 \times 0.6103 = 610.2709$.

Price $= 467.6749 + 610.2709 = \$1{,}077.95$.

Meaning: the bond pays 6% but the market only requires 5%, so investors bid the price **above** par: a **premium** bond.

</div>

### Par, premium, discount

| Relationship | Price | Name |
|---|---|---|
| Coupon rate = YTM | = face value | Trades at **par** |
| Coupon rate > YTM | > face value | Trades at a **premium** |
| Coupon rate < YTM | < face value | Trades at a **discount** |

Check with example A: 6% coupon, 6% yield, 5 years gives exactly \$1,000. Price and yield move in **opposite directions**: when market rates rise, existing bonds (with their fixed coupons) are worth less.

<div data-diagram="bond-price-yield"></div>

*Drag the yield: price falls as yield rises, and crosses par exactly where yield equals the coupon rate. The call-price toggle is for Lesson 06.*

## Formula 3: zero-coupon bonds

A zero-coupon bond pays nothing until maturity, so there is no annuity term:

$$
P = \frac{\text{Face value}}{(1+r)^n}
\qquad\Longleftrightarrow\qquad
r = \left(\frac{\text{Face value}}{P}\right)^{1/n} - 1
$$

The formula sheet labels this "YTM zero coupon bond". Use the left form to price, the right form to find the yield.

<div class="key">

**Worked example.** (a) A 5-year zero, \$1,000 face, YTM 4%: $P = 1{,}000 / 1.04^5 = 1{,}000 / 1.2167 = \$821.93$.

(b) A 5-year zero sells for \$820. Its YTM is $(1{,}000/820)^{1/5} - 1 = 1.2195^{0.2} - 1 = 1.0405 - 1 = 4.05\%$.

</div>

## Issuance costs: net proceeds

Whether a firm borrows from a bank or sells bonds, it pays fees: closing fees on a loan, underwriting and legal fees on a bond issue. Fees are quoted as a % of the **face value** (gross amount), and the firm receives the rest:

$$
\text{Net proceeds} = \text{Gross amount} \times (1 - \text{fee \%})
$$

<div class="key">

**Worked example (mock exam).** A firm issues \$200 million of straight bonds at par with a 7% coupon and pays fees of 4.0% of face value. Net funds?

Fees $= 200 \times 0.04 = \$8$ million. Net proceeds $= 200 - 8 = 200 \times 0.96 = \$192$ million.

The 7% coupon is a distractor: it tells you the future interest cost, not today's proceeds.

</div>

### The true cost of a loan with fees (Problem 2)

Interest is charged on the **gross** loan, but you only receive the **net** amount. So the true interest rate is higher than the quoted rate:

$$
\text{True rate} = \frac{\text{Interest on gross loan}}{\text{Net proceeds}}
$$

<div class="key">

**Worked example.** You need a \$400,000 one-year loan. Bank A charges a 2% fee and 5.0% interest. Bank B charges a 1% fee and 5.4% interest.

Bank A: net $= 400{,}000 \times 0.98 = 392{,}000$; interest $= 0.05 \times 400{,}000 = 20{,}000$; true rate $= 20{,}000 / 392{,}000 = 0.0510 = 5.10\%$.

Bank B: net $= 400{,}000 \times 0.99 = 396{,}000$; interest $= 0.054 \times 400{,}000 = 21{,}600$; true rate $= 21{,}600 / 396{,}000 = 0.0545 = 5.45\%$.

Bank A is cheaper even though its fee is higher.

</div>

<div class="tip">

Exam habit for every bond-price question: write the four inputs in a row before touching the calculator: **CPN, $y$, $N$, FV**. If the word "semiannual" appears anywhere, adjust all three of the first ones. Then compute the annuity factor and the PV factor separately, write each to 4 decimals, and add.

</div>
