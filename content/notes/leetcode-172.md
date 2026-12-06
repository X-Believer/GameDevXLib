---
title: "172. 阶乘后的零"
subtitle: "求 n! 的十进制尾部零的个数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Factorial Trailing Zeroes","阶乘后的零","172","factorial-trailing-zeroes","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/factorial-trailing-zeroes/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求 n! 的十进制尾部零的个数。

[力扣原题与用例](https://leetcode.cn/problems/factorial-trailing-zeroes/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每个零来自一个 2 和一个 5，因子 5 更少。累加 floor(n/5)、floor(n/25) 等，正好计入 25、125 这类数所贡献的额外 5。

## C++ 实现

```cpp
class Solution {
public:
    int trailingZeroes(int n) {
        int count = 0;
        while (n >= 5) {
            // 每除一次 5 就多数一层因子，25 会被两轮计入，125 会被三轮计入。
            n /= 5;
            count += n;
        }
        return count;
    }
};
```

时间复杂度为 **O(log(n+1))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

25! 有五个 5 的倍数，其中 25 还多贡献一个 5，因此结尾有六个零。
