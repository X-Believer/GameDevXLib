---
title: "63. 不同路径 II"
subtitle: "有障碍格的网格中，求仅向右或向下的可行路径数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Unique Paths II","不同路径 II","63","unique-paths-ii","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/unique-paths-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

有障碍格的网格中，求仅向右或向下的可行路径数。

[力扣原题与用例](https://leetcode.cn/problems/unique-paths-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

沿用从上和左累加的递推，但障碍处必须把当前格计数归零，否则前一行的旧值会穿过障碍留到下一行。

## C++ 实现

```cpp
class Solution {
public:
    int uniquePathsWithObstacles(vector<vector<int>>& grid) {
        vector<long long> path(grid.front().size());
        path.front() = 1;
        for (const auto& row : grid) {
            for (size_t col = 0; col < row.size(); ++col) {
                // 障碍会切断来自上方的旧路径和来自左方的新路径。
                if (row[col]) path[col] = 0;
                else if (col) {
                    // 无法到终点的区域也可能很大。计数只会累加，封顶可避免其溢出。
                    path[col] = min<long long>(INT_MAX, path[col] + path[col - 1]);
                }
            }
        }
        return static_cast<int>(path.back());
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

3×3 网格只有中心格封闭时，可沿上边或左边各走一条，共两条路径。
