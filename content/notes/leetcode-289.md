---
title: "289. 生命游戏"
subtitle: "在原网格里同步更新生命游戏的一代。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Game of Life","生命游戏","289","game-of-life","矩阵","Matrices","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/game-of-life/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在原网格里同步更新生命游戏的一代。

[力扣原题与用例](https://leetcode.cn/problems/game-of-life/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

计算某格时仍要读所有格的旧状态。把旧位和新位同时编码，读完邻居后再统一替换。

## C++ 实现

```cpp
class Solution {
public:
    void gameOfLife(vector<vector<int>>& board) {
        const int rows = board.size(), cols = board[0].size();
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            int living = 0;
            for (int rr = max(0,r-1); rr <= min(rows-1,r+1); ++rr)
                for (int cc = max(0,c-1); cc <= min(cols-1,c+1); ++cc)
                    // 低位保留旧状态，邻居即使算过也不会影响当前代计数。
                    if (rr != r || cc != c) living += board[rr][cc] & 1;
            const bool next = living == 3 || ((board[r][c] & 1) && living == 2);
            if (next) board[r][c] |= 2;
        }
        // 所有新状态都确定后，再统一扔掉旧位，完成同步更新。
        for (auto& row : board) for (int& cell : row) cell >>= 1;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

3×3 棋盘中横向三个相邻活格更新后变为竖向三个活格。
