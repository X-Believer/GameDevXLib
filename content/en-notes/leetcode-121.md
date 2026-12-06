---
title: "121. Best Time to Buy and Sell Stock"
subtitle: "Maximize profit from at most one buy and one later sale."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock","买卖股票的最佳时机","121","best-time-to-buy-and-sell-stock","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize profit from at most one buy and one later sale.

[LeetCode problem statement](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Treat the current day as the sale and compare it to the best earlier purchase price. Track the running minimum and best gain. A falling market yields zero.

## C++ implementation

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int low = prices.front(), best = 0;
        for (int price : prices) {
            // Treat today as the selling day and pair it with the lowest previous buy price.
            best = max(best, price - low);
            low = min(low, price);
        }
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

For [7,1,5,3,6,4], buying at 1 and selling at 6 gives the best single profit of 5.
