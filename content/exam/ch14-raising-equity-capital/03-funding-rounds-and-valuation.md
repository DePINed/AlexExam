# Funding rounds: pre-money, post-money and dilution

This is the calculation heart of the chapter. Every private funding round boils down to one price and three counts of shares.

## The vocabulary

- **Funding round**: one occasion on which the firm sells new shares to investors. Rounds are labelled by the class of preferred stock issued: Series A, Series B, Series C, and so on.
- **Old shares**: shares that already exist before the round (founder's shares plus earlier investors' shares).
- **New shares**: shares created and sold in this round.
- **Share price of the round** (implied price): what the new investor pays per new share.
- **Pre-money valuation**: what the company is worth *before* the new money arrives, at this round's price.
- **Post-money valuation**: what the company is worth *after* the new money arrives.

## The formulas (as written on the slides)

$$
\text{Share price} = \frac{\text{Amount invested}}{\text{New shares issued}}
$$

$$
\text{Pre-money valuation} = \text{Old shares} \times \text{Share price}
$$

$$
\text{Post-money valuation} = \text{Pre-money valuation} + \text{Amount invested} = (\text{Old shares} + \text{New shares}) \times \text{Share price}
$$

$$
\text{Ownership of investor } i = \frac{\text{Shares held by } i}{\text{Total shares after the round}}
$$

$$
\text{Value of a stake} = \text{Shares held} \times \text{Share price of the latest round}
$$

A useful shortcut that follows directly from these: **the fraction of the company the new investor buys = Amount invested ÷ Post-money valuation**, so

$$
\text{Post-money valuation} = \frac{\text{Amount invested}}{\text{Fraction of the firm sold}}
$$

This is the "implied valuation" the slides compute for Facebook.

<div class="memo">

**"Post = Pre + New."** Post-money valuation = pre-money valuation + new money. "New investor's slice = New money ÷ Post." Price per share = pre-money ÷ existing shares = new money ÷ new shares. Founders are diluted every round.

</div>

Now move the two sliders in this diagram and watch the right-hand side: the post-money total, the price per share, and the new investor's slice.

<div data-diagram="dilution"></div>

*The pre-money valuation is what the founders' company is worth before the cheque; the cheque itself is the new slice, and the two together are the post-money valuation, whichever route (money or shares) you take to it.*

<div class="key">

**Worked example 1 (the slide problem).** You founded your firm two years ago, put in \$100,000 and received 1.5 million shares. Since then you sold 500,000 shares to angel investors. A venture capitalist now offers to invest \$6 million for 3 million newly issued shares.

*Step 1, price of the round:* $6{,}000{,}000 / 3{,}000{,}000 = \text{\$}2.00$ per share.

*Step 2, share counts:* old shares $= 1{,}500{,}000 + 500{,}000 = 2{,}000{,}000$; new shares $= 3{,}000{,}000$; total after $= 5{,}000{,}000$.

*Step 3, valuations:* pre-money $= 2{,}000{,}000 \times 2 = \text{\$}4{,}000{,}000$; post-money $= 5{,}000{,}000 \times 2 = \text{\$}10{,}000{,}000$ (check: $4\text{M} + 6\text{M} = 10\text{M}$ ✓).

*Step 4, ownership:* VC $= 3{,}000{,}000 / 5{,}000{,}000 = 60\%$; you $= 1{,}500{,}000 / 5{,}000{,}000 = 30\%$; angels $= 500{,}000 / 5{,}000{,}000 = 10\%$.

*Step 5, values:* your shares $= 1{,}500{,}000 \times 2 = \text{\$}3{,}000{,}000$; angels' shares $= 500{,}000 \times 2 = \text{\$}1{,}000{,}000$.

Notice that the \$100,000 you originally paid is irrelevant: value is always measured at the *latest* round's price.

</div>

<div class="key">

**The book's real round (RealNetworks, 1995; book example, may not be on the slides).** The founder held 13,713,439 Series A shares (bought for about \$1 million, roughly \$0.07 each). The first outside round, Series B, sold 2,686,567 new shares at \$0.67.

*Pre-money:* $13{,}713{,}439 \times 0.67 \approx \text{\$}9.2$ million. *Post-money:* $16{,}400{,}006 \times 0.67 \approx \text{\$}11.0$ million $= 9.2 + 1.8$ ✓. *Ownership:* founder 83.6%, Series B 16.4% ($= 1.8/11.0$).

The same company then raised Series C (\$1.96 a share, \$5.7M, venture capital), Series D (\$7.53, \$17.9M, venture capital) and Series E (\$8.99, \$30.0M, Microsoft as a corporate investor): the price per share and the amount raised both climb as the firm matures, and the investor type follows the lifecycle of lesson 02 (angels in B, VCs in C and D, a corporation in E).

</div>

<div class="memo">

**The latest price prices every share.** What anyone *paid* in an earlier round never enters a valuation. Pre-money, post-money and the value of each stake all use the price of the round you are looking at, applied to *all* shares, old and new. If a question tempts you with the founder's original \$100,000, ignore it.

</div>

*Study tip: redo worked example 1 on paper from the question text only, then compare line by line; every calculation question in this chapter is this example with different numbers.*

Now look at the founders' slice across several rounds:

<div data-diagram="funding-rounds"></div>

*Watch the founder's slice shrink as each round adds new shares; the price per share, not the founder's original cost, sets every valuation.*

## Dilution

Each round adds shares, so every existing holder's percentage falls. That fall is **dilution**:

$$
\text{Dilution} = \text{Old ownership \%} - \text{New ownership \%}
$$

Dilution is the price of growth. The higher the share price you negotiate, the fewer new shares you must issue for a given amount of money, and the less you are diluted. When comparing two offers, compare the *post-money valuation* (higher is better for you) or the *dilution per dollar raised* (lower is better).

<div class="key">

**Worked example 2 (Facebook, slide 11).** The slide shows Facebook's rounds. In 2004 an angel (Peter Thiel, in September 2004, says the book) put in \$500,000 for 10% of the firm; the Series B round in April 2006 raised \$27.5 million for 5%; Series C (2007–08) raised \$375 million for 2.5%. (The percentages and the later rounds are the slides' figures; the book confirms only the \$500,000 angel cheque.)

Implied (post-money) valuations: $500{,}000 / 0.10 = \text{\$}5$ million; $27{,}500{,}000 / 0.05 = \text{\$}550$ million; $375{,}000{,}000 / 0.025 = \text{\$}15$ billion. The founder's stake fell from 100% to 90% after the angel round and kept falling with each round, yet the *value* of that stake exploded because the price per share rose so fast. Dilution is not loss when the price rises more than the percentage falls.

</div>

<div class="warn">

**Slide typo.** Slide 11 prints the Series B line as "27,500,000 / 0.5 = 550,000,000". The arithmetic only works with 0.05 (a 5% stake): 27.5 million ÷ 0.05 = 550 million. Use 5%, and the \$550 million answer, in the exam.

</div>

<div class="key">

**Worked example 2b: comparing two VC offers (the book's problem 3; module-guide problem 3).** You own 100% of your start-up, 10 million shares. Offer 1: \$3 million for 1 million new shares. Offer 2: \$2 million for 500,000 new shares.

*Offer 1:* price $= 3{,}000{,}000 / 1{,}000{,}000 = \text{\$}3.00$; post-money $= 11{,}000{,}000 \times 3 = \text{\$}33$ million; your stake $= 10/11 = 90.91\%$, so dilution $= 9.09\%$; dilution per dollar $= 9.09\% / \text{\$}3\text{M} = 3.03\%$ per million raised.

*Offer 2:* price $= 2{,}000{,}000 / 500{,}000 = \text{\$}4.00$; post-money $= 10{,}500{,}000 \times 4 = \text{\$}42$ million; your stake $= 10/10.5 = 95.24\%$, dilution $= 4.76\%$; per dollar $= 4.76\% / \text{\$}2\text{M} = 2.38\%$ per million.

Offer 2 values the firm higher (\$4 a share) and costs you less ownership per dollar; offer 1 brings more cash. The difference in dilution is $9.09\% - 4.76\% = 4.33$ percentage points.

</div>

## Several rounds in a table

Exam questions often give a table of rounds (price and shares) and ask for the pre-money and post-money valuation of the *last* round and each investor's percentage. The rule: the pre- and post-money valuations of a round use *that round's* price for *all* shares, including shares issued cheaply in earlier rounds.

<div class="key">

**Worked example 3 (solution-manual problem 4).** You issued yourself 5,000,000 shares. Then:

| Round | Price | Shares issued |
|---|---|---|
| Series B | \$0.50 | 1,000,000 |
| Series C | \$2.00 | 500,000 |
| Series D | \$4.00 | 500,000 |

*Pre-money valuation of Series D:* shares before D $= 5{,}000{,}000 + 1{,}000{,}000 + 500{,}000 = 6{,}500{,}000$; pre-money $= 6{,}500{,}000 \times 4 = \text{\$}26{,}000{,}000$.

*Post-money valuation:* $7{,}000{,}000 \times 4 = \text{\$}28{,}000{,}000$ (check: $26\text{M} + 500{,}000 \times 4 = 26\text{M} + 2\text{M}$ ✓).

*Ownership after D:* you $5/7 = 71.43\%$; Series B $1/7 = 14.29\%$; Series C $0.5/7 = 7.14\%$; Series D $0.5/7 = 7.14\%$.

Series B paid only \$0.50 per share, yet each of their shares is now worth \$4.00: that is the return early investors are hoping for.

</div>

<div class="memo">

**Denominator = shares AFTER the round.** Every ownership percentage is "my shares ÷ (old + new)". The classic trap is to divide by the old total. In mock Q7, Simone's 300,000 shares go over 800,000 (300,000 + 100,000 + 400,000) = 38%, not over 400,000. Write the total *after* first, and box it.

</div>

## Working backwards from a target ownership

Sometimes the question fixes the *percentage* and asks for the shares or the price.

<div class="key">

**Worked example 4 (solution-manual problem 2).** You own all 12 million shares. A VC will invest \$1 million, and after the round you want to still own 62%. How many shares does the VC get, at what price, and what is the post-money valuation?

*Total shares after:* $12{,}000{,}000 / 0.62 = 19{,}354{,}839$ shares (rounded).

*VC's shares:* $19{,}354{,}839 - 12{,}000{,}000 = 7{,}354{,}839$ (that is 38% of the total ✓).

*Price:* $1{,}000{,}000 / 7{,}354{,}839 = \text{\$}0.13597 \approx \text{\$}0.1360$ per share.

*Post-money:* $19{,}354{,}839 \times 0.13597 = \text{\$}2{,}631{,}579$ (keep the unrounded price; with \$0.1360 you would get \$2,632,258, a rounding wobble). Shortcut: $\text{\$}1{,}000{,}000 / 0.38 = \text{\$}2{,}631{,}579$ ✓. Pre-money $= 2{,}631{,}579 - 1{,}000{,}000 = \text{\$}1{,}631{,}579$.

</div>

<div class="memo">

**Target % → total shares first.** When the question fixes your ownership *after* the round, the first line is always: total shares = your shares ÷ your target fraction. Then VC shares = total − yours, price = money ÷ VC shares, and post-money = money ÷ (1 − your fraction) as a check.

</div>

<div class="tip">

**Exam habit.** Always write the three share counts first (old, new, total) and the round price second. Every other number is one multiplication or one division away. Check your post-money two ways: *total shares × price* and *pre-money + money invested*. If they differ you have mixed up old and new shares.

</div>

<div class="recall">

Close the page and answer on paper:

1. Write the post-money formula two ways.
2. A VC pays \$3 million for 1 million new shares; 4 million shares existed before. Price, pre-money, post-money, VC's percentage?
3. Why is the founder's original purchase price irrelevant to the valuation?
4. Name the trap in an ownership-percentage question.
5. You own 6 million shares and must still own 75% after a \$1.5 million round. First line on paper?

<details class="solution"><summary>Show answers</summary>

1. Post = Pre + New money; Post = (Old + New shares) × Price. (Also: Post = New money ÷ fraction sold.)
2. Price \$3.00; pre-money 4M × 3 = \$12M; post-money 5M × 3 = \$15M (= 12 + 3 ✓); VC owns 1/5 = 20% (= 3/15 ✓).
3. Every share is valued at the *latest* round's price; what was paid earlier does not change what the shares are worth now.
4. Dividing by the shares *before* the round. The denominator is old + new shares.
5. Total shares after = 6,000,000 ÷ 0.75 = 8,000,000, so the VC gets 2,000,000 shares at \$0.75; post-money = 8M × 0.75 = \$6M (= 1.5M ÷ 0.25 ✓).

</details>

</div>

<div class="tip">

**In the book:** §14.1 Securities and Valuation (pre- and post-money valuation, Example 14.1), pp. 432–434 (PDF 461–463), **Must read**; Problems 1–6, pp. 454–455 (PDF 483–484), **Should read**. Full reading plan: [Read in the book](/chapters/ch14-raising-equity-capital/read-in-the-book).

</div>
