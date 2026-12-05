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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
