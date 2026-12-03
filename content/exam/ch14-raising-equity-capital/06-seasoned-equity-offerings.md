# Raising more equity later: the seasoned equity offering

A firm's need for outside capital rarely ends at the IPO. When a listed company sells additional shares it is a **seasoned equity offering (SEO)**, also called a follow-on offering. The mechanics resemble an IPO (underwriters, prospectus, a spread of roughly 5%), but with one big difference: the shares already have a market price, so there is no price-discovery problem. Instead the question becomes *how* to sell, and *what the announcement does to the price*. One piece of SEO paperwork worth a name (standard term; may not be on the slides): in the US a listed firm can file a **shelf registration** (SEC Rule 415), registering the new shares once and then "keeping them on the shelf" for up to two years, to be sold whenever market conditions are good, without a fresh registration each time.

This lesson has two pairs of words to keep apart. Toggle both switches in this diagram and watch where the cash arrow ends up in each case.

<div data-diagram="seo-types"></div>

*Primary versus secondary decides who receives the cash (the company or the selling insider); cash offer versus rights offer decides who may buy the new shares (anyone, or only existing holders in proportion to what they own).*

## Primary and secondary shares again

Just as in an IPO, an SEO can include **primary shares** (new shares; the money goes to the company) and **secondary shares** (existing shares sold by, for example, the VCs who are finally exiting; the money goes to them). The underwriting fee is charged on both.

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
| Advantages | The underwriter credibly certifies the issue's quality to outside investors | **Lower cost** (little or no underwriting) and **protects existing shareholders from underpricing**: if the new shares are cheap, existing holders are the ones who get the bargain |
| Where common | United States (most SEOs) | Historically Europe and the UK |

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

<div data-diagram="rights-issue"></div>

*Drag the subscription price and see the ex-rights price and the value of a right adjust; the shareholder's total wealth (shares plus rights) stays constant.*

## The price reaction to an SEO announcement (critical thinking Q11)

On average the share price **falls** when an SEO is announced, by a few percent in US studies (about 1.5% to 3%, depending on the study) (the slides say markets "often react negatively, interpreting them as signals of overvaluation"). The explanation is **adverse selection**, the "lemons problem": managers who look after existing shareholders will sell new shares only when they believe the price is fair *or too high*. Investors know this, so the decision to sell is itself bad news, and the price drops. This is also why a firm's cost of an SEO includes the price fall on the shares it already has, and why the problem-21 style question asks you to recompute after a 2% drop.

<div class="memo">

**"An issue announcement is a bad-news signal."** The price falls a few percent (about 1.5% to 3%) when an SEO is announced (adverse selection: managers issue when they think the stock is overvalued). A rights offer protects existing shareholders from being diluted by the discount.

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
4. Rights offer: lower cost and protects existing shareholders from underpricing. Cash offer: the underwriter credibly certifies the issue's quality.
5. Adverse selection (the lemons problem): managers sell when the stock is fairly valued or overvalued, so investors read the announcement as bad news; the price falls by a few percent (about 1.5% to 3%).

</details>

</div>
