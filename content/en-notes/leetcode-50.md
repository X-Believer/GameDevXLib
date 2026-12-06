---
title: "50. Pow(x, n)"
subtitle: "Raise a floating-point base to a signed integer power."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pow(x, n)","Pow(x, n)","50","powx-n","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/powx-n/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Raise a floating-point base to a signed integer power.

[LeetCode problem statement](https://leetcode.com/problems/powx-n/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Split the exponent into bits. Square the base each round and multiply it into the result for a set bit. For negative exponents use the reciprocal and widen before negating the minimum signed value.

## C++ implementation

```cpp
class Solution {
public:
    double myPow(double x, int n) {
        // Widen the exponent before negating it to handle INT_MIN.
        long long remaining = n;
        if (remaining < 0) {
            x = 1.0 / x;
            remaining = -remaining;
        }
        double result = 1.0;
        while (remaining) {
            // Keep result * x^remaining invariant by consuming the low bit and squaring the base.
            if (remaining & 1) result *= x;
            x *= x;
            remaining >>= 1;
        }
        return result;
    }
};
```

Time **O(log(**. Auxiliary space **n**, excluding the returned result.

## Walk through a test

2 to the power of -3 is 0.125, and the loop also safely handles INT_MIN.
