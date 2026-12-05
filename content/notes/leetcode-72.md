---
title: "72. 编辑距离"
subtitle: "只允许插入、删除、替换一个字符，求将一个字符串变为另一个的最少操作。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Edit Distance","编辑距离","72","edit-distance","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/edit-distance/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

只允许插入、删除、替换一个字符，求将一个字符串变为另一个的最少操作。

[力扣原题与用例](https://leetcode.cn/problems/edit-distance/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

定义两个前缀的编辑距离。末字符相同就继承对角，否则在三种前驱距离的最小值上加一。空前缀与长度为 k 的前缀相距 k 步。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
