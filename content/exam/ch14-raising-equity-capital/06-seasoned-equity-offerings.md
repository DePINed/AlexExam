# Raising more equity later: the seasoned equity offering

A firm's need for outside capital rarely ends at the IPO. When a listed company sells additional shares it is a **seasoned equity offering (SEO)**, also called a follow-on offering. The mechanics resemble an IPO (underwriters, prospectus, a spread of roughly 5%), but with one big difference: the shares already have a market price, so there is no price-discovery problem. Instead the question becomes *how* to sell, and *what the announcement does to the price*. One piece of SEO paperwork worth a name (standard term; may not be on the slides): in the US a listed firm can file a **shelf registration** (SEC Rule 415), registering the new shares once and then "keeping them on the shelf" for up to two years, to be sold whenever market conditions are good, without a fresh registration each time.

This lesson has two pairs of words to keep apart. Toggle both switches in this diagram and watch where the cash arrow ends up in each case.

<div data-diagram="seo-types"></div>

*Primary versus secondary decides who receives the cash (the company or the selling insider); cash offer versus rights offer decides who may buy the new shares (anyone, or only existing holders in proportion to what they own).*

## Primary and secondary shares again

Just as in an IPO, an SEO can include **primary shares** (new shares; the money goes to the company) and **secondary shares** (existing shares sold by, for example, the VCs who are finally exiting; the money goes to them). The underwriting fee is charged on both. The book's example: in June 1999 RealNetworks sold 4,000,000 shares at \$58 in an SEO, of which 3,525,000 were primary and 475,000 secondary (the founder sold 310,000 of them). Historically an underwriter announced such a sale with a newspaper advertisement called a **tombstone**; today tombstones are purely ceremonial, since investors learn of the deal from the media, the road show and book building.

<div class="memo">

**"Primary pays the company, Secondary pays the seller."** Primary offering = new shares, cash to the firm; secondary offering = existing holders sell, cash to them. Only primary shares change the share count, so only primary shares dilute everyone.

</div>

<div class="key">

**Worked example 1 (solution-manual problem 19).** A firm sells 13 million new shares at \$56 with a 9% underwriting fee. Net to the firm $= 56 \times 13{,}000{,}000 \times 0.91 = \text{\$}662{,}480{,}000$.

</div>

<div class="key">

**Worked example 2 (solution-manual problem 20).** Metropolitan sells 5 million primary shares and its venture capitalists sell 5 million secondary shares, all at \$42.50, with a 5.2% underwriting fee.

*Firm's gross:* $42.50 \times 5\text{M} = \text{\$}212.5$ million; *net:* $212.5 \times (1 - 0.052) = \text{\$}201.45$ million.

*VCs' net:* also $\text{\$}201.45$ million. *Whole deal:* $42.50 \times 10\text{M} \times 0.948 = \text{\$}402.9$ million.

*If the price falls 2.4% on the announcement* the offer price becomes $42.50 \times 0.976 = \text{\$}41.48$, and the firm nets $41.48 \times 5\text{M} \times 0.948 = \text{\$}196{,}615{,}200$.

</div>

## How many shares to sell to raise a target amount

Turn the net-proceeds formula around:

$$
\text{Shares to sell} = \frac{\text{Net amount needed}}{\text{Offer price} \times (1 - \text{Spread \%})}
$$

<div class="key">

**Worked example 3 (solution-manual problem 21).** A firm with 10 million shares at \$50 needs \$100 million *net*; the underwriter charges 5%.

*Shares:* $100{,}000{,}000 / (0.95 \times 50) = 2{,}105{,}263.2$, so 2,105,264 whole shares to clear the target (the solution manual quotes 2,105,263; either is accepted if you show the division).

*If the price drops 2% on announcement* to \$49: $100{,}000{,}000 / (0.95 \times 49) = 2{,}148{,}228$ shares.

*Existing shareholders' ownership afterwards:* $10 / 12.105 = 82.61\%$ (a 17.39% reduction); with the price drop, $10 / 12.148 = 82.32\%$ (17.68% reduction). A lower price means more shares for the same money, hence more dilution.

</div>

## Cash offer vs rights offer (critical thinking Q9–10)

| | **Cash offer** | **Rights offer** |
|---|---|---|
| Who may buy | Investors at large, through the underwriter | Only *existing* shareholders, in proportion to what they hold |
| Mechanism | Underwriter builds a book and sells the shares | Each shareholder receives **rights**; a set number of rights lets you buy one new share at the **subscription price** (usually below the market price) |
| Advantages | The underwriter takes a larger role and so credibly certifies the issue's quality to outside investors (worth most when information is very asymmetric) | **Lower issuance cost** (UK data in the book: 4.6% for an underwritten rights offer against 6.1% for a cash offer) and **protects existing shareholders from underpricing**: if the new shares are cheap, existing holders are the ones who get the bargain |
| Where common | United States (most SEOs are cash offers; the book calls this a puzzle given the rights offer's advantages) | The United Kingdom, where most seasoned offerings of new shares are rights offers (the slides add Europe generally) |

The book's own illustration of *why* a rights offer protects old holders: a firm holds \$100 in cash and has 50 shares, so each is worth \$2. A **cash offer** of 50 new shares at \$1 leaves \$150 and 100 shares, a price of \$1.50: the newcomers got a \$0.50 windfall per share at the old holders' expense. In a **rights offer** each existing holder may buy one new share for \$1; if all do, the firm is again worth \$150 with 100 shares at \$1.50, but now the \$0.50 windfall goes to the existing holders and exactly offsets the price fall. So a management that fears its stock is underpriced can still raise equity, by rights, without hurting its current shareholders. The catch (a figure from the newer *Corporate Finance* text, not the course book): fewer than 70% of shareholders actually exercise their rights in US rights offerings, even though it pays to, so wealth is transferred from non-participants (mostly small individual investors) to those who do participate.

*Study tip: cover the rights-offer column and reproduce it from the cash-offer column by asking "and what is the opposite?"; the two critical-thinking answers (Q9 and Q10) are the two "Advantages" cells.*

## Rights-issue mechanics

Suppose a firm has $N_{\text{old}}$ shares trading at the **cum-rights price** $P_{\text{cum}}$ (the price while the right is still attached). It gives one right per share and requires $n$ rights plus the **subscription price** $S$ to buy one new share.

$$
\text{New shares} = \frac{N_{\text{old}}}{n} \qquad \text{Money raised} = \text{New shares} \times S
$$

<div class="memo">

**Old ÷ n = New; New × S = Cash.** One right per old share, n rights per new share, so new shares = old shares ÷ n; the money raised is new shares × subscription price. The number of *rights* (= old shares) is never multiplied by the price; in mock Q8 that mistake is exactly what the wrong options are built from.

</div>

After the issue, the firm's equity is worth the old equity plus the new cash, spread over more shares. The price settles at the **ex-rights price**:

$$
P_{\text{ex}} = \frac{N_{\text{old}} \times P_{\text{cum}} + \text{Money raised}}{N_{\text{old}} + \text{New shares}} = \frac{n \times P_{\text{cum}} + S}{n + 1}
$$

The second form is the per-share version: a holder of $n$ shares worth $n \times P_{\text{cum}}$ pays $S$ and ends up with $n+1$ shares. The fall from $P_{\text{cum}}$ to $P_{\text{ex}}$ is not a loss; it is compensated by the right's value:

$$
\text{Value of one right} = P_{\text{cum}} - P_{\text{ex}} = \frac{P_{\text{cum}} - S}{n + 1}
$$

<div class="memo">

**n old shares + one cheque = n + 1 shares at the ex price.** Picture one shareholder with exactly $n$ shares: she holds $n \times P_{\text{cum}}$, pays $S$, and now owns $n + 1$ shares, so $P_{\text{ex}} = (n P_{\text{cum}} + S)/(n+1)$. Her wealth is unchanged, which is why "a rights offer protects existing shareholders": the discount comes back to her as the value of her rights, $(P_{\text{cum}} - S)/(n+1)$ each.

</div>

<div class="key">

**Worked example 4 (mock Q8 and Q13).** Valiant Industries has 30 million shares at \$28. Every share gets one right; four rights buy one new share at \$28.

*New shares:* $30{,}000{,}000 / 4 = 7{,}500{,}000$. *Money raised:* $7{,}500{,}000 \times 28 = \text{\$}210{,}000{,}000$ (answer C).

*Ex-rights price:* $(4 \times 28 + 28)/5 = \text{\$}28.00$. Because the subscription price equals the market price, the share price does not move and a right is worth $(28 - 28)/5 = \text{\$}0$.

</div>

<div class="key">

**Worked example 5: a discounted rights issue (solution-manual problem 22, extended).** A firm has 11 million shares trading at \$50. It gives one right per share; five rights buy one new share at \$42.

*New shares:* $11{,}000{,}000 / 5 = 2{,}200{,}000$. *Money raised:* $2{,}200{,}000 \times 42 = \text{\$}92{,}400{,}000$.

*Ex-rights price:* $(11\text{M} \times 50 + 92.4\text{M}) / 13.2\text{M} = 642.4 / 13.2 = \text{\$}48.6667$. Per-share check: $(5 \times 50 + 42)/6 = 292/6 = \text{\$}48.6667$ ✓.

*Value of a right:* $50 - 48.6667 = \text{\$}1.3333$, or $(50 - 42)/6 = \text{\$}1.3333$ ✓.

*Is the shareholder worse off?* Before: 5 shares $\times$ \$50 $= \text{\$}250$. She pays \$42 and holds 6 shares $\times$ \$48.6667 $= \text{\$}292 = 250 + 42$. No wealth lost. If she does not want to invest, she can sell her 5 rights for $5 \times 1.3333 = \text{\$}6.67$ and keep 5 shares worth $5 \times 48.6667 = \text{\$}243.33$; total $\text{\$}250$ again. That is what "a rights offer protects existing shareholders from underpricing" means: the discount flows to them, not to outsiders.

</div>

<div class="key">

**Worked example 6 (the book's rights-offer example; may not be on the slides).** A firm worth \$1 billion has 100 million shares at \$10 and needs \$200 million. Each share gets one right. Plan A: four rights buy one new share at \$8. Plan B: five rights buy *two* new shares at \$5. Which raises more?

*Plan A:* new shares $= 100\text{M}/4 = 25$ million; raised $= 25\text{M} \times 8 = \text{\$}200$ million; shares after $= 125$ million; price after $= 1.2\text{bn}/125\text{M} = \text{\$}9.60 > \$8$, so holders exercise.

*Plan B:* new shares $= 100\text{M} \times 2/5 = 40$ million; raised $= 40\text{M} \times 5 = \text{\$}200$ million; shares after $= 140$ million; price after $= 1.2\text{bn}/140\text{M} = \text{\$}8.57 > \$5$, so holders exercise.

Both raise the same \$200 million. The price falls more under plan B, but participating holders are unharmed either way, and the book proves it with the value of a right: plan A, each right is worth $(9.60 - 8)/4 = \text{\$}0.40$, so a holder has $9.60 + 0.40 = \text{\$}10.00$ per old share, exactly what she started with; plan B, each right is worth $2 \times (8.57 - 5)/5 = \text{\$}1.43$, and $8.57 + 1.43 = \text{\$}10.00$ again. Note the generalised first line: new shares = old shares × (shares per exercise ÷ rights per exercise).

</div>

<div data-diagram="rights-issue"></div>

*Drag the subscription price and see the ex-rights price and the value of a right adjust; the shareholder's total wealth (shares plus rights) stays constant.*

## The price reaction to an SEO announcement (critical thinking Q11)

On average the share price **falls** when an SEO is announced, by **about 1.5%** on the announcement day in the book's own chart (Figure 14.9, all US SEOs 2004–2007), after which it stays roughly flat; the book also notes that the price is typically *rising* in the weeks before the announcement, because managers do not like to issue stock when its price has been falling. The value lost can be a significant fraction of the new money raised. (The slides say markets "often react negatively, interpreting them as signals of overvaluation".) The explanation is **adverse selection**, the "lemons problem": the book's used-car dealer who offers a nice-looking sports car for \$5,000 below the usual price makes you suspect a lemon, because he knows more about the car than you do; so when quality is hard to judge, the average quality of what is offered for sale is low. Likewise, managers who look after existing shareholders will sell new shares only when they believe the price is fair *or too high*. Investors know this, so the decision to sell is itself bad news, and the price drops. This is also why a firm's cost of an SEO includes the price fall on the shares it already has, and why the problem-21 style question asks you to recompute after a 2% drop.

<div class="warn">

**How big is the drop?** The course book's figure is **about 1.5%** (Figure 14.9); empirical studies put it anywhere up to about 3%, and the newer *Corporate Finance* text quotes no percentage at all, saying only that the price falls on average. Give "about 1.5%, a few percent" if asked. The book adds two puzzles: a rights issue removes the motive for the price fall (a firm gains nothing by issuing overvalued shares *to its own shareholders*), so it is unclear why US companies do not use more rights issues; and, as after IPOs, firms underperform after an SEO, which suggests the announcement drop is not large enough. (The newer text's explanation for the post-issue underperformance: the issuing firm is about to exercise growth options, which lowers its risk and so its expected return.)

</div>

<div class="memo">

**"An issue announcement is a bad-news signal."** The price falls, by about 1.5% in the book's figure, when an SEO is announced (adverse selection: managers issue when they think the stock is overvalued). A rights offer protects existing shareholders from being diluted by the discount.

</div>

<div class="tip">

**Exam habit.** Rights-issue arithmetic has three numbers you can get from any two: old shares, rights per new share, new shares. Write "new shares = old shares ÷ rights needed" first, then multiply by the subscription price. If the question also gives a market price, compute the ex-rights price with the per-share form $(n P_{\text{cum}} + S)/(n+1)$ and check that a shareholder's wealth is unchanged.

</div>

<div class="warn">

**Common mistake.** Multiplying the number of *rights* (equal to the old shares) by the subscription price. The money raised comes from the *new* shares only, and new shares = old shares ÷ rights needed per share. In mock Q8 the distractors come from dividing by the wrong number: $28 \times 30\text{M}/5 = \text{\$}168$ million (option B) or $28 \times 30\text{M}/8 = \text{\$}105$ million (option A). Only "÷ 4" is right.

</div>

<div class="recall">

Close the page and answer on paper:

1. Who gets the cash from primary shares, and from secondary shares?
2. A firm needs \$38 million net at an offer price of \$40 with a 5% fee. How many shares must it sell?
3. 20 million shares at \$45; five rights buy one new share at \$39. Money raised, ex-rights price, value of a right?
4. What advantage does a rights offer have over a cash offer? And the cash offer over the rights offer?
5. Why does the share price fall on an SEO announcement? Name the effect.

<details class="solution"><summary>Show answers</summary>

1. Primary pays the company; secondary pays the seller.
2. 38,000,000 ÷ (40 × 0.95) = 38,000,000 ÷ 38 = 1,000,000 shares.
3. New shares 20M ÷ 5 = 4M; raised 4M × 39 = \$156M; P_ex = (5 × 45 + 39)/6 = 264/6 = \$44.00; right = (45 − 39)/6 = \$1.00.
4. Rights offer: lower cost and protects existing shareholders from underpricing. Cash offer: the underwriter takes a larger role and so credibly certifies the issue's quality.
5. Adverse selection (the lemons problem): managers sell when the stock is fairly valued or overvalued, so investors read the announcement as bad news; the price falls by about 1.5% on announcement in the book's chart (a few percent in the wider literature).

</details>

</div>

<div class="tip">

**In the book:** §14.4 SEO Process (cash and rights offers, Example 14.4), pp. 449–451 (PDF 478–480), **Must read**; §14.4 SEO Price Reaction and SEO Costs, pp. 451–452 (PDF 480–481), **Must read**. Full reading plan: [Read in the book](/chapters/ch14-raising-equity-capital/read-in-the-book).

</div>
