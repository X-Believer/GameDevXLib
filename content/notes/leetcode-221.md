---
title: "221. 最大正方形"
subtitle: "在 0/1 网格中求全为 1 的最大正方形面积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximal Square","最大正方形","221","maximal-square","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximal-square/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在 0/1 网格中求全为 1 的最大正方形面积。

[力扣原题与用例](https://leetcode.cn/problems/maximal-square/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把状态定义为以一格为右下角的最大边长。三个相邻位置中最短的边长决定能扩多大，并可用滚动行保存。

## C++ 实现

```cpp
class Solution {
public:
    int maximalSquare(vector<vector<char>>& matrix) {
        const size_t width = matrix[0].size();
        vector<int> sides(width+1);
        int best = 0;
        for (const auto& row : matrix) {
            int diagonal = 0;
            for (size_t col = 1; col <= width; ++col) {
                const int above = sides[col];
                // 右下角为 1 时，向左、向上、向左上三块都必须撑得住扩张。
                sides[col] = row[col-1] == '1' ? 1 + min({above,sides[col-1],diagonal}) : 0;
                best = max(best,sides[col]);
                diagonal = above;
            }
        }
        return best * best;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[[1,1],[0,1]] 有三个 1，但左下角的零阻止形成 2×2 正方形，面积为 1。
