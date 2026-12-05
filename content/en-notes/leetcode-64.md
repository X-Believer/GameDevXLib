---
title: "64. Minimum Path Sum"
subtitle: "Find a minimum-cost path with right and down moves and per-cell costs."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Path Sum","最小路径和","64","minimum-path-sum","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-path-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find a minimum-cost path with right and down moves and per-cell costs.

[LeetCode problem statement](https://leetcode.com/problems/minimum-path-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Add each cell's cost to the cheaper of its two possible predecessors. The first row and first column admit only one entry direction, so initialize them explicitly or use sentinels.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        vector<int> costs(grid[0].size(), numeric_limits<int>::max());
        costs[0] = 0;
        for (const auto& row : grid) {
            for (int col = 0; col < row.size(); ++col) {
                if (col) costs[col] = min(costs[col], costs[col - 1]);
                costs[col] += row[col];
            }
        }
        return costs.back();
    }
};
```
