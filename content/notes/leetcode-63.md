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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
