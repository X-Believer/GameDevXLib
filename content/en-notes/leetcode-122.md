---
title: "122. Best Time to Buy and Sell Stock II"
subtitle: "Maximize stock profit across multiple nonoverlapping trades."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock II","买卖股票的最佳时机 II","122","best-time-to-buy-and-sell-stock-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize stock profit across multiple nonoverlapping trades.

[LeetCode problem statement](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A rising segment's gain is the sum of its positive adjacent differences. Collecting them is equivalent to buying each valley and selling its next peak, while declining segments contribute nothing.

## C++ implementation

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int result = 0;
        // Positive differences in one uphill run telescope to the profit from its valley to its peak.
        for (size_t i = 1; i < prices.size(); ++i) result += max(0, prices[i] - prices[i - 1]);
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,3,2,5] offers two uphill runs worth 2 and 3, for total profit 5.
