# Diversification: common risk, independent risk, and which one gets paid

## Two kinds of risk

Every risk a stock carries belongs to one of two families. The book, the slides and the mock exam use several names for each; learn them all, because the exam switches between them.

| Family 1: cannot be diversified away | Family 2: can be diversified away |
|---|---|
| **Common risk** | **Independent risk** |
| **Systematic risk** | **Unsystematic risk** |
| **Market risk** | **Firm-specific (idiosyncratic, unique, specific) risk** |
| **Undiversifiable risk** | **Diversifiable risk** (also "residual risk") |
| Caused by market-wide, macroeconomic events that hit all firms at once: interest-rate changes, inflation, recessions, geopolitical shocks (slide 21). | Caused by events specific to one firm or industry: a product launch, a lawsuit, a strike, a management decision, a failed drug trial, a fire (slide 22). |
| Perfectly correlated across firms. | Uncorrelated across firms and uncorrelated with the market. |
| Measured by **beta** (Chapter 12). | Measured by nothing useful: it averages out. |

Look at the two kinds of news below and watch which stocks move when each arrives.

<div data-diagram="news-and-returns"></div>

*Market-wide news (a rate change, a recession) moves every stock in the same direction at once: common risk. Firm-specific news (a recall, a lawsuit) moves one stock and leaves the rest alone: independent risk.*

**Diversification** is the reduction of risk by holding many assets in a portfolio. It eliminates independent risk but leaves common risk untouched (critical-thinking question 7).

<div class="warn">

**Slides versus book on beta.** Slide 19 says "beta > 1 indicates higher volatility; < 1 lower volatility". The textbook is stricter: beta measures a stock's *sensitivity to the market* (its systematic risk), not its total volatility, and a stock can be very volatile with a low beta. For an exam question written from the slides, read "beta > 1" as "moves more than the market"; in a written answer, say "more systematic risk".

</div>

## Why averaging kills independent risk but not common risk

Think of an insurance company. Theft of one house is independent of theft of another, so if it insures 100,000 houses the fraction stolen each year is very predictable. An earthquake hits all the houses in a city at once, so insuring 100,000 houses in one city gives no such predictability. Theft is independent risk; earthquake is common risk.

Look at the two rows of houses below and compare how predictable the total claims are in each case.

<div data-diagram="insurance-risk"></div>

*100 houses: theft claims arrive independently, so the total is steady year after year; an earthquake hits every house in the same year, so the total is all or nothing. Averaging tames the first and does nothing to the second.*

<div class="memo">

**"Earthquake versus theft."** Earthquake risk hits every house at once (common risk, stays); theft risk hits houses independently (independent risk, averages out). Common = systematic = market = undiversifiable. Firm-specific = independent = idiosyncratic = unique = diversifiable.

</div>

The maths behind "very predictable" is the $\sqrt{N}$ rule from lesson 05. If $N$ risks are **independent** and identical, each with standard deviation $\mathrm{SD}$, the standard deviation of their **average** is

$$
\mathrm{SD}(\text{average of } N \text{ independent risks}) = \frac{\mathrm{SD}}{\sqrt{N}}
$$

If instead the $N$ risks are **perfectly common** (they all move together), averaging them changes nothing: the average has the same standard deviation as each one.

<div class="memo">

**"Ten stocks, a third of the risk."** With n independent equal risks, portfolio volatility = σ/√n (√10 ≈ 3.2). Four stocks halve it, 100 stocks cut it to a tenth, and if the risks are common instead of independent the σ does not move at all.

</div>

Look at the curve below and find the level it flattens out at.

<div data-diagram="diversification"></div>

*Portfolio volatility as you add stocks. The firm-specific part falls like $1/\sqrt{N}$; the curve flattens onto the floor of systematic risk, which no number of stocks removes.*

## The type S and type I firms example (book Section 11.4, mock exam question 19/32)

Imagine an economy with two kinds of firms.

- **Type S** firms are affected only by the **S**ystematic, common risk. They all move together: in a strong economy every type S firm does well, in a weak economy every one does badly.
- **Type I** firms are affected only by **I**ndependent, firm-specific risk. What happens to one tells you nothing about another.

Both types have the same distribution: 70% probability of a +20% return and 30% probability of a −30% return. From lesson 04: $E[R] = 5\%$ and $\mathrm{SD}(R) = 22.91\%$ for a single firm of either type.

<div class="key">

**Worked example.** What is the volatility of an equally weighted portfolio of 20 firms?

**20 type S firms.** They all have the same return in every state of the world, so the portfolio return is +20% with probability 0.7 and −30% with probability 0.3: identical to one firm. $\mathrm{SD} = 22.91\%$. No diversification happens at all. (Mock answer: B.)

**20 type I firms.** The returns are independent, so

$$
\mathrm{SD}(R_P) = \frac{22.91\%}{\sqrt{20}} = \frac{22.91\%}{4.472} = 5.12\%
$$

The expected return is still 5% (averaging does not change the mean), but the volatility has dropped by more than three-quarters. With 100 type I firms it would be $22.91\%/10 = 2.29\%$; with 1,000 firms, 0.72%; the portfolio becomes nearly risk-free.

The book's own numbers (50% chance of +40%, 50% chance of −20%) give $E[R] = 10\%$ and $\mathrm{SD} = 30\%$ per firm, so 10 type I firms have volatility $30\%/\sqrt{10} = 9.49\%$, 20 firms 6.71%, 100 firms 3%, 1,000 firms 0.95%. Same lesson.

</div>

<div class="memo">

**"S stays, I shrinks; the mean never moves."** A portfolio of type S firms keeps the single-firm volatility (22.91% stays 22.91%); a portfolio of N type I firms divides it by √N (22.91%/√20 = 5.12%). Both portfolios keep the expected return of 5%: diversification changes the spread, never the centre.

</div>

Real firms are a mix: part of their return is driven by the economy (type S behaviour) and part by firm-specific news (type I behaviour). Putting many of them in a portfolio averages away the type I part and leaves the type S part. That is why the diversification curve flattens instead of going to zero, and why the S&P 500 (500 stocks) still has a volatility of 19.7%: that remaining 19.7% is the economy's common risk.

## Two banks (critical-thinking question 6 / book problem 23)

Bank A lends \$1 million each to 100 different borrowers; Bank B lends \$100 million to one borrower. Each loan has a 5% chance of default (paying nothing) and 95% chance of full repayment. Both banks expect to collect \$95 million. But Bank A's defaults are independent, so the standard deviation of its total is $\sqrt{100} \times 0.2179 = 2.18$ million, while Bank B's is $100 \times 0.2179 = 21.79$ million (where $0.2179 = \sqrt{0.95 \times 0.05}$ is the SD of a single \$1 million loan). Same expected payoff, one-tenth the risk. Both banks face the same systematic risk (a recession raises all default probabilities), but Bank B carries far more unsystematic risk. A risk-averse investor prefers Bank A.

## Why only systematic risk earns a risk premium

Here is the chain of reasoning the exam wants in a theory answer (book Section 11.4; critical-thinking question 12; mock question 18/31).

1. The **risk premium** is the extra expected return, above the risk-free rate, that investors demand for bearing risk.
2. Investors can eliminate **diversifiable** risk for free, simply by holding a large portfolio. (In practice an index fund does it for a few basis points.)
3. Therefore nobody *needs* to be paid for bearing diversifiable risk, and competition ensures nobody *is* paid for it. Suppose a stock did offer a premium purely for its firm-specific risk. Diversified investors would see an asset with extra expected return but no extra risk *to them*, would buy it, and would push its price up and its expected return down until the premium vanished. This is a **no-arbitrage** argument: a free lunch cannot survive in a competitive market.
4. **Systematic** risk cannot be removed by any investor, so investors do demand, and get, compensation for it. The risk premium of a security is therefore determined by its **systematic (undiversifiable) risk** and does not depend on its **unsystematic (diversifiable) risk**.
5. Consequence: **volatility is not the right measure of an individual stock's risk premium** (that is why individual stocks were scattered in lesson 05). What matters is how much of the stock's movement is common with the market, which Chapter 12 measures as beta.

<div class="memo">

**"No pay for risk you can throw away."** Only systematic risk earns a risk premium, because diversifiable risk is free to remove. If a stock did pay extra for firm-specific risk, diversified investors would buy it until the extra return was gone; that is the whole no-arbitrage argument in one sentence.

</div>

*Study tip: teach the five-step chain above aloud to someone (or to the wall) without looking. If you stall at a step, reread only that step and try again.*

<div class="key">

**Applying it (critical-thinking question 10).** Three firms are each racing to develop the same software; each succeeds with some probability, independently. Investing in all three instead of one does **not** change your systematic risk (each firm's exposure to the economy is about the same, and a portfolio's systematic risk is the weighted average of its parts), but it **cuts your unsystematic risk**, because one firm's failure is likely offset by another's success. The expected return you can demand is the same either way; only the diversifiable risk differs, and the market does not pay for that.

**Which is more systematic? (critical-thinking question 13).** An airline versus a grocery chain: the airline. Air travel collapses in a recession and booms in an expansion; grocery sales barely move. The airline's returns move more with the economy, so it carries more systematic risk and should earn a higher risk premium, regardless of how volatile the grocer's own stock might be for firm-specific reasons.

</div>

<div class="warn">

**Common mistakes.**
- Saying "diversification eliminates risk". It eliminates *independent* risk only. A portfolio of 1,000 type S firms is exactly as risky as one type S firm.
- Treating "20 stocks" as a magic number. More stocks always helps a little (critical-thinking question 11: 20 randomly chosen stocks have lower volatility than 10), but the benefit shrinks fast and never breaches the systematic floor.
- Classifying by *size* of the event instead of its *scope*. A huge factory fire is still diversifiable (one firm). A small change in the central bank rate is systematic (all firms). Rule: **scope, not size**.

</div>

<div class="tip">

**Exam habit: the classification test.** Ask "would this news move essentially every firm in the economy in the same direction?" Yes → systematic / common / market / undiversifiable. No → firm-specific / independent / unsystematic / diversifiable. Practise on items like these (the pattern of critical-thinking question 8, where four of six news items turn out diversifiable): founder dies (diversifiable), oil price rises (systematic), product recall (diversifiable), interest rates rise (systematic), key supplier bankrupt (diversifiable), strike at one firm (diversifiable). The mock exam's own wording: "Diversification reduces the risk of a portfolio because **stocks do not move identically**, and some of the risks are averaged out."

</div>

<div class="recall">

Answer on paper, from memory, before opening the answers.

1. Give four names for the risk that stays and four for the risk that averages out.
2. Each firm has volatility 30%. Volatility of an equally weighted portfolio of 9 type I firms? Of 9 type S firms? Expected return of each portfolio compared with one firm?
3. In one sentence: why does diversifiable risk earn no risk premium?
4. Classify: (a) the CEO resigns; (b) the central bank raises rates; (c) a fire closes the firm's warehouse; (d) inflation jumps.
5. Which has more systematic risk, an airline or a grocery chain, and why?

<details class="solution"><summary>Show answers</summary>

1. Stays: common, systematic, market, undiversifiable. Averages out: independent, unsystematic, firm-specific (idiosyncratic, unique), diversifiable.
2. Type I: $30\%/\sqrt{9} = 10\%$. Type S: $30\%$. Expected return unchanged in both cases.
3. Investors can remove it for free by diversifying, so competition among diversified investors bids any premium for it away; only systematic risk is priced.
4. (a) diversifiable; (b) systematic; (c) diversifiable; (d) systematic. Test: does it move essentially every firm the same way?
5. The airline: its revenues swing with the economy, so its returns move more with the market; grocery demand barely changes between boom and recession.

</details>
</div>
