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

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& grid) {
        constexpr long long cap = numeric_limits<int>::max();
        vector<long long> paths(grid[0].size());
        paths[0] = 1;
        for (const auto& row : grid) {
            for (int col = 0; col < row.size(); ++col) {
                if (row[col]) paths[col] = 0;
                else if (col) paths[col] = min(cap, paths[col] + paths[col - 1]);
            }
        }
        return paths.back();
    }
};
```
