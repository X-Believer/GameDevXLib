---
title: "50. Pow(x, n)"
subtitle: "计算浮点底数的整数次幂，指数可能为负。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pow(x, n)","Pow(x, n)","50","powx-n","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/powx-n/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

计算浮点底数的整数次幂，指数可能为负。

[力扣原题与用例](https://leetcode.cn/problems/powx-n/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

二进制拆分指数，每一轮平方底数，只在对应二进制位为 1 时乘入结果。负指数转成倒数，并先扩宽指数再取反，避免最小负整数溢出。

## C++ 实现

```cpp
class Solution {
public:
    double myPow(double x, int n) {
        // 先扩宽指数，再取相反数，确保 INT_MIN 也能处理。
        long long remaining = n;
        if (remaining < 0) {
            x = 1.0 / x;
            remaining = -remaining;
        }
        double result = 1.0;
        while (remaining) {
            // result * x^remaining 始终等于原幂。吃掉最低位后，底数平方并把指数右移。
            if (remaining & 1) result *= x;
            x *= x;
            remaining >>= 1;
        }
        return result;
    }
};
```

时间复杂度为 **O(log(**，额外空间为 **n**，返回结果的空间另计。

## 用例走读

2 的负三次方为 0.125，指数取 INT_MIN 时也应该安全完成。
