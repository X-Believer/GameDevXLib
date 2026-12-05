---
title: "72. Edit Distance"
subtitle: "Find the minimum inserts, deletions, and replacements needed to transform one string into another."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Edit Distance","编辑距离","72","edit-distance","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/edit-distance/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the minimum inserts, deletions, and replacements needed to transform one string into another.

[LeetCode problem statement](https://leetcode.com/problems/edit-distance/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Define distance between prefixes. Equal final characters use the diagonal unchanged. Otherwise add one to the least of the three predecessor states. An empty prefix costs the other prefix's length.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int minDistance(string from, string to) {
        vector<int> dp(to.size() + 1);
        iota(dp.begin(), dp.end(), 0);
        for (int i = 1; i <= from.size(); ++i) {
            int diagonal = dp[0]++;
            for (int j = 1; j <= to.size(); ++j) {
                int above = dp[j];
                dp[j] = min({above + 1, dp[j - 1] + 1,
                             diagonal + (from[i - 1] != to[j - 1])});
                diagonal = above;
            }
        }
        return dp.back();
    }
};
```
