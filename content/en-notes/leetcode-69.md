---
title: "69. Sqrt(x)"
subtitle: "Return the integer floor of a nonnegative square root."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sqrt(x)","x 的平方根 ","69","sqrtx","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sqrtx/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the integer floor of a nonnegative square root.

[LeetCode problem statement](https://leetcode.com/problems/sqrtx/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Binary-search for the greatest integer whose square fits. Compare mid to x/mid to avoid overflow, taking care of zero before dividing.

## C++ implementation

```cpp
class Solution {
public:
    int mySqrt(int x) {
        if (!x) return 0;
        int low = 1, high = x, best = 0;
        while (low <= high) {
            const int mid = low + (high - low) / 2;
            // mid is positive, so integer division replaces a potentially overflowing square.
            if (mid <= x / mid) {
                best = mid;
                low = mid + 1;
            } else high = mid - 1;
        }
        return best;
    }
};
```

Time **O(log(x+1))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The floor of sqrt(INT_MAX) is 46340, and sqrt(0) is 0.
