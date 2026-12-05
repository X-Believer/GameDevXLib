---
title: "221. Maximal Square"
subtitle: "Return the maximum area of an all-one square in a binary grid."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximal Square","最大正方形","221","maximal-square","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximal-square/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximal-square.cpp"}]
---

## Problem

Return the maximum area of an all-one square in a binary grid.

[LeetCode problem statement](https://leetcode.com/problems/maximal-square/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Store the largest side ending at each bottom-right corner. The minimum of three neighboring states limits the extension. Roll rows to save space.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximal-square.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n^2)
// Space: O(n)

// DP with rolling window.
class Solution {
public:
    int maximalSquare(vector<vector<char>>& A) {
        if (A.empty()) {
            return 0;
        }
        const int m = A.size(), n = A[0].size();
        vector<vector<int>> size(2, vector<int>(n, 0));
        int max_size = 0;

        for (int j = 0; j < n; ++j) {
            size[0][j] = A[0][j] - '0';
            max_size = max(max_size, size[0][j]);
        }
        for (int i = 1; i < m; ++i) {
            size[i % 2][0] = A[i][0] - '0';
            for (int j = 1; j < n; ++j) {
                if (A[i][j] == '1') {
                    size[i % 2][j] = min(size[i % 2][j - 1],
                                         min(size[(i - 1) % 2][j],
                                             size[(i - 1) % 2][j - 1])) + 1;
                    max_size = max(max_size, size[i % 2][j]);
                } else {
                    size[i % 2][j] = 0;
                }
            }
        }
        return max_size * max_size;
    }
};
```
