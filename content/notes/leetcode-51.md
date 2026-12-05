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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
