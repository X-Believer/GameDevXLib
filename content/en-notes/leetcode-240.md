---
title: "240. Search a 2D Matrix II"
subtitle: "Find a target in a matrix whose rows and columns are individually sorted."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search a 2D Matrix II","搜索二维矩阵 II","240","search-a-2d-matrix-ii","矩阵","Matrices","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/search-a-2d-matrix-ii/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find a target in a matrix whose rows and columns are individually sorted.

[LeetCode problem statement](https://leetcode.com/problems/search-a-2d-matrix-ii/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Start at top-right. Move left when the value is too high, and down when it is too low.

## C++ implementation

```cpp
class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int row = 0, col = static_cast<int>(matrix[0].size())-1;
        while (row < static_cast<int>(matrix.size()) && col >= 0) {
            int current = matrix[row][col];
            if (current == target) return true;
            // At the top-right of the remaining region, a high value eliminates a column and a low one eliminates a row.
            if (current > target) --col;
            else ++row;
        }
        return false;
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Searching for 2 in [[1,4],[2,6]] moves left from 4, then down from 1 to the target.
