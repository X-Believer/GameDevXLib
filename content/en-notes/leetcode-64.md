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

```cpp
class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        const size_t cols = grid.front().size();
        vector<int> cost(cols);
        for (size_t c = 0; c < cols; ++c) {
            // Seed with prefix sums because the first row can only be reached from the left.
            cost[c] = grid[0][c] + (c ? cost[c - 1] : 0);
        }
        for (size_t r = 1; r < grid.size(); ++r) {
            cost[0] += grid[r][0];
            // cost[c] represents above, while cost[c-1] already represents the left cell.
            for (size_t c = 1; c < cols; ++c) cost[c] = grid[r][c] + min(cost[c], cost[c - 1]);
        }
        return cost.back();
    }
};
```

Time **O(mn)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

In [[1,9],[2,3]], go down first for a total cost of 6.
