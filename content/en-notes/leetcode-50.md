---
title: "50. Pow(x, n)"
subtitle: "Raise a floating-point base to a signed integer power."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pow(x, n)","Pow(x, n)","50","powx-n","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/powx-n/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/powx-n.cpp"}]
---

## Problem

Raise a floating-point base to a signed integer power.

[LeetCode problem statement](https://leetcode.com/problems/powx-n/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Split the exponent into bits. Square the base each round and multiply it into the result for a set bit. For negative exponents use the reciprocal and widen before negating the minimum signed value.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/powx-n.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(logn)
// Space: O(1)

// Iterative solution.
class Solution {
public:
    double myPow(double x, int n) {
        double result = 1;
        long long abs_n = abs(static_cast<long long>(n));
        while (abs_n > 0) {
            if (abs_n & 1) {
                result *= x;
            }
            abs_n >>= 1;
            x *= x;
        }
        return n < 0 ? 1 / result : result;
    }
};
```
