---
title: "188. Best Time to Buy and Sell Stock IV"
subtitle: "Maximize stock profit with at most k transactions."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock IV","买卖股票的最佳时机 IV","188","best-time-to-buy-and-sell-stock-iv","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize stock profit with at most k transactions.

[LeetCode problem statement](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Maintain the best balance while holding the t-th position and after at most t sales. Buying reads the prior sale count and selling reads the matching holding state. Update counts in descending order to keep yesterday's inputs. If k already permits all possible trades, sum the positive daily movements.

## C++ implementation

```cpp
class Solution {
public:
    int maxProfit(int k, vector<int>& prices) {
        const int n = prices.size();
        if (!n || !k) return 0;
        // At n/2 allowed trades the cap is immaterial, so collect the profit of every uphill run.
        if (k >= n/2) {
            int profit = 0;
            for (int i = 1; i < n; ++i) profit += max(0,prices[i]-prices[i-1]);
            return profit;
        }
        vector<int> holding(k+1,-prices[0]), sold(k+1);
        for (int price : prices) {
            for (int trade = k; trade >= 1; --trade) {
                // Descend through counts to preserve yesterday's sold[trade-1], and sell before updating holding[trade].
                sold[trade] = max(sold[trade],holding[trade]+price);
                holding[trade] = max(holding[trade],sold[trade-1]-price);
            }
        }
        return sold[k];
    }
};
```

Time **O(n·min(k,n))**. Auxiliary space **O(min(k,n))**, excluding the returned result.

## Walk through a test

In [3,2,6,5,0,3], two trades allow profit 7 while one trade allows 4.
