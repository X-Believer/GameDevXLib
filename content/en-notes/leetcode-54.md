---
title: "54. Spiral Matrix"
subtitle: "Read the matrix in clockwise spiral order."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Spiral Matrix","螺旋矩阵","54","spiral-matrix","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/spiral-matrix/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Read the matrix in clockwise spiral order.

[LeetCode problem statement](https://leetcode.com/problems/spiral-matrix/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Maintain the four bounds of the unvisited rectangle and shrink after each side. Recheck the bounds before walking the bottom or left edge so a single remaining row or column is not visited twice.

## C++ implementation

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
            // Top and right are consumed first. A single row or column may already be exhausted.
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

Time **O(mn)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Read each value once in a single column. A 2×3 matrix should yield 1,2,3,6,5,4.
