# What an IPO costs: the spread, underpricing and the four IPO puzzles

Going public is expensive in two ways. One cost is written on the invoice (the **underwriting spread**). The other is hidden in the first day's price jump (**underpricing**). This lesson quantifies both and then covers the four empirical "puzzles" the book highlights.

## 1. The underwriting spread

In a firm-commitment IPO the underwriter buys the shares from the company at a discount to the offer price and resells them at the offer price. That discount is the **underwriting spread** (also called the gross spread or underwriting fee). It is quoted as a percentage of the offer price and, remarkably, is **about 7%** for almost all US IPOs of ordinary size (the first number in the "7, 15, 180" hook from lesson 04). The umbrella word for everything an issue costs, the spread plus the legal, accounting and registration fees, is **flotation costs** (standard term; may not be on the slides); they are the reason a firm never receives the full offer price for its new shares.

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

**Underpricing** means the offer price was set *below* what the market was willing to pay: the share closes its first trading day above the offer price. The book measures it as the first-day return to an investor who bought at the offer price.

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

- **Winners**: investors allocated shares at the offer price (they earn the first-day return); existing shareholders who did *not* sell see their remaining shares marked up; underwriters benefit indirectly because the underpriced shares are a gift to their best clients.
- **Losers**: the pre-IPO owners, who sold shares for less than they were worth. If the shares were primary, the *firm* raised less than it could have (or gave away more ownership than necessary).

### Why does underpricing exist? The winner's curse

The book's main explanation is the **winner's curse**. Some investors are well informed about the firm's value, most are not. When an IPO is a bargain, informed investors flood in and the issue is oversubscribed, so an uninformed investor gets only a few shares. When an IPO is overpriced, informed investors stay away, so the uninformed investor receives all the shares she asked for. Averaged over many IPOs, the uninformed investor's allocation is tilted toward the bad deals. To keep uninformed investors participating at all, IPOs have to be underpriced *on average*. Other contributing reasons: the underwriter's reputational incentive to deliver a first-day "pop" to its clients, and the issuer's limited bargaining power.

Compare the two allocation bars in this diagram: how many shares the uninformed investor gets in the good deal versus the bad one.

<div data-diagram="winners-curse"></div>

*She is rationed in the good IPO and fully served in the bad one, so her share-weighted return is negative unless the average IPO is underpriced; that average underpricing is the price of keeping her in the market.*

<div class="memo">

**Winner's curse: "If you got all the shares you asked for, you probably didn't want them."** Uninformed investors get full allocations in bad deals and are rationed in good ones, so IPOs must be underpriced on average to keep them bidding.

</div>

*Study tip: explain the winner's curse aloud in four sentences (informed vs uninformed; good deal rationed; bad deal fully served; so underprice on average). If you need a fifth sentence or get stuck, reread the paragraph and try again.*

## 3. The four IPO puzzles (critical thinking Q7–8, slide 14.3)

1. **Underpricing.** On average IPO shares jump on the first trading day; in the US the average first-day return has historically been well over 10% and in bubble years (1999–2000) far higher. Puzzle: why do issuers knowingly sell too cheap? (Winner's curse, above.)
2. **Cyclicality ("hot" and "cold" markets).** IPO volume swings enormously from year to year. Puzzle: firms' *need* for capital does not vary that wildly, so why does the supply of IPOs? Candidate explanations: issuers time windows when valuations are high; investor sentiment.
3. **High cost.** The 7% spread is large compared with other securities (SEOs cost about 5%, debt far less), and it barely varies with deal size even though bigger deals are not proportionally more work. Puzzle: why no price competition among underwriters?
4. **Long-run underperformance.** Despite the first-day pop, IPO shares on average underperform comparable firms over the following **three to five years**. Puzzle: the market seems to overvalue new issues after the first day, which sits uneasily with efficient markets. One reading: firms go public when their shares are (temporarily) overvalued.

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
4. Uninformed investors get all the shares they ask for in overpriced deals but are rationed in underpriced ones, so their average allocation is tilted toward bad deals. IPOs must therefore be underpriced on average to keep them bidding.
5. POP, WAVES, FEE, FADE: underpricing, cyclicality, high cost (7%), long-run underperformance (3 to 5 years).

</details>

</div>
