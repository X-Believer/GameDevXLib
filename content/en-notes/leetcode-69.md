---
title: "69. Sqrt(x)"
subtitle: "Return the integer floor of a nonnegative square root."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sqrt(x)","x 的平方根 ","69","sqrtx","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sqrtx/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sqrtx.cpp"}]
---

## Problem

Return the integer floor of a nonnegative square root.

[LeetCode problem statement](https://leetcode.com/problems/sqrtx/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Binary-search for the greatest integer whose square fits. Compare mid to x/mid to avoid overflow, taking care of zero before dividing.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sqrtx.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(logn)
// Space: O(1)

class Solution {
public:
    int mySqrt(int x) {
        if (x < 2) {
            return x;
        }

        int left = 1, right = x / 2;
        while (left <= right) {
            const auto mid = left + (right - left) / 2;
            if (mid > x / mid) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return left - 1;
    }
};
```
