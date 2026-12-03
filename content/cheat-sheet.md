# Exam-day summary: Chapters 11, 12, 14, 15 on one page

**In the exam room:** cover the options and answer first · circle NOT / EXCEPT · estimate before you compute · four lines per calculation (Asked, Given, Formula + substitute, Sanity check) · work in decimals ($20\% = 0.20$) · never leave a blank. **Formula sheet:** fold to page 2 (bond block + risk/CAPM block); add total return and geometric average from page 1.

## Chapter 11 · Risk and return in capital markets

| Formula | Hook |
|---|---|
| $R = \dfrac{Div_1}{P_0} + \dfrac{P_1 - P_0}{P_0}$ = dividend yield + capital gain rate | **What it PAYS plus what it GAINS** |
| $\overline{R} = \frac{1}{T}\sum R_t$ (estimate of expected return); geometric $= [(1+R_1)\cdots(1+R_T)]^{1/T} - 1$ (always lower when returns vary) | **Arithmetic to forecast, geometric for the past** |
| $\mathrm{Var} = \dfrac{\sum (R_t - \overline{R})^2}{T - 1}$, $\ \mathrm{SD} = \sqrt{\mathrm{Var}}$ = volatility (in %, same language as returns) | **Spread, Square, Share (by T − 1: lose one for the mean), Square-root** |
| 95% prediction interval $\overline{R} \pm 2\,\mathrm{SD}$; $\ SE = \mathrm{SD}/\sqrt{T}$; 95% CI for $E[R]$: $\overline{R} \pm 2\,SE$ | **Two SDs cover 95 · SD for one year, SE for the average** |
| $n$ independent stocks, equal weights: $\mathrm{SD}(R_P) = \sigma/\sqrt{n}$ | **Ten stocks, a third of the risk** |

- **History ladder (1926 to now):** small stocks > large stocks (S&P 500) > corporate bonds > Treasury bills, in return *and* volatility. **Smaller is scarier, corporates calmer, T-bills tame.** Risk premium = return above T-bills.
- **Two kinds of risk.** **Earthquake vs theft.** Common = systematic = market = undiversifiable (stays). Firm-specific = independent = idiosyncratic = unique = diversifiable (averages out). Diversification removes the second only; the floor is market risk.
- **No pay for risk you can throw away:** only systematic risk earns a premium. For single stocks, volatility and return show no relation: **volatility is not the price tag; beta is.**
- Traps: dividing by $T$; reporting variance when volatility is asked; using the arithmetic average as "how much money grew".

## Chapter 12 · Systematic risk, beta and the CAPM

| Formula | Hook |
|---|---|
| $w_i = \text{value}_i / \text{total}$, $\sum w_i = 1$; $\ E[R_P] = \sum w_i E[R_i]$ | **The pie must close · Returns average, risk does not** |
| $\mathrm{Var}(R_P) = w_1^2\sigma_1^2 + w_2^2\sigma_2^2 + 2w_1w_2\,\rho\,\sigma_1\sigma_2$, then $\sqrt{}$. With $a = w_1\sigma_1$, $b = w_2\sigma_2$: $a^2 + b^2 + 2ab\rho$ | **(a + b)² with a correlation knob:** ρ = +1 → SD = a + b; ρ = 0 → drop cross term; ρ = −1 → \|a − b\| |
| $\mathrm{Cov} = \rho\,\sigma_i\sigma_j$, $\ \rho = \mathrm{Cov}/(\sigma_i\sigma_j)$ | **Lower correlation, bigger diversification discount** |
| $\beta_i = \dfrac{\mathrm{Cov}(R_i,R_{Mkt})}{\mathrm{Var}(R_{Mkt})} = \dfrac{\rho\,\sigma_i}{\sigma_{Mkt}} = \dfrac{\Delta R_i}{\Delta R_{Mkt}}$ | **Beta is how much it Bends with the market.** Market 1, T-bills 0, utilities/food < 1, tech/luxury/airlines > 1 |
| $\beta_P = \sum w_i \beta_i$ (always a plain weighted average) | **Beta averages like returns do** |
| $E[R_i] = r_f + \beta_i\,(E[R_{Mkt}] - r_f)$ = cost of equity; $\ \beta = \dfrac{E[R_i] - r_f}{MRP}$ | **Base + Beta × Bonus · Premium, not return** (subtract $r_f$ first) |
| SML: $x$ = β, $y$ = $E[R]$, intercept $r_f$, slope = market risk premium, through $(1, E[R_{Mkt}])$ | **Beta on the floor, return up the wall.** Above the line = underpriced (buy, α > 0); below = overpriced |

- Market portfolio = all stocks, value-weighted (weight = market cap ÷ total cap; cap = shares × price). Market risk premium = equity risk premium = $E[R_{Mkt}] - r_f$.
- Sanity checks: β = 0 → $r_f$; β = 1 → market return; β < 0 → below $r_f$ (insurance). Portfolio SD ≤ weighted average of SDs; equal only at ρ = +1.
- **What investors demand is what the firm must deliver:** CAPM return = cost of equity = discount rate for a project of the same risk (use the project's beta).

## Chapter 14 · Raising equity capital

- **Private sources: A VC PIC** = Angels, Venture Capital firms, Private equity firms, Institutional investors, Corporate investors (the course book and the slides name four, without private equity firms). VCs take convertible preferred stock, board seats, invest in stages. Exit: **IPO or be bought.**
- **Round arithmetic: Post = Pre + New.** New investor's slice = New ÷ Post. Price per share = Pre ÷ existing shares = New ÷ new shares. Founders' stake = Pre ÷ Post. Every round dilutes.
- **Going public: Liquidity and Capital vs Control and Compliance** (plus disclosure, SOX cost, dispersed ownership).
- **Process: File, Herring, Road show, Book, Price, Pop.** Underwriter (lead manager + syndicate) → registration statement → preliminary prospectus (red herring) → road show → book building → offer price → first day.
- **Primary pays the company, Secondary pays the seller.** Methods: **Firm = fixed buyer** (underwriter buys all, bears risk; normal), **Best = try your best** (small IPOs), **Auction = ask the crowd** (Google 2004). **7, 15, 180:** spread 7%, greenshoe up to 15% extra, lockup 180 days.
- **Four puzzles: POP, WAVES, FEE, FADE** = underpricing, cyclicality (hot/cold markets), high cost (7%), long-run underperformance (3 to 5 years).
- **Winner's curse: if you got all the shares you asked for, you probably didn't want them.** Uninformed investors are rationed in good deals, filled in bad ones, so IPOs are underpriced on average.
- **Pop × shares = the gift:** underpricing $= (P_{close} - P_{offer})/P_{offer}$; money left on the table $= (P_{close} - P_{offer}) \times$ shares; net proceeds = offer × shares × (1 − spread).
- **SEO:** cash offer (anyone) vs rights offer (existing holders, pro rata; protects them from the discount; price after = (old value + new money) ÷ (old + new shares)). **An issue announcement is a bad-news signal:** price falls, by about 1.5% in the book's figure (adverse selection). SEO costs less than an IPO (~5%).

## Chapter 15 · Debt financing

- **Public bonds:** indenture = the contract (trustee enforces). **Notes and Debentures are Naked (unsecured); Mortgage and Asset-backed are Married to collateral (secured).** Seniority: **senior gets served first**, subordinated after; tranches = layers. **Bearer: whoever bears it owns it;** registered: issuer keeps the list. Original issue discount bond = issued below face.
- **Markets: Yankee in the US, Samurai in Japan, Bulldog in Britain** (foreign bonds: foreign issuer, local market and currency). Eurobond = currency ≠ country of issue (not "euro"). Global bond = several markets at once.
- **Private debt: Lump, Line, Lots, Limited** = term loan, revolving line of credit, syndicated loan (lots of banks), private placement (limited investors). No registration cost, but illiquid.
- **Sovereign: Bills before Notes before Bonds** (< 1 yr zero-coupon; 1 to 10; > 10). TIPS = inflation-indexed; STRIPS = zero coupons carved from coupon bonds. **Municipal:** tax-exempt interest; revenue vs general obligation. **Asset-backed:** MBS, CDO.
- **Covenants are handcuffs the borrower wears to borrow cheaper:** restrictive covenants protect bondholders and lower the yield; breaking one = default.
- **Callable = Company's choice; Convertible = Creditor's choice; Puttable = holder pushes it back.** Issuer calls when rates fall → callable price capped near call price, higher yield than a straight bond; call premium above par; yield to call = bond formula with call price as $FV$, years to call as $N$. Convertible: **Price = Face ÷ Ratio; Value = Ratio × share price**; convert when share price > conversion price; lower coupon. **A LYON has four claws: Zero coupon, Callable, Puttable, Convertible.** **Sinking fund: pay it down before it sinks you** (trustee repays yearly: lottery at par or market purchases).

| Formula | Hook |
|---|---|
| $P = CPN \times \dfrac{1}{y}\left[1 - \dfrac{1}{(1+y)^N}\right] + \dfrac{FV}{(1+y)^N}$; $\ CPN = \dfrac{\text{coupon rate} \times FV}{\text{payments per year}}$ | **Annuity of coupons + lump at the end.** Semi-annual: halve $CPN$ and $y$, double $N$ |
| Zero coupon: $P = FV/(1+r)^n$, $\ r = (FV/P)^{1/n} - 1$ | one power, no annuity |
| Coupon rate < yield → discount; > yield → premium; = → par | **Yield up, price down · Coupon under yield, discount** |

## The twelve traps that cost the most marks

1. Market *return* used where the market *premium* belongs (CAPM).
2. Dividing by $T$ instead of $T-1$.
3. Variance reported as volatility (take the root).
4. Weighted average of volatilities offered as portfolio volatility (only true at ρ = +1).
5. Squaring percentages as whole numbers (use decimals).
6. Pre-money given, post-money asked (add the new money).
7. Underpricing measured on the close instead of the offer price (divide by offer).
8. Annual yield used with semi-annual coupons (halve it, double $N$).
9. Conversion *price* and conversion *value* swapped.
10. "Diversification eliminates risk": only firm-specific risk.
11. Primary vs secondary: who gets the cash.
12. Debentures are *unsecured* (naked), mortgage bonds secured.

<div class="memo">

**Last line before you walk in.** Pays + gains · Spread, square, share, root · Two SDs cover 95 · Earthquake vs theft · (a + b)² with a knob · Beta bends · Base + Beta × Bonus · Post = Pre + New · POP, WAVES, FEE, FADE · Naked vs married · Yankee, Samurai, Bulldog · Call = Company, Convert = Creditor · Yield up, price down.

</div>
