---
title: "36. 有效的数独"
subtitle: "检查数独当前已填的格子是否发生行、列或宫冲突。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Sudoku","有效的数独","36","valid-sudoku","矩阵","Matrices","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/valid-sudoku/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

检查数独当前已填的格子是否发生行、列或宫冲突。

[力扣原题与用例](https://leetcode.cn/problems/valid-sudoku/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

跳过空格，将数值分别登记在所属行、列、宫。宫号可由 (r/3)×3+c/3 计算；任意一次重复都足以判非法。

## C++ 实现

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
                // 三个集合独立登记。只要其中一个已包含当前数字就发生冲突。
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

时间复杂度为 **O(81)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

同一个九宫格不同的行和列都填 5，行列检查可通过，宫内仍应判为重复。
