---
title: "130. Surrounded Regions"
subtitle: "Capture O regions that cannot reach the edge of a board."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Surrounded Regions","被围绕的区域","130","surrounded-regions","图","Graphs","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/surrounded-regions/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Capture O regions that cannot reach the edge of a board.

[LeetCode problem statement](https://leetcode.com/problems/surrounded-regions/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Mark every O reachable from a boundary O first. The unmarked O cells have no escape path and can be flipped together.

## C++ implementation

```cpp
class Solution {
public:
    void solve(vector<vector<char>>& board) {
        const int rows = board.size(), cols = board[0].size();
        queue<pair<int,int>> pending;
        auto mark = [&](int row, int col) {
            if (row < 0 || row >= rows || col < 0 || col >= cols || board[row][col] != 'O') return;
            // Mark on enqueue to visit each safe cell once.
            board[row][col] = '.';
            pending.emplace(row,col);
        };
        for (int row = 0; row < rows; ++row) { mark(row,0); mark(row,cols-1); }
        for (int col = 0; col < cols; ++col) { mark(0,col); mark(rows-1,col); }
        while (!pending.empty()) {
            auto [r,c] = pending.front();
            pending.pop();
            mark(r+1,c); mark(r-1,c); mark(r,c+1); mark(r,c-1);
        }
        // Flip unmarked O cells and restore all marked boundary-connected cells.
        for (auto& row : board) for (char& cell : row) cell = cell == '.' ? 'O' : 'X';
    }
};
```

Time **O(mn)**. Auxiliary space **O(mn)**, excluding the returned result.

## Walk through a test

An O in the corner only touches the center diagonally. Keep the corner and flip the center.
