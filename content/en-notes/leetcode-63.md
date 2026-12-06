---
title: "63. Unique Paths II"
subtitle: "Count right-and-down paths around blocked grid cells."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Unique Paths II","不同路径 II","63","unique-paths-ii","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/unique-paths-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count right-and-down paths around blocked grid cells.

[LeetCode problem statement](https://leetcode.com/problems/unique-paths-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use the sum of incoming path counts, but set a blocked cell to zero. In a rolling row this must overwrite the old value so it cannot leak through the obstacle.

## C++ implementation

```cpp
class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& grid) {
        vector<long long> path(grid.front().size());
        path.front() = 1;
        for (const auto& row : grid) {
            for (size_t col = 0; col < row.size(); ++col) {
                // An obstacle cuts off both the old path count from above and the new count from the left.
                if (row[col]) path[col] = 0;
                else if (col) {
                    // A disconnected region can still have many routes. Saturate nonnegative counts to avoid overflow.
                    path[col] = min<long long>(INT_MAX, path[col] + path[col - 1]);
                }
            }
        }
        return static_cast<int>(path.back());
    }
};
```

Time **O(mn)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Blocking the center of a 3×3 grid leaves two routes, one around each side.
