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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
