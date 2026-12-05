---
title: "122. Best Time to Buy and Sell Stock II"
subtitle: "Maximize stock profit across multiple nonoverlapping trades."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock II","买卖股票的最佳时机 II","122","best-time-to-buy-and-sell-stock-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/best-time-to-buy-and-sell-stock-ii.cpp"}]
---

## Problem

Maximize stock profit across multiple nonoverlapping trades.

[LeetCode problem statement](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A rising segment's gain is the sum of its positive adjacent differences. Collecting them is equivalent to buying each valley and selling its next peak, while declining segments contribute nothing.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/best-time-to-buy-and-sell-stock-ii.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int result = 0;
        for (int i = 1; i < prices.size(); ++i) {
             result += max(0, prices[i] - prices[i - 1]);
        }
        return result;
    }
};
```
