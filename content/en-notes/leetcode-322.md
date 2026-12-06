---
title: "322. Coin Change"
subtitle: "Find the fewest coins that sum to a target, with unlimited reuse."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Coin Change","零钱兑换","322","coin-change","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/coin-change/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the fewest coins that sum to a target, with unlimited reuse.

[LeetCode problem statement](https://leetcode.com/problems/coin-change/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Start from sum zero and try each coin as the last one. Preserve the unreachable state when no predecessor is valid.

## C++ implementation

```cpp
class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        const int unreachable = amount+1;
        vector<int> fewest(amount+1,unreachable);
        fewest[0] = 0;
        for (int sum = 1; sum <= amount; ++sum) {
            for (int coin : coins) {
                // Extend only reachable smaller sums. Ascending sums allow a denomination to be reused.
                if (coin <= sum && fewest[sum-coin] != unreachable)
                    fewest[sum] = min(fewest[sum],fewest[sum-coin]+1);
            }
        }
        return fewest[amount] == unreachable ? -1 : fewest[amount];
    }
};
```

Time **O(nA)**. Auxiliary space **O(A)**, excluding the returned result. n is the denomination count and A the target amount.

## Walk through a test

Denominations [2,5] make 7 with two coins, while 3 is unreachable.
