---
title: "73. Set Matrix Zeroes"
subtitle: "Zero every row and column containing an original zero."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Set Matrix Zeroes","矩阵置零","73","set-matrix-zeroes","矩阵","Matrices","矩阵","Matrices","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/set-matrix-zeroes/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Zero every row and column containing an original zero.

[LeetCode problem statement](https://leetcode.com/problems/set-matrix-zeroes/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use the first row and column as marker storage, preserving whether they originally contain a zero. Mark interior cells first and clear the marker row and column last.

## C++ implementation

```cpp
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        const size_t m = matrix.size(), n = matrix[0].size();
        const bool top = find(matrix[0].begin(), matrix[0].end(), 0) != matrix[0].end();
        const bool left = any_of(matrix.begin(), matrix.end(), [](const auto& row) { return row[0] == 0; });
        // Reuse the first row and column as markers after saving their original zero flags.
        for (size_t r = 1; r < m; ++r)
            for (size_t c = 1; c < n; ++c)
                if (!matrix[r][c]) matrix[r][0] = matrix[0][c] = 0;
        // Keep the marker row and column intact until the interior update is complete.
        for (size_t r = 1; r < m; ++r)
            for (size_t c = 1; c < n; ++c)
                if (!matrix[r][0] || !matrix[0][c]) matrix[r][c] = 0;
        if (top) fill(matrix[0].begin(), matrix[0].end(), 0);
        if (left) for (auto& row : matrix) row[0] = 0;
    }
};
```

Time **O(mn)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

For [[1,0],[1,1]], clear the top row and right column and preserve the lower-left 1.
