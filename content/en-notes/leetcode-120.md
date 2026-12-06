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

```cpp
class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) {
        vector<int> totals = triangle.back();
        for (int r = static_cast<int>(triangle.size()) - 2; r >= 0; --r) {
            // Write left to right so totals[c+1] still belongs to the row below.
            for (int c = 0; c <= r; ++c) totals[c] = triangle[r][c] + min(totals[c],totals[c+1]);
        }
        return totals[0];
    }
};
```

Time **O(n²)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

The minimum route through [[2],[3,4],[6,5,7]] is 2,3,5 with sum 10.
