---
title: Why divide by the scale after multiplying two fixed-point values?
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

While tuning damage, you multiply 1.5 by 2.25 and see an intermediate result of 864. Each of those numbers belongs in the calculation. To reconcile them, track which ones represent gameplay values and which ones still need to be rescaled.

## One stored integer, two ways to read it

Zhou Xuan and Bai Rubing use the low bits of an integer for the fractional part. With the fractional width fixed, the stored integer equals the represented value times a constant scale. Operands already share units for addition and subtraction. Multiplication also multiplies the two scale factors. The book uses fixed point to support deterministic simulation. Here we check one arithmetic operation in isolation. [Volume I sample, Chapter 2, Sections 2.2–2.3](https://sails.overdrive.com/media/11727959)

## Check a product with four fractional bits

With four binary fractional bits, the scale is 16. Store 1.5 as 24 and 2.25 as 36. Multiplying the integers gives 864, which still carries one extra factor of 16. Divide by 16 to get the correct stored result, 54. Decoding gives 3.375, exactly the product of the original values. If you use 864 as the final raw value, a speed represented this way will be 16 times too large.

```cpp
// Positive values only in this example. Widen the 32-bit inputs to preserve the product.
const int64 WideProduct = int64(RawSpeed) * int64(RawScale);
const int64 ResultRaw = WideProduct / 16;  // Restore the scale used by the inputs.
```

## How do you know two devices agree?

Even with integer arithmetic, define how negative results round, how out-of-range values are handled, and how wide the intermediate product is. Try an exactly divisible result, one with a remainder, negative inputs, and values near the limit. Compare the raw integers on both machines. When a long replay diverges, finding the first integer that differs is far more informative than comparing two rounded values on the final screen.
