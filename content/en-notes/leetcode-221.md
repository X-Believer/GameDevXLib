---
title: "221. Maximal Square"
subtitle: "Return the maximum area of an all-one square in a binary grid."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximal Square","最大正方形","221","maximal-square","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximal-square/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the maximum area of an all-one square in a binary grid.

[LeetCode problem statement](https://leetcode.com/problems/maximal-square/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Store the largest side ending at each bottom-right corner. The minimum of three neighboring states limits the extension. Roll rows to save space.

## C++ implementation

```cpp
class Solution {
public:
    int maximalSquare(vector<vector<char>>& matrix) {
        const size_t width = matrix[0].size();
        vector<int> sides(width+1);
        int best = 0;
        for (const auto& row : matrix) {
            int diagonal = 0;
            for (size_t col = 1; col <= width; ++col) {
                const int above = sides[col];
                // A bottom-right 1 extends only as far as all three neighboring squares allow.
                sides[col] = row[col-1] == '1' ? 1 + min({above,sides[col-1],diagonal}) : 0;
                best = max(best,sides[col]);
                diagonal = above;
            }
        }
        return best * best;
    }
};
```

Time **O(mn)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[[1,1],[0,1]] contains three ones but its bottom-left zero prevents a 2x2 square. The area is 1.
