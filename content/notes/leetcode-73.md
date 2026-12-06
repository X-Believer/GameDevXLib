---
title: "73. 矩阵置零"
subtitle: "矩阵中原本为零的格子会让其所在行列全变零。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Set Matrix Zeroes","矩阵置零","73","set-matrix-zeroes","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/set-matrix-zeroes/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

矩阵中原本为零的格子会让其所在行列全变零。

[力扣原题与用例](https://leetcode.cn/problems/set-matrix-zeroes/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把首行首列当标记区，先记录它们自己是否原有零，再检查内部写标记。清理顺序要防止标记区过早归零导致扩散。

## C++ 实现

```cpp
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        const size_t m = matrix.size(), n = matrix[0].size();
        const bool top = find(matrix[0].begin(), matrix[0].end(), 0) != matrix[0].end();
        const bool left = any_of(matrix.begin(), matrix.end(), [](const auto& row) { return row[0] == 0; });
        // 首行、首列借作标记。先独立保存它们原来是否有零。
        for (size_t r = 1; r < m; ++r)
            for (size_t c = 1; c < n; ++c)
                if (!matrix[r][c]) matrix[r][0] = matrix[0][c] = 0;
        // 标记还没读完时不能清理首行首列，否则零会扩散到无关位置。
        for (size_t r = 1; r < m; ++r)
            for (size_t c = 1; c < n; ++c)
                if (!matrix[r][0] || !matrix[0][c]) matrix[r][c] = 0;
        if (top) fill(matrix[0].begin(), matrix[0].end(), 0);
        if (left) for (auto& row : matrix) row[0] = 0;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[[1,0],[1,1]] 的首行和第二列归零，左下角仍为 1。
