---
title: "52. N-Queens II"
subtitle: "Count placements of n nonattacking queens."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["N-Queens II","N 皇后 II","52","n-queens-ii","回溯","Backtracking","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/n-queens-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count placements of n nonattacking queens.

[LeetCode problem statement](https://leetcode.com/problems/n-queens-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Search by row with occupied columns and diagonals, or shift bitmasks for the next row. Count a complete placement without constructing the board strings.

## C++ implementation

```cpp
class Solution {
public:
    int totalNQueens(int n) {
        const unsigned mask = (1u << n) - 1;
        auto place = [&](auto&& self, unsigned columns, unsigned left, unsigned right) -> int {
            if (columns == mask) return 1;
            unsigned free = mask & ~(columns | left | right);
            int total = 0;
            while (free) {
                // Isolate the lowest available bit and keep the rest for sibling branches.
                const unsigned choice = free & (0u - free);
                free ^= choice;
                // Diagonal attacks shift in opposite directions for the next row. Columns stay fixed.
                total += self(self, columns | choice, (left | choice) << 1, (right | choice) >> 1);
            }
            return total;
        };
        return place(place, 0, 0, 0);
    }
};
```

Time **O(n!)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Eight queens have 92 layouts and a one-square board has exactly one.
