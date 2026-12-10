---
title: "Why Do You Divide by the Scale Factor Again After Fixed-Point Multiplication?"
subtitle: Sections 2.2–2.3 of Volume I start from the stored integer, which lets you separate rescaling, rounding, and overflow.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第一卷
categories:
- books
- engine
sourceAuthors:
- 周轩
- 白如冰
keywords: lockstep, fixed point, raw integer, rescaling, rounding
status: 图书馆正版试读选节研读
sources:
- label: OverDrive · select Read a sample for the cited sections
  url: https://sails.overdrive.com/media/11727959
- label: Publishing House of Electronics Industry · Volume I
  url: https://www.phei.com.cn/module/goods/wssd_content.jsp?bookid=54618
---

When debugging fixed-point code, you might run into a puzzling log: the code is clearly supposed to compute 1.5 × 2.25, yet the raw product printed out is 864. Comparing that number directly against the real decimal 3.375 makes it look like a broken multiplication, though logs usually print the scaled underlying integer rather than the decoded value. Using 4 fractional bits (a scaling factor of S = 16) as a worked example, we can check whether 864 makes sense by tracing the four steps of encoding, raw integer multiplication, rescaling, and final decoding to see what actually happened under the hood.

<span id="one-stored-integer-two-ways-to-read-it" aria-hidden="true"></span>

## Why Multiplication Squares the Scale

In Chapter 2 (Sections 2.2–2.3) of Tencent Game Development Essence Vol. 1 (via the official library preview), Zhou Xuan and Bai Rubing examine fixed-point arithmetic and deterministic computation. With a fixed number of fractional bits, the program stores "actual value × S" directly in an integer. Under the same scaling factor, addition and subtraction work directly because their units already align, whereas multiplying two encoded numbers also multiplies their S factors together, leaving the product scaled by S². Dividing once by S is required to restore the original scale—though this only handles local arithmetic scaling, and using integers alone does not automatically guarantee determinism across an entire simulation. [Volume I sample, Chapter 2, Sections 2.2–2.3](https://sails.overdrive.com/media/11727959)

<span id="check-a-product-with-four-fractional-bits" aria-hidden="true"></span>

## Hand-Check with Four Fractional Bits and Inspect the Product

With four binary fractional bits, the scale is 16. Store 1.5 as 24 and 2.25 as 36. Multiplying the integers gives 864, which still carries one extra factor of 16. Divide by 16 to get the correct stored result, 54. Decoding gives 3.375, exactly the product of the original values. If you use 864 as the final raw value, a speed represented this way will be 16 times too large.

```cpp
// Positive values only in this example. Widen the 32-bit inputs to preserve the product.
const int64 WideProduct = int64(RawSpeed) * int64(RawScale);
const int64 ResultRaw = WideProduct / 16;  // Restore the scale used by the inputs.
```

<span id="how-do-you-know-two-devices-agree" aria-hidden="true"></span>

## Agree on Edge Rules and Compare Raw Integers

For practical code verification, beyond matching the scaling factor, both ends must agree on rounding rules for negative and non-divisible results, overflow handling, and intermediate product bit-widths, or small discrepancies will still accumulate. During testing, it helps to feed in four specific edge cases—exact multiples, non-divisible values, negative numbers, and inputs near the type limit—and compare their raw underlying integers directly. If a long replay diverges, track down the very first raw integer that differs, since on-screen displays typically round to two decimal places and can easily hide minor underlying differences.
