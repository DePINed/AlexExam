# The financial calculator (1): setup and bond questions

A financial calculator turns the longest formula on the sheet, the bond price, into five numbers and one key. The course book shows its keystrokes for the **TI BA II Plus** (and the HP 10bII), so the simulator on these two pages copies the BA II Plus: same keys, same order, same error messages. Learn the sequence here, then repeat it on paper with your own calculator.

<div class="warn">

**Check what the exam allows first.** Ask the lecturer or check the exam instructions whether a financial calculator is permitted. Digital exams in TestVision sometimes give only an on-screen scientific calculator. Every example below also shows the **scientific-calculator keystrokes** (open "On a scientific calculator instead" under each one), so nothing here is wasted if the BA II Plus is not allowed.

</div>

## How to practise with the simulator

1. Pick an example and press **Show me the keys**, then **Play**. Watch which key lights up and what the screen shows after each step.
2. Press **Restart** and do it again yourself: press the pulsing key on the calculator each time.
3. Switch to **My turn (keys hidden)**. Now only the instruction is shown; work out the keys. Use **Hint** only when stuck.
4. Do the same example on your real calculator with the book closed. When you can do it in under a minute, move on.

<div class="memo">

**Watch, copy, recall, real.** Watch it once, copy it once, do it with the keys hidden, then do it on your own calculator. Four passes and the sequence lives in your fingers, which is where you want it when the exam clock is running.

</div>

## 1. The five TVM keys are the bond formula

The formula sheet's bond value, $P = CPN \times \frac{1}{y}\left[1 - \frac{1}{(1+y)^N}\right] + \frac{FV}{(1+y)^N}$, has exactly five quantities. The calculator has exactly five keys for them, on its third row:

| Formula sheet | Key | What you type | Sign |
|---|---|---|---|
| $N$, number of periods | **N** | years × payments per year | positive |
| $y$, yield per period | **I/Y** | a **percent per period**: 8 for 8%, never 0.08 | positive |
| $P$, the bond's price | **PV** | the price | **negative**: money you pay |
| $CPN$, coupon per period | **PMT** | coupon rate × face ÷ payments per year | positive: money you receive |
| $FV$, face value | **FV** | usually 1,000 (the call price for a yield to call) | positive: money you receive |

Give the calculator any four and press **CPT** then the fifth key: it solves the formula for you. Asked for a price, compute **PV**; given the price and asked for the yield, compute **I/Y**.

<div class="memo">

**Four in, one out. Money out is minus.** Type four of the five, CPT the fifth. Whatever you pay (the price) has the opposite sign to whatever you receive (coupons and face value). Mixed-up signs give "Error 5".

</div>

## 2. Setup: do this once before the exam

Three settings on a real BA II Plus decide whether its answers match the formula sheet: payments per year must be **1** (so N and I/Y are per period, as on the sheet), the calculation order must be **AOS** (normal maths order), and you want enough **decimals**. The example also clears the TVM memory, which you will do at the start of every bond question.

<div data-diagram="financial-calculator:setup"></div>

## 3. Bond price, annual coupons

The core question of Chapter 15's calculations: coupon rate, yield, years and face value given; price asked.

<div data-diagram="financial-calculator:bond-price"></div>

Read the answer back against the price rule before you move on: coupon below yield, so the price must be below 1,000. It is. If a computed price breaks the rule, the inputs are wrong.

## 4. Semiannual coupons: halve, halve, double

Most real bonds pay twice a year. Keep P/Y at 1 and convert the inputs yourself: coupon per half-year, yield per half-year, number of half-years.

<div data-diagram="financial-calculator:bond-semiannual"></div>

<div class="tip">

The BA II Plus can also do the conversion itself (set P/Y = 2, then enter the annual yield and the number of half-years). Avoid it: it is one more setting to forget to change back, and the next annual question will come out wrong. Halve, halve, double on paper is safer.

</div>

## 5. Yield to maturity from a price

The reverse question: the price is known, the yield is asked. On paper this needs trial and error; on the calculator it is one key. The price goes in as a **negative** PV.

<div data-diagram="financial-calculator:ytm"></div>

## 6. Zero-coupon bonds

A zero pays only the face value at the end. Enter PMT = 0 explicitly: if you skip it, an old coupon from the previous question may still be stored.

<div data-diagram="financial-calculator:zero-yield"></div>

## 7. Yield to call and yield to worst (the book's Example 15.1)

The yield to call uses the same five keys with two changes: **N** becomes the number of periods until the call date, and **FV** becomes the call price. Because the calculator remembers the other values, you only re-enter what changes. This is the book's own example, so you can check the answer against the textbook.

<div data-diagram="financial-calculator:ytc"></div>

## 8. When the screen shows something odd

| What you see | What went wrong | Fix |
|---|---|---|
| **Error 5** after CPT | PV has the same sign as PMT and FV (or every value is zero) | Make the price negative: type it, press **+\|-**, then PV |
| A price near **1,295** for an 8% bond | I/Y typed as 0.08 | Type the yield as 8 |
| An answer that matches the **previous** question | Old values still in the TVM memory | Start every bond question with **2ND, FV** (CLR TVM) |
| A price that is right for semiannual but the question is annual (or the reverse) | P/Y is not 1, or halve-halve-double applied to only one input | 2ND, I/Y: set P/Y = 1; recheck N, I/Y and PMT together |
| **0.11** where you expected 10.5% | Only two decimals shown, and the answer is a decimal | Multiply by 100, or set more decimals (2ND, FORMAT) |
| **26.40** for 3 + 1.4 × 6 | Calculator in chain mode | Set AOS once (see setup), or use brackets |
| **Error 2** | Square root or logarithm of a negative number | Check the sign of what you typed |

<div class="recall">

1. Which formula-sheet quantity goes into PV, and with which sign?
2. A 10-year bond pays a 7% coupon semiannually; the yield is 6%. What do you type into N, I/Y and PMT?
3. For a yield to call, which two keys change compared with the yield to maturity?
4. Your calculator shows "Error 5" after CPT I/Y. What is the first thing to check?

<details class="solution"><summary>Show answers</summary>

1. The price, as a negative number (money you pay).
2. N = 20, I/Y = 3, PMT = 35 (FV = 1,000).
3. N (periods until the call date) and FV (the call price).
4. The signs: the price must be negative while the coupon and face value are positive.

</details>
</div>
