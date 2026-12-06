---
title: "122. 买卖股票的最佳时机 II"
subtitle: "允许多笔不重叠交易，求最大收益。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock II","买卖股票的最佳时机 II","122","best-time-to-buy-and-sell-stock-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

允许多笔不重叠交易，求最大收益。

[力扣原题与用例](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每段连续上涨贡献可拆成每日正价差。收集所有正差等价于在每个谷底买入、峰顶卖出，下降段应跳过。

## C++ 实现

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int result = 0;
        // 连续上涨区间中的正价差会望远镜相消，累加后就是从谷底持有到峰顶的收益。
        for (size_t i = 1; i < prices.size(); ++i) result += max(0, prices[i] - prices[i - 1]);
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,3,2,5] 可完成两段上涨交易，累计收益为 2+3=5。
