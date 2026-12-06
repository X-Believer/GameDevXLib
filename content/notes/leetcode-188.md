---
title: "188. 买卖股票的最佳时机 IV"
subtitle: "给定最多 k 次交易，求股票最大收益。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Best Time to Buy and Sell Stock IV","买卖股票的最佳时机 IV","188","best-time-to-buy-and-sell-stock-iv","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给定最多 k 次交易，求股票最大收益。

[力扣原题与用例](https://leetcode.cn/problems/best-time-to-buy-and-sell-stock-iv/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

令 holding[t] 和 sold[t] 分别记录第 t 笔持仓与最多完成 t 笔交易时的最优余额。买入需要读取少一笔的卖出状态，卖出需要读取同一笔的持仓状态。每天倒序更新交易编号，以免被刚更新的状态搅乱。当 k 至少达到天数的一半时，直接累加相邻两日的正收益。

## C++ 实现

```cpp
class Solution {
public:
    int maxProfit(int k, vector<int>& prices) {
        const int n = prices.size();
        if (!n || !k) return 0;
        // 可完成的非重叠交易对最多 n/2 笔。达到上限时，收集连续上涨的总收益即可。
        if (k >= n/2) {
            int profit = 0;
            for (int i = 1; i < n; ++i) profit += max(0,prices[i]-prices[i-1]);
            return profit;
        }
        vector<int> holding(k+1,-prices[0]), sold(k+1);
        for (int price : prices) {
            for (int trade = k; trade >= 1; --trade) {
                // 倒序保留昨日的 sold[trade-1]，先卖再买则仍读昨日的 holding[trade]。
                sold[trade] = max(sold[trade],holding[trade]+price);
                holding[trade] = max(holding[trade],sold[trade-1]-price);
            }
        }
        return sold[k];
    }
};
```

时间复杂度为 **O(n·min(k,n))**，额外空间为 **O(min(k,n))**，返回结果的空间另计。

## 用例走读

[3,2,6,5,0,3] 在 k 为 2 时收益为 7，只允许一笔交易时为 4。
