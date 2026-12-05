---
title: "62. Unique Paths"
subtitle: "Count paths across a grid using only right and down moves."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Unique Paths","不同路径","62","unique-paths","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/unique-paths/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Count paths across a grid using only right and down moves.

[LeetCode problem statement](https://leetcode.com/problems/unique-paths/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Every path enters its last cell from above or the left. A rolling row adds the old above value to the newly updated left value after handling the boundary.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int uniquePaths(int rows, int columns) {
        vector<int> paths(columns, 1);
        for (int row = 1; row < rows; ++row)
            for (int col = 1; col < columns; ++col)
                paths[col] += paths[col - 1];
        return paths.back();
    }
};
```
