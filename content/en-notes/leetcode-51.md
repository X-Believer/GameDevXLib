---
title: "51. N-Queens"
subtitle: "Place n nonattacking queens and return every board."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["N-Queens","N 皇后","51","n-queens","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/n-queens/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Place n nonattacking queens and return every board.

[LeetCode problem statement](https://leetcode.com/problems/n-queens/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Choose one column per row. Reserve that column and the two diagonal keys, undo them on return, and materialize a board only when every row has a queen.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> answers;
        vector<string> board(n, string(n, '.'));
        vector<bool> columns(n), rising(2 * n - 1), falling(2 * n - 1);
        auto place = [&](auto&& self, int row) -> void {
            if (row == n) {
                answers.push_back(board);
                return;
            }
            for (int col = 0; col < n; ++col) {
                int up = row + col, down = row - col + n - 1;
                if (columns[col] || rising[up] || falling[down]) continue;
                columns[col] = rising[up] = falling[down] = true;
                board[row][col] = 'Q';
                self(self, row + 1);
                board[row][col] = '.';
                columns[col] = rising[up] = falling[down] = false;
            }
        };
        place(place, 0);
        return answers;
    }
};
```
