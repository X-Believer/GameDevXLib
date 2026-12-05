---
title: "120. Triangle"
subtitle: "Find the minimum adjacent path sum from the top to the bottom of a triangle."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Triangle","三角形最小路径和","120","triangle","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/triangle/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the minimum adjacent path sum from the top to the bottom of a triangle.

[LeetCode problem statement](https://leetcode.com/problems/triangle/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Work bottom-up and add each entry to the smaller of its two adjacent children. Once a row is folded into the row above, only the rolling buffer is needed.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) {
        vector<int> costs = triangle.back();
        for (int row = static_cast<int>(triangle.size()) - 2; row >= 0; --row) {
            for (int col = 0; col <= row; ++col)
                costs[col] = triangle[row][col] + min(costs[col], costs[col + 1]);
        }
        return costs[0];
    }
};
```
