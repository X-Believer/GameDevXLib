---
title: "64. 最小路径和"
subtitle: "每个格有代价，求向右或向下到达终点的最小总代价。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Path Sum","最小路径和","64","minimum-path-sum","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-path-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每个格有代价，求向右或向下到达终点的最小总代价。

[力扣原题与用例](https://leetcode.cn/problems/minimum-path-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每格选上方或左方代价较低的一条入路，再加当前格权重。首行首列只有一种入路，需单独初始化或设哨兵避免走出边界。

## C++ 实现

```cpp
class Solution {
public:
    int minPathSum(vector<vector<int>>& grid) {
        const size_t cols = grid.front().size();
        vector<int> cost(cols);
        for (size_t c = 0; c < cols; ++c) {
            // 第一行只能向右走，直接以这一行的前缀和为初值。
            cost[c] = grid[0][c] + (c ? cost[c - 1] : 0);
        }
        for (size_t r = 1; r < grid.size(); ++r) {
            cost[0] += grid[r][0];
            // cost[c] 尚为上方成本，cost[c-1] 已更新成左方成本。
            for (size_t c = 1; c < cols; ++c) cost[c] = grid[r][c] + min(cost[c], cost[c - 1]);
        }
        return cost.back();
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

在 [[1,9],[2,3]] 中应先向下，两步走完的代价为 6。
