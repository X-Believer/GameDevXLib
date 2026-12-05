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

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int buyFirst = -prices[0], buySecond = -prices[0];
        int sellFirst = 0, sellSecond = 0;
        for (int price : prices) {
            sellSecond = max(sellSecond, buySecond + price);
            buySecond = max(buySecond, sellFirst - price);
            sellFirst = max(sellFirst, buyFirst + price);
            buyFirst = max(buyFirst, -price);
        }
        return sellSecond;
    }
};
```
