---
title: "123. Best Time to Buy and Sell Stock III"
subtitle: "Maximize profit from at most two completed trades."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock III","买卖股票的最佳时机 III","123","best-time-to-buy-and-sell-stock-iii","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize profit from at most two completed trades.

[LeetCode problem statement](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track the best balance after each buy and sell in sequence. A second buy can use the first sale's profit, which makes the four state transitions reflect the legal transaction order.

## C++ implementation

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int buyOne = -prices.front(), sellOne = 0;
        int buyTwo = -prices.front(), sellTwo = 0;
        for (int price : prices) {
            // Update backward through the transaction chain so each transition reads yesterday's predecessor.
            sellTwo = max(sellTwo, buyTwo + price);
            buyTwo = max(buyTwo, sellOne - price);
            sellOne = max(sellOne, buyOne + price);
            buyOne = max(buyOne, -price);
        }
        // Zero starting sale balances also allow a single transaction or no trade.
        return sellTwo;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The best two nonoverlapping trades in [3,3,5,0,0,3,1,4] total 6.
