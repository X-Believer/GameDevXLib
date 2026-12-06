---
title: "289. Game of Life"
subtitle: "Advance Conway's Game of Life one generation in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Game of Life","生命游戏","289","game-of-life","矩阵","Matrices","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/game-of-life/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Advance Conway's Game of Life one generation in place.

[LeetCode problem statement](https://leetcode.com/problems/game-of-life/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Preserve each old state while writing out the new state in a separate bit. Commit all new states in a second pass.

## C++ implementation

```cpp
class Solution {
public:
    void gameOfLife(vector<vector<int>>& board) {
        const int rows = board.size(), cols = board[0].size();
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            int living = 0;
            for (int rr = max(0,r-1); rr <= min(rows-1,r+1); ++rr)
                for (int cc = max(0,c-1); cc <= min(cols-1,c+1); ++cc)
                    // Read old states from the low bit even when a neighbor has already been processed.
                    if (rr != r || cc != c) living += board[rr][cc] & 1;
            const bool next = living == 3 || ((board[r][c] & 1) && living == 2);
            if (next) board[r][c] |= 2;
        }
        // Commit all next states together by discarding their old bits.
        for (auto& row : board) for (int& cell : row) cell >>= 1;
    }
};
```

Time **O(mn)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

A horizontal three-cell blinker turns vertical in one synchronous update.
