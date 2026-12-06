---
title: "118. Pascal's Triangle"
subtitle: "Generate the first rows of Pascal's triangle."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pascal's Triangle","杨辉三角","118","pascals-triangle","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/pascals-triangle/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Generate the first rows of Pascal's triangle.

[LeetCode problem statement](https://leetcode.com/problems/pascals-triangle/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Keep each edge at one and obtain interior values from their two parents in the previous row. The returned rows themselves provide the needed history.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> generate(int numRows) {
        vector<vector<int>> result;
        for (int row = 0; row < numRows; ++row) {
            vector<int> next(row + 1, 1);
            // Both endpoints are 1. Interior entries sum adjacent values from the previous row.
            for (int col = 1; col < row; ++col)
                next[col] = result.back()[col - 1] + result.back()[col];
            result.push_back(move(next));
        }
        return result;
    }
};
```

Time **O(n²)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The fourth row is [1,3,3,1].
