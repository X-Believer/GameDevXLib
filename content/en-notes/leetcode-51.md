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

```cpp
class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<int> placements(n);
        vector<bool> col(n), sum(2 * n - 1), difference(2 * n - 1);
        auto place = [&](auto&& self, int row) -> void {
            if (row == n) {
                // Materialize the full board only after placing every queen.
                vector<string> board(n, string(n, '.'));
                for (int r = 0; r < n; ++r) board[r][placements[r]] = 'Q';
                result.push_back(move(board));
                return;
            }
            for (int c = 0; c < n; ++c) {
                // Squares on a diagonal share a coordinate sum or difference.
                const int a = row + c, b = row - c + n - 1;
                if (col[c] || sum[a] || difference[b]) continue;
                placements[row] = c;
                col[c] = sum[a] = difference[b] = true;
                self(self, row + 1);
                col[c] = sum[a] = difference[b] = false;
            }
        };
        place(place, 0);
        return result;
    }
};
```

Time **O(n·n!+Rn²)**. Auxiliary space **O(n)**, excluding the returned result. R counts valid layouts. Each layout is materialized as an n×n board.

## Walk through a test

Four queens have two layouts and two queens have none.
