---
title: "322. 零钱兑换"
subtitle: "给定可重复使用的面额，求凑出金额所用的最少硬币数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Coin Change","零钱兑换","322","coin-change","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/coin-change/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定可重复使用的面额，求凑出金额所用的最少硬币数。

[力扣原题与用例](https://leetcode.cn/problems/coin-change/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

以零为起点求每个金额的最优值，枚举最后一枚硬币，无法到达的状态继续保持为无穷大。

## C++ 实现

```cpp
class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        const int unreachable = amount+1;
        vector<int> fewest(amount+1,unreachable);
        fewest[0] = 0;
        for (int sum = 1; sum <= amount; ++sum) {
            for (int coin : coins) {
                // 只从可达的较小金额转移。金额递增，当前币种可以反复使用。
                if (coin <= sum && fewest[sum-coin] != unreachable)
                    fewest[sum] = min(fewest[sum],fewest[sum-coin]+1);
            }
        }
        return fewest[amount] == unreachable ? -1 : fewest[amount];
    }
};
```

时间复杂度为 **O(nA)**，额外空间为 **O(A)**，返回结果的空间另计。 n 为币种数，A 为目标金额。

## 用例走读

面值 [2,5] 凑 7 只需两枚，凑 3 不可达，返回 -1。
