# Chapter 14 formula and vocabulary sheet

The official exam formula sheet lists the heading "Raising Equity Capital & Long-term Debt Financing" but gives **no equity formulas** under it. Everything below must come from memory. The good news: there is nothing harder than multiplying and dividing, and every formula has a hook in the last column.

*Study tip: cover the first column, read only the hook, and write the formula; then cover the hook and recite it from the formula. Three passes and the table is yours.*

## Formulas

### Private funding rounds

| Formula | Symbols | How to remember it |
|---|---|---|
| $\text{Price per share} = \dfrac{\text{Amount invested}}{\text{New shares issued}}$ | the price of this round | "What the VC pays, over what the VC gets" |
| $\text{Pre-money valuation} = \text{Old shares} \times \text{Price}$ | old shares = all shares existing before the round | The company *before* the cheque, at today's price |
| $\text{Post-money valuation} = \text{Pre-money} + \text{Amount invested} = (\text{Old} + \text{New shares}) \times \text{Price}$ | two ways; use one to check the other | **"Post = Pre + New"**; shares route and money route must agree |
| $\text{Post-money valuation} = \dfrac{\text{Amount invested}}{\text{Fraction of firm sold}}$ | the slides' "implied valuation" (Facebook) | "New investor's slice = New money ÷ Post", turned around |
| $\text{Ownership}_i = \dfrac{\text{Shares}_i}{\text{Total shares after round}}$ | denominator is *after* the round | "Denominator = shares AFTER the round" (mock Q7 trap) |
| $\text{Value of stake}_i = \text{Shares}_i \times \text{Price of latest round}$ | original cost is irrelevant | "The latest price prices every share" |
| $\text{Dilution} = \text{Ownership before} - \text{Ownership after}$ | compare offers by dilution per \$ raised, or by post-money | Founders are diluted every round; higher price, less dilution |
| $\text{Total shares needed} = \dfrac{\text{Your shares}}{\text{Target ownership}}$ | working backwards from a target % | "Target % → total shares first" |

### IPO proceeds, spread and underpricing

| Formula | Symbols | How to remember it |
|---|---|---|
| $\text{Gross proceeds} = P_{\text{offer}} \times Q$ | $Q$ = shares sold in the offering | Price × quantity, before anyone takes a cut |
| $\text{Spread (money)} = s \times P_{\text{offer}} \times Q$ | $s$ = underwriting spread as a decimal (typically 0.07 for an IPO, about 0.05 for an SEO) | The "7" of "7, 15, 180": the underwriter's slice of the gross |
| $\text{Net proceeds} = P_{\text{offer}} \times Q \times (1 - s)$ | what the issuer actually receives | "× 0.93": what is left after the 7% |
| $\text{Net price per share} = P_{\text{offer}} \times (1 - s)$ | use to compare underwriter offers | "Net price, not headline" |
| $\text{Shares to sell for a net target } T = \dfrac{T}{P_{\text{offer}} (1 - s)}$ | round *up* to whole shares | Net-proceeds formula turned around; a price drop means more shares |
| $\text{Underpricing} = \dfrac{P_{\text{close}} - P_{\text{offer}}}{P_{\text{offer}}}$ | $P_{\text{close}}$ = first-day closing price; divide by the offer price | The pop as a return to the IPO buyer: divide by what she *paid* (the offer) |
| $\text{Money left on the table} = (P_{\text{close}} - P_{\text{offer}}) \times Q$ | $Q$ = shares sold in the IPO | **"Pop × shares = the gift"** |
| $\text{Total cost of IPO} \approx \text{Spread} + \text{Money left on the table}$ | plus legal/accounting fees if given | Invoice cost + hidden cost |
| $\text{IPO price by comparables} = \dfrac{\text{P/E}_{\text{comparables}} \times \text{Earnings}}{\text{Shares after IPO}}$ | shares after = existing + new shares | P/E × E = equity value; spread it over *all* shares after the IPO |
| Auction IPO price = highest price at which cumulative demand $\geq$ shares offered | accumulate demand from the highest bid down | "Ask the crowd": walk down the bids until the pile is big enough |

### Rights issues

| Formula | Symbols | How to remember it |
|---|---|---|
| $\text{New shares} = \dfrac{N_{\text{old}}}{n}$ | $N_{\text{old}}$ = existing shares (one right each); $n$ = rights needed per new share | **"Old ÷ n = New"** |
| $\text{Money raised} = \text{New shares} \times S$ | $S$ = subscription price | **"New × S = Cash"**; never rights × price |
| $P_{\text{ex}} = \dfrac{N_{\text{old}} P_{\text{cum}} + \text{Money raised}}{N_{\text{old}} + \text{New shares}} = \dfrac{n P_{\text{cum}} + S}{n+1}$ | $P_{\text{cum}}$ = share price before (cum-rights); $P_{\text{ex}}$ = price after (ex-rights) | "n old shares + one cheque = n + 1 shares at the ex price" |
| $\text{Value of one right} = P_{\text{cum}} - P_{\text{ex}} = \dfrac{P_{\text{cum}} - S}{n+1}$ | zero if $S = P_{\text{cum}}$ | The discount, shared over n + 1 shares |
| Wealth check: $n P_{\text{cum}} + S = (n+1) P_{\text{ex}}$ | the shareholder is not made worse off | "A rights offer protects existing shareholders": the discount comes back as the right's value |

## Vocabulary

**Sources of private equity** ("A VC PIC": Angels, Venture Capital firms, Private equity firms, Institutional investors, Corporate investors)

- **Angel investor**: individual investor who buys equity in a small private firm with personal funds; often a friend or acquaintance of the founder and the first outside money; takes a sizable stake and may bring expertise. (The course book lists four sources, angels, VC firms, institutional and corporate investors; private equity firms are the newer text's fifth.)
- **Venture capital (VC) firm**: limited partnership that specialises in raising money to invest in the private equity of young firms; the general partners (venture capitalists) run it, take about a third of the board seats and charge about 20% of positive returns plus a management fee of about 2%; the limited partners are typically institutional investors such as pension funds.
- **Private equity firm**: like a VC fund but invests in existing private firms or buys public firms and takes them private, often using debt (leveraged buyout, LBO).
- **Institutional investor**: pension fund, insurance company, endowment or foundation; invests directly or as a limited partner in VC funds.
- **Corporate investor** (corporate partner, strategic partner, strategic investor): an operating company buying a stake in a younger firm for strategic as well as financial reasons.
- **Limited partner / general partner**: passive investors in a VC fund / the managers who run it.
- **Convertible preferred stock**: the security private firms usually sell to outside investors; preferred (liquidation priority, typically no dividend in young firms) with an option to convert into common stock later ("preferred now, common later").
- **Exit strategy**: how early investors realise their return: acquisition or IPO ("IPO or be bought").

**Funding rounds**

- **Funding round / Series A, B, C**: successive sales of new preferred shares, each at its own price.
- **Pre-money valuation**: firm value before the new money, at the round's price. **Post-money valuation**: after the new money ("Post = Pre + New").
- **Dilution**: the fall in an existing holder's ownership percentage when new shares are issued.

**The IPO** ("File, Herring, Road show, Book, Price, Pop")

- **Initial public offering (IPO)**: the first sale of a company's shares to the public.
- **Underwriter**: investment bank that manages the offering and designs its structure. **Lead underwriter**: the bank in charge. **Syndicate**: the group of banks that help market and sell the issue.
- **Registration statement** (US: S-1): legal filing with the regulator (SEC) containing financial and other information. **Preliminary prospectus / red herring**: the version circulated before pricing. **Final prospectus**: after approval, with the final price and share count.
- **Road show**: management and underwriters present the firm to large (mostly institutional) investors. **Book building**: collecting their non-binding indications of how many shares they want and at what price, used to set the offer price.
- **Offer price**: the price at which IPO shares are sold. **Price range**: the preliminary range in the red herring.
- **Primary offering**: new shares sold to raise new capital for the firm. **Secondary offering**: existing shares sold by current shareholders ("Primary pays the company, Secondary pays the seller").
- **Primary market / secondary market** (standard term; may not be on the slides): the market for *new* securities sold by the issuer (every IPO and SEO) versus the market where investors trade *existing* securities among themselves (stock exchanges); only primary-market sales bring cash to the firm.
- **Best-efforts IPO**: underwriter tries to sell at the best price but does not guarantee the sale; often all-or-none; small deals ("try your best").
- **Firm commitment IPO**: underwriter guarantees the sale, buying the whole issue at a small discount and reselling at the offer price; bears the risk of unsold shares; the most common type ("fixed buyer").
- **Auction IPO**: investors bid price and quantity; offer price is the highest price at which the whole issue can be sold ("ask the crowd").
- **Spread** (underwriting spread, gross spread): the fee the company pays its underwriters, a percentage of the issue price; the underwriter buys at the offer price minus the spread; about 7% for US IPOs (about half that internationally), about 5% for SEOs.
- **Flotation costs** (standard term; may not be on the slides): all the costs of issuing securities, the spread plus legal, accounting and registration fees.
- **Over-allotment allocation / greenshoe provision**: underwriter's option to sell up to 15% more shares at the offer price; used for price support.
- **Lock-up**: period (usually 180 days) after the IPO during which insiders may not sell. (Together: "7, 15, 180".)
- **Underpricing**: offer price below the first-day closing price; measured as the first-day return. **Money left on the table**: the extra proceeds forgone ("Pop × shares = the gift").
- **Why IPOs are underpriced (the book's reason)**: the underwriter bears the firm-commitment risk, shares priced low are easier to sell, so underwriters use book-building information to underprice deliberately. **Winner's curse** (slides / newer text): uninformed investors receive full allocations of the bad IPOs and small allocations of the good ones; IPOs must be underpriced on average to keep them bidding ("If you got all the shares you asked for, you probably didn't want them").
- **IPO puzzles** ("POP, WAVES, FEE, FADE"): (1) underpricing, (2) cyclicality / hot and cold markets, (3) high cost (7% spread), (4) long-run underperformance (3–5 years).
- **Direct listing** (slides / newer text; not in the course book's chapter): listing existing shares without underwriters or new capital (Spotify 2018).
- **SPAC** (special purpose acquisition company; slides / newer text): a shell company created solely to find a private target and take it public by merging with it, at a negotiated valuation. A **reverse merger** (standard term; may not be on the slides) is the general name for going public by merging into an already-listed company.

**Seasoned equity offerings**

- **Seasoned equity offering (SEO)** / follow-on offering: sale of additional shares by an already-public company.
- **Shelf registration** (standard term; may not be on the slides): US SEC Rule 415 filing that registers new shares once and lets the firm sell them over the following two years whenever conditions suit.
- **Cash offer**: SEO sold to investors at large through an underwriter. **Rights offer**: SEO sold only to existing shareholders via rights.
- **Right**: entitlement to buy one new share for every $n$ rights held at the subscription price. **Subscription price**: the price paid per new share in a rights issue. **Cum-rights / ex-rights price**: share price before / after the rights are detached.
- **Adverse selection / lemons problem**: when quality is hard to judge, the average quality of what is offered for sale is low (the used-car "lemon"); because managers sell shares only when the price is fair or too high, investors read an SEO announcement as bad news and the price falls (about 1.5% on the announcement day in the book's Figure 14.9; "an issue announcement is a bad-news signal").
- **Tombstone**: the newspaper advertisement in which the underwriters announce an offering; purely ceremonial today.

**Terms from the authors' newer *Corporate Finance* text (not in the course book or the slides; recognition only)**

- **Liquidation preference**: minimum amount (typically 1–3× the investment) paid to a series of preferred stock before common holders get anything in a sale or liquidation. **Participation rights**: the preferred holder takes the preference *and* shares as if converted. **Anti-dilution protection**: in a **down round** (priced below the previous round) earlier investors' conversion price is lowered. **Pari passu**: equal priority.
- **Carried interest**: the general partners' share of a fund's profits (usually 20%). **SAFE / convertible note**: angel security that converts into the first priced round at a discount.
- **Winner's curse**: an investor who gets a full allocation has probably bid for a deal nobody else wanted; applied to IPOs it explains why uninformed investors need average underpricing to keep bidding. (The course book's explanation of underpricing is simpler: underwriters underprice to cut their firm-commitment risk.)

## Ten things to be able to say from memory

1. The sources of equity for a private company are angel investors, venture capital firms, private equity firms, institutional investors and corporate investors ("A VC PIC"); family investors and banks are not on the list.
2. Outside investors in a start-up receive convertible preferred stock: priority in liquidation now, an option to convert into common stock later, usually no dividend.
3. Post-money valuation = pre-money valuation + new money = (old + new shares) × the round's price; the new investor owns new money ÷ post-money.
4. Every ownership percentage uses the shares *after* the round as the denominator, and every valuation uses the *latest* round's price; what anyone paid earlier is irrelevant.
5. Going public brings liquidity and access to capital; it costs control (dispersed owners cannot monitor managers) and compliance (disclosure, reporting, about 7% in fees).
6. A primary offering sells new shares and the cash goes to the company; a secondary offering sells existing shares and the cash goes to the seller.
7. In a firm commitment the underwriter buys the whole issue at the offer price minus the spread and resells it, bearing the risk; in a best-efforts deal it only tries, and the firm bears the risk; in an auction the offer price is the highest price at which all the shares can be sold.
8. Underpricing = (first-day close − offer price) ÷ offer price; money left on the table = (close − offer) × shares sold; net proceeds = offer price × shares × (1 − spread).
9. The four IPO puzzles are underpricing, cyclicality, high cost and long-run underperformance; underpricing exists because underwriters bearing firm-commitment risk deliberately price low (the book), and because of the winner's curse: uninformed investors get full allocations only in bad deals, so IPOs must be underpriced on average to keep them bidding.
10. A rights issue raises (old shares ÷ rights per new share) × subscription price; the ex-rights price is (n × P_cum + S) ÷ (n + 1) and the holder loses nothing. A cash offer's advantage is the underwriter's certification; an SEO announcement lowers the price (about 1.5% in the book's chart) because of adverse selection.

<div class="tip">

**In the book:** Key Points and Equations and Key Terms, pp. 453–454 (PDF 482–483), **Should read**. Full reading plan: [Read in the book](/chapters/ch14-raising-equity-capital/read-in-the-book).

</div>
