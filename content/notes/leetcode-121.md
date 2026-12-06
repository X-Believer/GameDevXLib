---
title: "121. 买卖股票的最佳时机"
subtitle: "只允许完成一笔买卖，求最大收益。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock","买卖股票的最佳时机","121","best-time-to-buy-and-sell-stock","贪心算法","Greedy","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

只允许完成一笔买卖，求最大收益。

[力扣原题与用例](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把当前日当卖出日，买入价必须来自之前最低价。扫描时分别维护低价和最大差值，价格一路下降时答案保持为零。

## C++ 实现

```cpp
class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int low = prices.front(), best = 0;
        for (int price : prices) {
            // 以今天为卖出日，过去遇到的最低买价给出最大的合法价差。
            best = max(best, price - low);
            low = min(low, price);
        }
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[7,1,5,3,6,4] 只允许一笔交易，在 1 买入、6 卖出，利润为 5。
