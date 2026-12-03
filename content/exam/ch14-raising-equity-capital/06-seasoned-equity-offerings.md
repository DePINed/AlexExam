# Raising more equity later: the seasoned equity offering

A firm's need for outside capital rarely ends at the IPO. When a listed company sells additional shares it is a **seasoned equity offering (SEO)**, also called a follow-on offering. The mechanics resemble an IPO (underwriters, prospectus, a spread of roughly 5%), but with one big difference: the shares already have a market price, so there is no price-discovery problem. Instead the question becomes *how* to sell, and *what the announcement does to the price*.

## Primary and secondary shares again

Just as in an IPO, an SEO can include **primary shares** (new shares; the money goes to the company) and **secondary shares** (existing shares sold by, for example, the VCs who are finally exiting; the money goes to them). The underwriting fee is charged on both.

<div class="key">

**Worked example 1 (solution-manual problem 19).** A firm sells 13 million new shares at \$56 with a 9% underwriting fee. Net to the firm $= 56 \times 13{,}000{,}000 \times 0.91 = \$662{,}480{,}000$.

</div>

<div class="key">

**Worked example 2 (solution-manual problem 20).** Metropolitan sells 5 million primary shares and its venture capitalists sell 5 million secondary shares, all at \$42.50, with a 5.2% underwriting fee.

*Firm's gross:* $42.50 \times 5\text{M} = \$212.5$ million; *net:* $212.5 \times (1 - 0.052) = \$201.45$ million.

*VCs' net:* also $\$201.45$ million. *Whole deal:* $42.50 \times 10\text{M} \times 0.948 = \$402.9$ million.

*If the price falls 2.4% on the announcement* the offer price becomes $42.50 \times 0.976 = \$41.48$, and the firm nets $41.48 \times 5\text{M} \times 0.948 = \$196{,}615{,}200$.

</div>

## How many shares to sell to raise a target amount

Turn the net-proceeds formula around:

$$
\text{Shares to sell} = \frac{\text{Net amount needed}}{\text{Offer price} \times (1 - \text{Spread \%})}
$$

<div class="key">

**Worked example 3 (solution-manual problem 21).** A firm with 10 million shares at \$50 needs \$100 million *net*; the underwriter charges 5%.

*Shares:* $100{,}000{,}000 / (0.95 \times 50) = 2{,}105{,}263$.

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

## Rights-issue mechanics

Suppose a firm has $N_{\text{old}}$ shares trading at the **cum-rights price** $P_{\text{cum}}$ (the price while the right is still attached). It gives one right per share and requires $n$ rights plus the **subscription price** $S$ to buy one new share.

$$
\text{New shares} = \frac{N_{\text{old}}}{n} \qquad \text{Money raised} = \text{New shares} \times S
$$

After the issue, the firm's equity is worth the old equity plus the new cash, spread over more shares. The price settles at the **ex-rights price**:

$$
P_{\text{ex}} = \frac{N_{\text{old}} \times P_{\text{cum}} + \text{Money raised}}{N_{\text{old}} + \text{New shares}} = \frac{n \times P_{\text{cum}} + S}{n + 1}
$$

The second form is the per-share version: a holder of $n$ shares worth $n \times P_{\text{cum}}$ pays $S$ and ends up with $n+1$ shares. The fall from $P_{\text{cum}}$ to $P_{\text{ex}}$ is not a loss; it is compensated by the right's value:

$$
\text{Value of one right} = P_{\text{cum}} - P_{\text{ex}} = \frac{P_{\text{cum}} - S}{n + 1}
$$

<div class="key">

**Worked example 4 (mock Q8 and Q13).** Valiant Industries has 30 million shares at \$28. Every share gets one right; four rights buy one new share at \$28.

*New shares:* $30{,}000{,}000 / 4 = 7{,}500{,}000$. *Money raised:* $7{,}500{,}000 \times 28 = \$210{,}000{,}000$ (answer C).

*Ex-rights price:* $(4 \times 28 + 28)/5 = \$28.00$. Because the subscription price equals the market price, the share price does not move and a right is worth $(28 - 28)/5 = \$0$.

</div>

<div class="key">

**Worked example 5: a discounted rights issue (solution-manual problem 22, extended).** A firm has 11 million shares trading at \$50. It gives one right per share; five rights buy one new share at \$42.

*New shares:* $11{,}000{,}000 / 5 = 2{,}200{,}000$. *Money raised:* $2{,}200{,}000 \times 42 = \$92{,}400{,}000$.

*Ex-rights price:* $(11\text{M} \times 50 + 92.4\text{M}) / 13.2\text{M} = 642.4 / 13.2 = \$48.6667$. Per-share check: $(5 \times 50 + 42)/6 = 292/6 = \$48.6667$ ✓.

*Value of a right:* $50 - 48.6667 = \$1.3333$, or $(50 - 42)/6 = \$1.3333$ ✓.

*Is the shareholder worse off?* Before: 5 shares $\times$ \$50 $= \$250$. She pays \$42 and holds 6 shares $\times$ \$48.6667 $= \$292 = 250 + 42$. No wealth lost. If she does not want to invest, she can sell her 5 rights for $5 \times 1.3333 = \$6.67$ and keep 5 shares worth $5 \times 48.6667 = \$243.33$; total $\$250$ again. That is what "a rights offer protects existing shareholders from underpricing" means: the discount flows to them, not to outsiders.

</div>

<div data-diagram="rights-issue"></div>

*Drag the subscription price and see the ex-rights price and the value of a right adjust; the shareholder's total wealth (shares plus rights) stays constant.*

## The price reaction to an SEO announcement (critical thinking Q11)

On average the share price **falls by about 1.5%** when an SEO is announced (the slides say markets "often react negatively, interpreting them as signals of overvaluation"). The explanation is **adverse selection**, the "lemons problem": managers who look after existing shareholders will sell new shares only when they believe the price is fair *or too high*. Investors know this, so the decision to sell is itself bad news, and the price drops. This is also why a firm's cost of an SEO includes the price fall on the shares it already has, and why the problem-21 style question asks you to recompute after a 2% drop.

<div class="tip">

**Exam habit.** Rights-issue arithmetic has three numbers you can get from any two: old shares, rights per new share, new shares. Write "new shares = old shares ÷ rights needed" first, then multiply by the subscription price. If the question also gives a market price, compute the ex-rights price with the per-share form $(n P_{\text{cum}} + S)/(n+1)$ and check that a shareholder's wealth is unchanged.

</div>

<div class="warn">

**Common mistake.** Multiplying the number of *rights* (equal to the old shares) by the subscription price. The money raised comes from the *new* shares only, and new shares = old shares ÷ rights needed per share. In mock Q8 the distractors come from dividing by the wrong number: $28 \times 30\text{M}/5 = \$168$ million (option B) or $28 \times 30\text{M}/8 = \$105$ million (option A). Only "÷ 4" is right.

</div>
