---
title: "48. Rotate Image"
subtitle: "Rotate a square matrix 90 degrees clockwise in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate Image","旋转图像","48","rotate-image","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/rotate-image/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Rotate a square matrix 90 degrees clockwise in place.

[LeetCode problem statement](https://leetcode.com/problems/rotate-image/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Transposing and then reversing each row maps (r,c) to (c,n−1−r). A matrix with four distinct corners is a quick check for the direction of rotation.

## C++ implementation

```cpp
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        const int n = matrix.size();
        for (int row = 0; row < n; ++row) {
            // Visit one side of the diagonal so each pair is swapped once.
            for (int col = row + 1; col < n; ++col) swap(matrix[row][col], matrix[col][row]);
        }
        // Horizontal reflection after transpose maps (r,c) to (c,n-1-r).
        for (auto& row : matrix) reverse(row.begin(), row.end());
    }
};
```

Time **O(n²)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

A clockwise turn of [[1,2],[3,4]] produces [[3,1],[4,2]].
