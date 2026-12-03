# What an IPO costs: the spread, underpricing and the four IPO puzzles

Going public is expensive in two ways. One cost is written on the invoice (the **underwriting spread**). The other is hidden in the first day's price jump (**underpricing**). This lesson quantifies both and then covers the four empirical "puzzles" the book highlights.

## 1. The underwriting spread

In a firm-commitment IPO the underwriter buys the shares from the company at a discount to the offer price and resells them at the offer price. That discount is the **underwriting spread** (also called the gross spread or underwriting fee). It is quoted as a percentage of the offer price and, remarkably, is **about 7%** for almost all US IPOs of ordinary size (the first number in the "7, 15, 180" hook from lesson 04). The book's example: RealNetworks' offer price was \$12.50 and the spread \$0.875 a share, exactly 7%, so the underwriters bought at \$11.625 and resold at \$12.50; and Chen and Ritter found almost every issue between \$20 million and \$80 million paid about 7% (so a \$20M issue costs \$1.4M and an \$80M issue \$5.6M). The umbrella word for everything an issue costs, the spread plus the legal, accounting and registration fees, is **flotation costs** (standard term; may not be on the slides); they are the reason a firm never receives the full offer price for its new shares.

$$
\text{Gross proceeds} = \text{Offer price} \times \text{Shares sold}
$$

$$
\text{Spread in money} = \text{Spread \%} \times \text{Gross proceeds}
$$

$$
\text{Net proceeds to the firm} = \text{Offer price} \times \text{Shares sold} \times (1 - \text{Spread \%})
$$

$$
\text{Net price per share to the firm} = \text{Offer price} \times (1 - \text{Spread \%})
$$

Set the sliders in this diagram to an offer price of \$20 and 10 million shares, and look first at the small grey "spread" readout: that is the invoice cost; the two bars above it are section 2.

<div data-diagram="underpricing-pop"></div>

*The spread is a fixed slice of the offer price (7% × offer × shares); the gap between the two bars, the first-day pop, is a second cost that is usually much bigger, and the next section measures it.*

<div class="key">

**Worked example 1 (mock Q7).** Jillian's Imprints offers 2 million shares at \$10.00; the underwriters' spread is 6.5%.

Gross proceeds $= 10 \times 2{,}000{,}000 = \text{\$}20{,}000{,}000$. Spread $= 0.065 \times 20\text{M} = \text{\$}1{,}300{,}000$. Net to Jillian's $= 20\text{M} \times 0.935 = \text{\$}18{,}700{,}000$ (answer B).

</div>

<div class="key">

**Worked example 2: a higher price with a bigger spread can still win (solution-manual problem 14).** Underwriter A offers a \$20.00 price with a 7% spread; underwriter B offers \$19.50 with a 4% spread. Which is better for the firm?

Net price A $= 20.00 \times 0.93 = \text{\$}18.60$. Net price B $= 19.50 \times 0.96 = \text{\$}18.72$. **B is better**: what matters is the net price per share, not the headline price or the headline fee.

</div>

<div class="memo">

**Net price, not headline.** The firm keeps offer price × (1 − spread) per share, nothing else. Two underwriter offers are compared on that one number; a lower price with a lower fee can beat a higher price with a higher fee, and vice versa. "× 0.93" for a 7% spread is the most common multiplication in this chapter.

</div>

<div class="key">

**Worked example 3: the break-even offer price (solution-manual problem 15).** Your firm will sell 3 million shares. A firm-commitment underwriter proposes \$17.25 with a 7% spread. An auction IPO would charge only 5% but you do not know what price the auction will produce. At what auction price are you indifferent?

Net from firm commitment $= 0.93 \times 17.25 \times 3{,}000{,}000 = \text{\$}48{,}127{,}500$.

Set $0.95 \times X \times 3{,}000{,}000 = 48{,}127{,}500 \Rightarrow X = 48{,}127{,}500 / 2{,}850{,}000 = \text{\$}16.89$.

If the auction is expected to clear above \$16.89 you prefer it; below, you prefer the firm commitment (which also gives certainty).

</div>

## 2. Underpricing: money left on the table

**Underpricing** means the offer price was set *below* what the market was willing to pay: the share closes its first trading day above the offer price. The book measures it as the first-day return to an investor who bought at the offer price. Its numbers: RealNetworks was offered at \$12.50, opened at \$19.375 and closed its first day at \$17.875, so \$5.375 above the offer price; across US IPOs from 1980 to 2012 the first-day close was on average **18%** above the offer price (the newer *Corporate Finance* text: over 17% for 1960–2021); and in 1990–98 only 9% of US IPOs fell on day one (another 16% closed unchanged), so about three quarters rose. First-day returns are large in every country the book charts, far larger in some (China tops the list), and generally smaller in more developed capital markets.

$$
\text{Underpricing (first-day return)} = \frac{P_{\text{close, day 1}} - P_{\text{offer}}}{P_{\text{offer}}}
$$

$$
\text{Money left on the table} = (P_{\text{close, day 1}} - P_{\text{offer}}) \times \text{Shares sold in the IPO}
$$

"Money left on the table" is the extra cash the firm (and any selling shareholders) *could* have raised by pricing at the market-clearing price. Critical thinking Q7 wants exactly this sentence: *the firm could have raised more money, or sold a smaller percentage of itself, had it set a higher offer price.*

<div class="memo">

**"Pop × shares = the gift."** Money left on the table = (first-day close − offer price) × shares sold. The pop in money terms is a gift from the old owners to the IPO investors. Divide the same pop by the *offer* price (never the close) to get the underpricing percentage.

</div>

<div class="key">

**Worked example 4 (solution-manual problems 10–12).** Margoles Publishing sold 10 million shares at \$15.00 and the stock closed its first day at \$17.00. The spread was 7%.

*Underpricing:* $(17 - 15)/15 = 13.33\%$.

*Money left on the table:* $2 \times 10{,}000{,}000 = \text{\$}20{,}000{,}000$.

*Explicit cost (spread):* $0.07 \times 15 \times 10\text{M} = \text{\$}10{,}500{,}000$.

*Total cost of going public:* $20\text{M} + 10.5\text{M} = \text{\$}30.5$ million, of which two thirds is the hidden underpricing cost.

</div>

### Who wins and who loses from underpricing? (solution-manual problem 11)

- **Winners**: investors allocated shares at the offer price (they earn the first-day return); and the **underwriters**, who in a firm commitment use what they learn in book building to underprice deliberately and so cut their own risk of being stuck with unsold shares ("it is much easier to sell the firm's shares if the price is set low", says the book).
- **Losers**: the pre-IPO shareholders, who in effect sold stock in their firm for less than the aftermarket would have paid. If the shares were primary, the *firm* raised less than it could have (or gave away more ownership than necessary).

### Why does underpricing exist? The winner's curse

The course book's own explanation is short: in a firm commitment the **underwriter bears the risk** of unsold shares, and it is much easier to sell shares priced low, so underwriters use the information gathered during book building to *intentionally* underprice the IPO and cut their exposure to losses. If an exam question asks "why are IPOs underpriced?" in the book's words, that is the answer: underwriters controlling their risk.

The fuller explanation, the **winner's curse**, comes from the authors' longer *Corporate Finance* text (and may be on the slides): it is a form of adverse selection. When an IPO is a bargain, demand exceeds supply and every order is *rationed*, so an ordinary (uninformed) investor gets only a few shares; when an IPO is overpriced, demand is weak and her order is filled *in full*. She "wins" (gets everything she asked for) precisely when others did not want the shares, so the deal is more likely to do badly. Averaged over many IPOs her allocation is tilted toward the bad deals, so a strategy of buying every IPO may not even beat the market despite the average pop. To keep such investors participating at all, IPOs have to be underpriced *on average*. That text also *rejects* one popular explanation: that issuers have no choice because a few underwriters control the market. Underwriting is competitive (cheaper entrants like WR Hambrecht have simply not won much business), so market power is not the answer.

<div class="key">

**The winner's-curse example (Thompson Brothers; from the newer *Corporate Finance* text, not the course book).** You must take 2,000 shares of every IPO the underwriter runs, at an average \$15 a share. 80% of its deals are oversubscribed 16 to 1 and rise 20% on day one; 20% are undersubscribed and fall 5%.

*Average underpricing:* $0.8 \times 20\% + 0.2 \times (-5\%) = 15\%$ (one such IPO a month would compound to $1.15^{12} - 1 = 435\%$ a year, if you could get the shares).

*Your actual profit:* in a hot deal you are rationed to $2{,}000/16 = 125$ shares and make $125 \times 15 \times 20\% = \text{\$}375$; in a cold deal you receive all 2,000 shares and lose $2{,}000 \times 15 \times 5\% = \text{\$}1{,}500$. Expected profit $= 0.8 \times 375 - 0.2 \times 1{,}500 = \text{\$}0$. You just break even, and if the average underpricing were below 15% you would lose money and stop bidding: that is why the underwriter must underprice on average.

</div>

Compare the two allocation bars in this diagram: how many shares the uninformed investor gets in the good deal versus the bad one.

<div data-diagram="winners-curse"></div>

*She is rationed in the good IPO and fully served in the bad one, so her share-weighted return is negative unless the average IPO is underpriced; that average underpricing is the price of keeping her in the market.*

<div class="memo">

**Winner's curse: "If you got all the shares you asked for, you probably didn't want them."** Uninformed investors get full allocations in bad deals and are rationed in good ones, so IPOs must be underpriced on average to keep them bidding.

</div>

*Study tip: explain the winner's curse aloud in four sentences (informed vs uninformed; good deal rationed; bad deal fully served; so underprice on average). If you need a fifth sentence or get stuck, reread the paragraph and try again.*

## 3. The four IPO puzzles (critical thinking Q7–8, slide 14.3)

1. **Underpricing.** On average IPO shares jump on the first trading day; in the US the average first-day return was **18%** over 1980–2012 (the newer text: over 17% for 1960–2021), and in bubble years (1999–2000) far higher. Puzzle: why do issuers knowingly sell too cheap? (Underwriters' risk management, and the winner's curse, above.)
2. **Cyclicality ("hot" and "cold" markets).** IPO volume swings enormously from year to year: the book cites an almost seven-fold rise in IPOs from the early to the mid-1990s, a peak in 1996 (number) and 1999–2000 (dollar volume), then a drop of nearly 75% from 2000 to 2001; and in the 2008 crisis worldwide IPO proceeds fell 97%, from \$102 billion in the last quarter of 2007 to \$3 billion a year later (and \$1.4 billion in the first quarter of 2009). Puzzle: firms' *need* for capital (their growth opportunities) cannot vary that wildly, so why does the supply of IPOs? The book's answer: the number of IPOs is not driven solely by the demand for capital; at some times firms and investors favour IPOs, at others firms rely on other sources of capital.
3. **High cost.** The 7% spread (half that internationally) is large compared with other securities (SEOs cost about 5%, bonds far less), and it barely varies with deal size even though bigger deals are not proportionally more work. The book's two candidate explanations: the fee is kept artificially high by the small number of "top" US underwriters who often work together; or 7% is an "insurance premium" for the greater risk underwriters bear in larger deals. (The newer text adds that an underwriter who undercuts sharply may signal lower quality and lose market share.) The fee pays for managing the syndicate, preparing the company and the capital tied up buying and marketing the issue.
4. **Long-run underperformance.** Despite the first-day pop, newly listed firms on average perform relatively poorly over the following **three to five years** (Ritter). Puzzle: why are investors willing to pay as much as they do when the shares start trading? The book's lead: the same underperformance follows SEOs (lesson 06), so it may stem not from the issue itself but from the conditions that motivated the firm to issue equity. (The newer text quantifies it, 44% below the S&P 500 over five years for 1975–92 IPOs and 23.4% below the market over three years for 1980–2001 IPOs, and adds that against *similar* firms the underperformance disappears.)

Each quadrant of this diagram is one puzzle; match the shape of each small chart to its word in the hook below.

<div data-diagram="ipo-puzzles"></div>

*A bar that jumps (POP), a volume line that surges and collapses (WAVES), a fee that sits flat at 7% (FEE), and an IPO portfolio drifting below the market for years (FADE).*

<div class="memo">

**The four IPO puzzles: "POP, WAVES, FEE, FADE."** Underpricing (first-day pop), cyclicality (hot and cold waves), high cost (the 7% fee), long-run underperformance (the fade over 3 to 5 years). If asked "why is X a puzzle?", the answer is always the gap between what happens and what a rational, competitive market would do.

</div>

<div class="tip">

**Exam habit.** For an underpricing calculation, always divide by the **offer price**, never by the closing price. For money left on the table, multiply by the number of shares **sold in the IPO**, not by all shares outstanding (unless the question says every share was sold). State both the % and the money figure; the examiner often wants both.

</div>

<div class="warn">

**Common mistake.** Confusing the two costs. The spread is paid to the underwriter and reduces proceeds *at the offer price*. Underpricing is not paid to anyone; it is value transferred to the first-day buyers. Total cost of going public = spread + money left on the table (+ smaller legal and accounting fees).

</div>

<div class="recall">

Close the page and answer on paper:

1. An IPO sells 4 million shares at \$25 with a 7% spread. Net proceeds?
2. Offer price \$25, first-day close \$30, 4 million shares sold. Underpricing % and money left on the table?
3. Underwriter A: \$30 with 7% spread; underwriter B: \$29 with 3% spread. Which nets more per share?
4. Explain the winner's curse in two sentences.
5. Name the four IPO puzzles.

<details class="solution"><summary>Show answers</summary>

1. 25 × 4,000,000 × 0.93 = \$93,000,000 (spread \$7,000,000).
2. (30 − 25)/25 = 20%; (30 − 25) × 4,000,000 = \$20,000,000.
3. A: 30 × 0.93 = \$27.90; B: 29 × 0.97 = \$28.13. B nets more.
4. Uninformed investors get all the shares they ask for in overpriced deals but are rationed in underpriced ones, so their average allocation is tilted toward bad deals. IPOs must therefore be underpriced on average to keep them bidding. (The course book's one-line reason: underwriters deliberately underprice, using what book building tells them, to reduce their own risk of unsold shares.)
5. POP, WAVES, FEE, FADE: underpricing, cyclicality, high cost (7%), long-run underperformance (3 to 5 years).

</details>

</div>

<div class="tip">

**In the book:** §14.2 Pricing the Deal and Managing Risk (the spread), pp. 440–441 (PDF 469–470), **Must read**; §14.3 IPO Puzzles, pp. 444–448 (PDF 473–477), **Must read** (the hot/cold markets and long-run performance parts: **Should read**). Full reading plan: [Read in the book](/chapters/ch14-raising-equity-capital/read-in-the-book).

</div>
