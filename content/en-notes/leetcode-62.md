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

```cpp
class Solution {
public:
    int uniquePaths(int m, int n) {
        if (m < n) swap(m, n);
        // The first row and column each have exactly one route.
        vector<int> paths(n, 1);
        for (int row = 1; row < m; ++row) {
            // The previous slot is from the current row, while this slot still holds the row above.
            for (int col = 1; col < n; ++col) paths[col] += paths[col - 1];
        }
        return paths.back();
    }
};
```

Time **O(mn)**. Auxiliary space **O(min(m,n))**, excluding the returned result.

## Walk through a test

A 3×2 grid needs two down steps and one right step, giving three paths.
