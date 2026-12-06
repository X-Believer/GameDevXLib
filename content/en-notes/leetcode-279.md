---
title: "279. Perfect Squares"
subtitle: "Express N as a sum of the fewest perfect squares, allowing reuse."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Perfect Squares","完全平方数","279","perfect-squares","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/perfect-squares/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Express N as a sum of the fewest perfect squares, allowing reuse.

[LeetCode problem statement](https://leetcode.com/problems/perfect-squares/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

For each sum, try every square as the last term and use the previously solved remainder. Zero needs no terms.

## C++ implementation

```cpp
class Solution {
public:
    int numSquares(int n) {
        vector<int> uses(n+1,n+1);
        uses[0] = 0;
        for (int total = 1; total <= n; ++total)
            for (int root = 1; root <= total/root; ++root) {
                // Choose the last square. The smaller remainder already has a solved optimum.
                uses[total] = min(uses[total], uses[total-root*root]+1);
            }
        return uses[n];
    }
};
```

Time **O(n√n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

12 needs three squares as 4+4+4, while 13 needs two as 9+4.
