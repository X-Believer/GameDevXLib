---
title: "122. 买卖股票的最佳时机 II"
subtitle: "允许多笔不重叠交易，求最大收益。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock II","买卖股票的最佳时机 II","122","best-time-to-buy-and-sell-stock-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/best-time-to-buy-and-sell-stock-ii.cpp"}]
---

## 题意

允许多笔不重叠交易，求最大收益。

[力扣原题与用例](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每段连续上涨贡献可拆成每日正价差。收集所有正差等价于在每个谷底买入、峰顶卖出，下降段应跳过。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/best-time-to-buy-and-sell-stock-ii.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
