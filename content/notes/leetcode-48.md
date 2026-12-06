---
title: "48. 旋转图像"
subtitle: "将正方形矩阵原地顺时针旋转 90 度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate Image","旋转图像","48","rotate-image","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/rotate-image/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将正方形矩阵原地顺时针旋转 90 度。

[力扣原题与用例](https://leetcode.cn/problems/rotate-image/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先沿主对角线交换行列，再翻转每一行，便把原坐标 (r,c) 变为 (c,n−1−r)。可以用四个角分别不相同的矩阵核对方向。

## C++ 实现

```cpp
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        const int n = matrix.size();
        for (int row = 0; row < n; ++row) {
            // 对角线一侧只访问一次，避免同一对格子被换回去。
            for (int col = row + 1; col < n; ++col) swap(matrix[row][col], matrix[col][row]);
        }
        // 转置后再左右翻转，原来 (r,c) 的格子便落在 (c,n-1-r)。
        for (auto& row : matrix) reverse(row.begin(), row.end());
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[[1,2],[3,4]] 顺时针转 90 度后，应得到 [[3,1],[4,2]]。
