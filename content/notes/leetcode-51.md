---
title: "51. N 皇后"
subtitle: "摆放 n 个皇后，使同行、同列、同一对角线没有冲突，输出所有棋盘。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["N-Queens","N 皇后","51","n-queens","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/n-queens/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

摆放 n 个皇后，使同行、同列、同一对角线没有冲突，输出所有棋盘。

[力扣原题与用例](https://leetcode.cn/problems/n-queens/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

每行只选一列，分别记录列和两条斜线的占用。递归退出时撤销三项占用，完整布局才转成棋盘，避免为失败分支复制整板。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<string>> solveNQueens(int n) {
        vector<vector<string>> result;
        vector<int> placements(n);
        vector<bool> col(n), sum(2 * n - 1), difference(2 * n - 1);
        auto place = [&](auto&& self, int row) -> void {
            if (row == n) {
                // 只有找到完整方案才展开成 n×n 棋盘。
                vector<string> board(n, string(n, '.'));
                for (int r = 0; r < n; ++r) board[r][placements[r]] = 'Q';
                result.push_back(move(board));
                return;
            }
            for (int c = 0; c < n; ++c) {
                // 同一条斜线上的格子具有相同的坐标和或坐标差。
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

时间复杂度为 **O(n·n!+Rn²)**，额外空间为 **O(n)**，返回结果的空间另计。 R 为完整棋盘数量。每个方案要把列下标展开为一块 n×n 棋盘。

## 用例走读

4 皇后应得到两块棋盘，2 皇后没有解。
