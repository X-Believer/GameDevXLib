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

```cpp
class Solution {
public:
    int minDistance(string a, string b) {
        if (a.size() < b.size()) swap(a, b);
        vector<int> row(b.size() + 1);
        iota(row.begin(), row.end(), 0);
        for (size_t i = 1; i <= a.size(); ++i) {
            // dp[i][0]=i。覆盖首槽前，留住上一行首槽供左上转移。
            int diagonal = row[0];
            row[0] = i;
            for (size_t j = 1; j <= b.size(); ++j) {
                const int above = row[j], left = row[j - 1];
                row[j] = min({above + 1, left + 1, diagonal + (a[i - 1] != b[j - 1])});
                diagonal = above;
            }
        }
        return row.back();
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(min(m,n))**，返回结果的空间另计。

## 用例走读

horse 变成 ros 要三步，且空串变成 abc 需要三次插入。
