# Practice: theory and multiple choice

Eighteen questions in the style of the mock exam. Do them with the lesson text closed. Each solution explains why the wrong options are wrong.

<div class="question">

**Question 1.** Investors demand a higher return for investments that have larger fluctuations in value because ________.

A) they do not like risk
B) they are risk seeking
C) they invest for the long term
D) they prefer fluctuations

<details class="solution"><summary>Show solution</summary>

**A.** Investors are **risk averse**: they will only hold a more volatile investment if its expected return is higher. B and D describe the opposite attitude (a risk seeker would accept a *lower* return for more fluctuation). C is irrelevant: the investment horizon does not create the demand for a premium. This question appears word-for-word on both mock exams.

</details>
</div>

<div class="question">

**Question 2.** What does the historical relation between volatility and average return across asset classes tell us about investors?

<details class="solution"><summary>Show solution</summary>

That investors are **risk averse** (critical-thinking question 1). Over 1926–2021 the asset classes with higher volatility (small stocks 38.6%, S&P 500 19.7%) earned higher average returns (18.6%, 12.2%) than those with low volatility (corporate bonds 6.2%, T-bills 3.3%). Prices are set so that the risky portfolios offer a premium; that premium exists only because investors need to be paid to accept fluctuations.

</details>
</div>

<div class="question">

**Question 3.** True or false: "In the United States over the long term, small stocks have provided the highest return, followed by the large stocks in the S&P 500."

<details class="solution"><summary>Show solution</summary>

**True.** Average annual returns 1926–2021: small stocks 18.6%, S&P 500 12.2%, corporate bonds 6.2%, Treasury bills 3.3%. \$100 at the end of 1925 grew to about \$10.3 million in small stocks versus \$1.27 million in the S&P 500. The companion mock statement "On average, stocks have delivered higher returns than bonds in the long run" is also true.

</details>
</div>

<div class="question">

**Question 4.** Stocks with high returns are expected to have ________.

A) high variability
B) low variability
C) no relation to variability
D) an inverse relationship with variability

<details class="solution"><summary>Show solution</summary>

**A.** This is the risk–return trade-off: higher expected return is the compensation for higher variability (volatility). B and D reverse the relation. C is tempting if you remember that *individual stocks* show no clear volatility–return pattern, but the question is about the general expectation, which for portfolios and asset classes is a positive relation. (And even for individual stocks the correct statement is that *systematic* risk, not total variability, drives the expected return; it is not "no relation".)

</details>
</div>

<div class="question">

**Question 5.** Name the two components of a stock's realized return and write the formula.

<details class="solution"><summary>Show solution</summary>

The **dividend yield** $Div_{t+1}/P_t$ and the **capital gain yield** $(P_{t+1} - P_t)/P_t$. Together:

$$R_{t+1} = \frac{Div_{t+1} + P_{t+1} - P_t}{P_t}$$

Both are measured relative to the price at the start of the period (critical-thinking question 2).

</details>
</div>

<div class="question">

**Question 6.** Under what assumption is the historical average return a good estimate of the expected return going forward?

<details class="solution"><summary>Show solution</summary>

If the **probability distribution of returns does not change over time** (the past is drawn from the same distribution as the future), then the historical average is an unbiased estimate of the expected return (critical-thinking question 3; slide 12: "assuming markets are broadly stable over time"). If the distribution has shifted, for example because the firm changed its business or its leverage, the past average is a poor guide.

</details>
</div>

<div class="question">

**Question 7.** You have ten years of annual returns for a fund. A friend wants to know (i) the best estimate of next year's return and (ii) the yearly rate at which her money actually grew. Which average answers each question, and which is larger?

<details class="solution"><summary>Show solution</summary>

(i) The **arithmetic** average: it is the best estimate of the return in any single future year. (ii) The **geometric** average $[(1+R_1)\cdots(1+R_{10})]^{1/10} - 1$: it is the constant rate that reproduces the actual ending value. The arithmetic average is always at least as large as the geometric one, and the gap widens with volatility; a −50% year followed by +50% gives an arithmetic average of 0% but a geometric average of $\sqrt{0.5 \times 1.5} - 1 = -13.4\%$, which is the truth (you ended with 75% of your money).

</details>
</div>

<div class="question">

**Question 8.** Why is the standard deviation, rather than the variance, usually quoted as the measure of an investment's risk? And why do we divide by $T-1$ when computing it from historical data?

<details class="solution"><summary>Show solution</summary>

The standard deviation is the square root of the variance, so it is in the **same units as the return** (percent); the variance is in percent squared, which has no intuitive meaning. Finance calls the standard deviation of returns the **volatility**. We divide by $T-1$ because the mean used in the deviations was itself estimated from the same $T$ observations; the sample deviations are slightly too small, and $T-1$ corrects the bias. The mock exam's Ford question says "calculated from this sample" for exactly this reason: the right answer is 5.77% (divisor 3); the $T$-divisor result, 5.00%, is not even among the options, so if your number is missing from the list, check the divisor first.

</details>
</div>

<div class="question">

**Question 9.** True or false: "If yearly returns are normally distributed, about two-thirds of outcomes fall within one standard deviation of the average, and about 95% fall within two standard deviations."

<details class="solution"><summary>Show solution</summary>

**True.** This is the basis of the 95% prediction interval $\bar{R} \pm 2 \times \mathrm{SD}(R)$ (Eq. 11.6). For the S&P 500 over 2005–2009 (average 3.1%, SD 24.1%) the interval is −45.1% to +51.3%.

</details>
</div>

<div class="question">

**Question 10.** A fund reports an average return of 9% and a volatility of 20% over 25 years. A classmate says: "So we are 95% sure the fund's expected return is between −31% and 49%." What is wrong with the statement, and what is the correct 95% range for the expected return?

<details class="solution"><summary>Show solution</summary>

The classmate computed the **prediction interval for a single year's return** ($9\% \pm 2 \times 20\%$). The question is about the accuracy of the **estimated expected return**, which uses the **standard error** $\mathrm{SE} = \mathrm{SD}/\sqrt{T} = 20\%/\sqrt{25} = 20\%/5 = 4\%$. The 95% confidence interval for the expected return is $9\% \pm 2 \times 4\% = 1\%$ to $17\%$. Next year's return is very uncertain; the long-run average is known much more precisely, but still only to within about ±8 percentage points. (The standard error is a sibling-book topic, not in the course chapter; in the course book and the mock exam, "95% confident" about *next year's return* always means the ± 2 SD prediction interval.)

</details>
</div>

<div class="question">

**Question 11.** There is a strong relationship between average return and volatility for large portfolios, but not for individual stocks. Explain why.

<details class="solution"><summary>Show solution</summary>

A large portfolio's volatility is almost entirely **systematic** risk, because the firm-specific parts of its stocks have been averaged away by diversification. So for portfolios, volatility is a fair measure of the risk investors bear and it lines up with the return they earn. An individual stock's volatility mixes systematic risk with a large amount of **firm-specific (diversifiable)** risk. Investors can eliminate that part for free, so the market pays no premium for it. Two stocks with the same volatility can have very different systematic risk and therefore different expected returns, which is why individual stocks are scattered rather than lined up (critical-thinking question 5). The right measure of an individual stock's priced risk is its systematic risk, captured by beta in Chapter 12.

</details>
</div>

<div class="question">

**Question 12.** True or false: "The volatility of an individual stock is more than the volatility of a well-diversified portfolio of stocks."

<details class="solution"><summary>Show solution</summary>

**True** (mock exam). The diversified portfolio retains only common risk; each individual stock carries that same common risk plus its own independent risk. Almost every single stock in Figure 11.6 has higher volatility than the S&P 500 (19.7%).

</details>
</div>

<div class="question">

**Question 13.** The risk premium of a security is determined by its ________ risk and does not depend on its ________ risk.

A) systematic, undiversifiable
B) systematic, unsystematic
C) undiversifiable, diversifiable
D) diversifiable, undiversifiable

<details class="solution"><summary>Show solution</summary>

**B** is the mock exam's answer. Note that **C says exactly the same thing** in different words (undiversifiable = systematic; diversifiable = unsystematic), which is why you must read all options and pick the one the examiner intends; if both appeared on a real exam and only one could be chosen, the pairing "systematic / unsystematic" is the textbook phrasing. A is nonsense: systematic and undiversifiable are the same risk. D is backwards: the premium is paid for the risk you *cannot* diversify.

</details>
</div>

<div class="question">

**Question 14.** Explain, with the no-arbitrage argument, why investors are not compensated for holding diversifiable risk.

<details class="solution"><summary>Show solution</summary>

Diversifiable risk can be removed at essentially no cost by holding a large portfolio. Suppose a stock's price were low enough to offer a premium for its firm-specific risk. Diversified investors would face no extra risk from holding it (the firm-specific part washes out in their portfolio) but would earn the extra return, so they would buy the stock. Buying pushes the price up and the expected return down, until the premium for diversifiable risk is gone. In a competitive market such a free lunch cannot persist, so in equilibrium **only systematic risk is priced** (critical-thinking question 12). The same logic says that two securities with the same systematic risk must have the same expected return, however different their total volatilities.

</details>
</div>

<div class="question">

**Question 15.** Diversification reduces the risk of a portfolio because ________, and some of the risks are averaged out of the portfolio.

A) stocks do not move identically
B) stocks have common risks
C) stocks are fully predictable
D) stocks are not affected by the market

<details class="solution"><summary>Show solution</summary>

**A.** Averaging only reduces risk when the components do not move in lockstep, so that one firm's bad news is offset by another's good news. B is the reason diversification *stops* working (common risk remains). C is false and, if it were true, there would be no risk to diversify. D is false: stocks are affected by the market, and that shared exposure is exactly the part diversification cannot remove.

</details>
</div>

<div class="question">

**Question 16.** Consider an economy with two types of firms, S and I. S firms always move together; I firms move independently. Each firm has a 70% chance of a 20% return and a 30% chance of a −30% return. Without computing, rank the volatility of: (a) one firm of either type, (b) a portfolio of 20 type S firms, (c) a portfolio of 20 type I firms. Then compute the three numbers.

<details class="solution"><summary>Show solution</summary>

Ranking: (a) = (b) > (c). The type S portfolio has exactly the volatility of one firm because all 20 move together; the type I portfolio is diversified.

Numbers: $E[R] = 0.7(0.20) + 0.3(-0.30) = 5\%$. $\mathrm{Var} = 0.7(0.15)^2 + 0.3(-0.35)^2 = 0.01575 + 0.03675 = 0.0525$; $\mathrm{SD} = \sqrt{0.0525} = 22.91\%$ for (a) and (b). For (c): $22.91\%/\sqrt{20} = 22.91\%/4.472 = 5.12\%$. (The mock's option D, 4.58%, is $22.91\%/\sqrt{25}$: a distractor built on the wrong $N$.)

</details>
</div>

<div class="question">

**Question 17.** Classify each as systematic or diversifiable risk: (a) the firm's CEO resigns unexpectedly; (b) the European Central Bank raises interest rates; (c) a competitor wins a patent lawsuit against the firm; (d) a recession cuts consumer spending; (e) inflation rises faster than expected; (f) a fire closes the firm's main warehouse.

<details class="solution"><summary>Show solution</summary>

(a) diversifiable; (b) systematic; (c) diversifiable; (d) systematic; (e) systematic; (f) diversifiable. Test: would the event move essentially every firm in the economy in the same direction? Interest rates, recessions and inflation do (slide 21's list of systematic risks); a CEO, a lawsuit or a fire affects one firm and averages out in a portfolio (slide 22).

</details>
</div>

<div class="question">

**Question 18.** Which stock has more systematic risk, a discount grocery chain or an airline? A portfolio holds 10 randomly chosen stocks; another holds 20. Which has the lower volatility, and does adding stocks ever drive volatility to zero?

<details class="solution"><summary>Show solution</summary>

The **airline**. Its revenues swing with the business cycle (people fly less in recessions), so its returns move strongly with the market; grocery demand barely changes between boom and bust, so the grocer's returns are less sensitive to the economy (critical-thinking question 13). The **20-stock** portfolio will typically have lower volatility, because the extra ten stocks diversify away more unsystematic risk (critical-thinking question 11). But volatility never reaches zero: it falls towards the floor of **systematic risk** shared by all stocks, which no number of stocks can remove.

</details>
</div>
