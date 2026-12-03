# Private debt, government debt and asset-backed securities

Lesson 03 covered the public-bond branch of the map. This lesson walks the other branches. Look at the map again and find the four you have not met yet: private debt, sovereign debt, municipal bonds and asset-backed securities.

<div data-diagram="debt-map"></div>

*Everything outside the "public corporate bonds" branch is this lesson. Click each leaf as you reach it below and check that the one-line definition matches what you have just read.*

## Private debt

**Private debt** is debt that is not publicly traded. Its advantage (Critical Thinking 2): it avoids the cost and delay of registering with the regulator and writing a public prospectus. Its disadvantage: it is illiquid, so the lender cannot easily sell it on. The slides list three forms; the book adds the revolving line.

### Term loans

A **term loan** is a bank loan for a specified period, repaid on a fixed schedule. Slide 12: traditionally **secured by collateral**, often with a **floating interest rate** tied to a reference rate (SOFR or Prime), and with flexible covenants that can be renegotiated.

### Syndicated loans

A **syndicated bank loan** is a single loan funded by a group (syndicate) of banks, arranged by a **lead bank**. It lets a company borrow more than any single bank could or would lend alone. Common for leveraged buyouts and large acquisitions.

### Revolving lines of credit

A **revolving line of credit** is a credit commitment for a fixed period (typically two to three years) that the firm can draw on, repay and draw again as needed, up to a limit. It is the corporate version of a credit card: flexibility rather than a lump sum.

### Private placements

A **private placement** is a bond issue sold directly to a small group of institutional investors (insurance companies, pension funds) **without public registration**. Terms and covenants are customised, maturities are typically 7–15 years, and issuance costs are lower than for public bonds.

<div class="memo">

**Private debt: "Lump, Line, Lots, Limited".** Term loan (one lump), revolving line of credit, syndicated loan (lots of banks), private placement (limited investors). Cheaper (no registration) but illiquid.

</div>

<div class="key">

**Mock-exam true/false: "Private debt cannot be in the form of bonds."** **False**. A private placement *is* a bond issue; it is simply sold privately and not traded publicly.

</div>

## Sovereign (government) debt

Bonds issued by national governments to finance deficits and public projects. In each currency they are treated as the benchmark **risk-free rate**. The US Treasury market is the largest and most liquid. Problem 4 in the module guide asks you to name the four types:

| Security | Maturity | Coupons? |
|---|---|---|
| **Treasury bills (T-bills)** | Under 1 year (a few days to 52 weeks) | No: pure discount (zero-coupon) bonds |
| **Treasury notes (T-notes)** | 2 to 10 years | Yes, semiannual |
| **Treasury bonds (T-bonds)** | 20 to 30 years | Yes, semiannual |
| **TIPS** (Treasury Inflation-Protected Securities) | 5, 10 and 30 years | Yes, semiannual, on an inflation-adjusted principal |

The book adds **STRIPS**: a dealer takes a coupon Treasury and sells each coupon and the final principal separately, so every piece becomes a zero-coupon bond.

<div class="warn">

The slides say notes run 2 to 10 years and bonds 20 to 30; the textbook (and the solution to Problem 4) says notes 1 to 10 years and bonds anything over 10. Both agree on the ladder; quote the slide numbers in the exam, and do not be thrown if a question says "longer than 10 years" for bonds.

</div>

<div class="memo">

**"Bills before Notes before Bonds"** (B-N-B is alphabetical by maturity): T-bills under 1 year (zero coupon), notes 1 to 10 years, bonds over 10. TIPS adjust for inflation; STRIPS are zero coupons carved out of coupon bonds. Municipal interest is tax-exempt; revenue bonds versus general obligation bonds.

</div>

### How TIPS work (Problem 5)

The principal of a TIPS is adjusted by the change in the **Consumer Price Index (CPI)**. The coupon is a fixed **rate**, but it is applied to the adjusted principal, so the coupon in dollars rises with inflation. At maturity you receive the adjusted principal, **but never less than the original face value**: the final payment is protected against deflation.

<div class="key">

**Worked example.** You bought a 10-year TIPS with \$1,000 face value and a 3% coupon paid semiannually. Over the life of the bond the CPI rose from 250 to 290.

Step 1: inflation factor $= 290 / 250 = 1.16$, so the principal grew 16%.

Step 2: adjusted principal $= 1{,}000 \times 1.16 = \$1{,}160$.

Step 3: the last semiannual coupon $= \dfrac{3\%}{2} \times 1{,}160 = 0.015 \times 1{,}160 = \$17.40$.

Step 4: total final payment $= 1{,}160 + 17.40 = \$1{,}177.40$.

If instead the CPI had **fallen** from 300 to 270 (factor 0.90), the adjusted principal would be \$900 and coupons would be computed on \$900, but at maturity you would still receive the **original \$1,000** because of the deflation floor.

</div>

<div class="memo">

**TIPS: the rate is fixed, the base floats, the floor is face.** Multiply the face value by CPI-now over CPI-then to get the new principal; apply half the coupon rate to that principal for a semiannual coupon; at maturity pay the larger of adjusted principal and original face value. Three moves, in that order.

</div>

## Municipal and agency debt

- **Municipal bonds ("munis")** are issued by local governments or municipalities to fund public projects. Distinguishing feature (US): the interest income is **exempt from federal tax**, so they can carry lower coupons. The book splits them into **revenue bonds**, repaid only from the revenues of the project they finance (a toll road, a stadium), and **general obligation bonds**, backed by the full taxing power of the issuer.
- **Agency securities** are issued by government-sponsored agencies (for example the US mortgage agencies GNMA, "Ginnie Mae", and the government-sponsored enterprises Fannie Mae and Freddie Mac). Most are **mortgage-backed**: pools of home loans. Their special risk is **prepayment risk**. Homeowners refinance when rates fall, so investors get their money back exactly when they can only reinvest at lower rates.

## Other fixed-income instruments (slide 18)

Certificates of deposit (bank deposits with fixed rate and maturity), fixed-income ETFs and mutual funds (pooled portfolios of bonds), and **high-yield bonds** (junk bonds: higher coupons because of higher default risk).

## Asset-backed securities (ABS)

**Securitisation** pools many loans or receivables (car leases, credit-card receivables, mortgages) and sells securities whose cash flows come from the pool. Slide 21 shows the LeasePlan example: customers (**obligors**) pay the **originator** over time; the originator sells the receivables to a **special purpose vehicle (SPV)** for cash; the SPV issues **securities** to investors, who receive the cash as the obligors pay. The originator gets its money today and removes the assets from its balance sheet.

- **Mortgage-backed securities (MBS)**: backed by pools of residential or commercial mortgages.
- **Collateralised debt obligations (CDO)**: backed by a diversified pool of debt (bonds, loans, MBS), sliced into **tranches** with different risk and return (Class A safest, lowest rate; Class D riskiest, highest rate). CDOs played a central role in the 2008 crisis.

<div class="memo">

**ABS: Pool, Park, Pass.** Pool the receivables, park them in a special purpose vehicle, pass the cash through to investors in tranches. The originator gets cash today; the tranches are the seniority waterfall from Lesson 03 applied inside the pool, so Class A is served first and pays least.

</div>

## Leveraged buyouts (LBO)

An **LBO** is the purchase of a company using mostly borrowed money, with the **target's own assets and cash flows as collateral**. Typical structure: 60–90% debt (bank loans, high-yield bonds) and 10–40% equity. The buyer (often a private equity firm) improves operations, uses the cash flows to pay down the debt quickly, and exits after 3–7 years via an IPO or a sale. Leverage amplifies returns in both directions.

*Study tip: explain an LBO to someone in one sentence ("you buy the company with its own credit card"); if the sentence does not mention collateral and paying down the debt from the target's cash flows, reread.*

<div class="tip">

Exam habit: if a question says "sold directly to institutional investors without registration" → private placement. "A group of banks led by a lead bank" → syndicated loan. "Can draw, repay and redraw" → revolving line. "Pool of loans, SPV, tranches" → securitisation / ABS.

</div>

<div class="recall">

1. Name the four forms of private debt and the one-word advantage and disadvantage of private debt.
2. Name the four US Treasury securities with their maturities.
3. A \$1,000 TIPS with a 2% semiannual coupon; the CPI went from 240 to 260. New principal and next coupon?
4. The CPI falls 10% over a TIPS's life. What is repaid at maturity, and why?
5. What is the distinguishing feature of municipal bonds, and what risk do GNMA holders bear?

<details class="solution"><summary>Show answers</summary>

1. Term loan, revolving line of credit, syndicated loan, private placement. Advantage: no registration (cheaper, faster). Disadvantage: illiquid.
2. T-bills under 1 year (zero coupon); T-notes 2–10 years; T-bonds 20–30 years; TIPS 5, 10, 30 years with inflation-adjusted principal.
3. Principal $= 1{,}000 \times 260/240 = \$1{,}083.33$; coupon $= 0.01 \times 1{,}083.33 = \$10.83$.
4. The original \$1,000: the final principal is the larger of the adjusted principal (\$900) and the face value.
5. Muni interest is exempt from federal income tax. GNMA holders bear prepayment risk: homeowners refinance when rates fall.

</details>
</div>
