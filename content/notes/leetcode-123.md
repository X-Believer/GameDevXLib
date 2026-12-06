---
title: "123. 买卖股票的最佳时机 III"
subtitle: "最多做两笔先买后卖的交易，求最大收益。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock III","买卖股票的最佳时机 III","123","best-time-to-buy-and-sell-stock-iii","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

最多做两笔先买后卖的交易，求最大收益。

[力扣原题与用例](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

维护两次买入与两次卖出后的最优余额。第二次买入可以使用第一笔的利润，依次转移使每个状态只沿合法交易顺序到达。

## C++ 实现

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int buyOne = -prices.front(), sellOne = 0;
        int buyTwo = -prices.front(), sellTwo = 0;
        for (int price : prices) {
            // 从交易链后端更新，每个买入或卖出状态只读取上一日的前驱状态。
            sellTwo = max(sellTwo, buyTwo + price);
            buyTwo = max(buyTwo, sellOne - price);
            sellOne = max(sellOne, buyOne + price);
            buyOne = max(buyOne, -price);
        }
        // 初始两种卖出余额为零，允许最终只完成一笔交易或完全不交易。
        return sellTwo;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[3,3,5,0,0,3,1,4] 的两笔交易合计可赚 6。
