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

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int totalNQueens(int n) {
        const int full = (1 << n) - 1;
        auto count = [&](auto&& self, int cols, int left, int right) -> int {
            if (cols == full) return 1;
            int choices = full & ~(cols | left | right);
            int total = 0;
            while (choices) {
                int bit = choices & -choices;
                choices ^= bit;
                total += self(self, cols | bit, ((left | bit) << 1) & full, (right | bit) >> 1);
            }
            return total;
        };
        return count(count, 0, 0, 0);
    }
};
```
