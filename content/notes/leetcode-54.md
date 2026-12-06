---
title: "54. 螺旋矩阵"
subtitle: "按顺时针螺旋次序输出矩阵元素。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Spiral Matrix","螺旋矩阵","54","spiral-matrix","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/spiral-matrix/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

按顺时针螺旋次序输出矩阵元素。

[力扣原题与用例](https://leetcode.cn/problems/spiral-matrix/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

维护尚未访问的上下左右边界。每访问一条边就向内收缩，在走下边和左边前再次查看边界是否交错，避免最后一行或一列被访问两次。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        vector<int> result;
        int top = 0, bottom = matrix.size() - 1, left = 0, right = matrix[0].size() - 1;
        while (top <= bottom && left <= right) {
            for (int c = left; c <= right; ++c) result.push_back(matrix[top][c]);
            ++top;
            for (int r = top; r <= bottom; ++r) result.push_back(matrix[r][right]);
            --right;
            // 顶边、右边各消耗一层。单行或单列到这里可能已经走完。
            if (top <= bottom) {
                for (int c = right; c >= left; --c) result.push_back(matrix[bottom][c]);
                --bottom;
            }
            if (left <= right) {
                for (int r = bottom; r >= top; --r) result.push_back(matrix[r][left]);
                ++left;
            }
        }
        return result;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

单列 [[1],[2],[3]] 只能各读一次。2×3 矩阵应得到 1、2、3、6、5、4。
