---
title: "36. Valid Sudoku"
subtitle: "Check whether filled Sudoku cells violate a row, column, or box constraint."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Sudoku","有效的数独","36","valid-sudoku","矩阵","Matrices","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/valid-sudoku/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether filled Sudoku cells violate a row, column, or box constraint.

[LeetCode problem statement](https://leetcode.com/problems/valid-sudoku/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Skip empty cells and record every digit in its row, column, and box. The box can be indexed by (r/3)×3+c/3. A repeat in any one group makes the board invalid.

## C++ implementation

```cpp
class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        array<int, 9> rows{}, columns{}, boxes{};
        for (int r = 0; r < 9; ++r) {
            for (int c = 0; c < 9; ++c) {
                const char value = board[r][c];
                if (value == '.') continue;
                const int bit = 1 << (value - '1');
                const int box = (r / 3) * 3 + c / 3;
                // Register digits independently in their row, column, and box.
                if ((rows[r] | columns[c] | boxes[box]) & bit) return false;
                rows[r] |= bit;
                columns[c] |= bit;
                boxes[box] |= bit;
            }
        }
        return true;
    }
};
```

Time **O(81)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Two 5s in different rows and columns of the same box still conflict.
