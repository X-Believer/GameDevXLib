---
title: "52. N 皇后 II"
subtitle: "与 N 皇后相同的摆放约束下只求解的数量。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["N-Queens II","N 皇后 II","52","n-queens-ii","回溯","Backtracking","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/n-queens-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

与 N 皇后相同的摆放约束下只求解的数量。

[力扣原题与用例](https://leetcode.cn/problems/n-queens-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

沿行搜索时维护列和对角线集合，也可用位掩码移位表示下一行的攻击位置。到达末行之后只加计数，无须保留棋盘。

## C++ 实现

```cpp
class Solution {
public:
    int totalNQueens(int n) {
        const unsigned mask = (1u << n) - 1;
        auto place = [&](auto&& self, unsigned columns, unsigned left, unsigned right) -> int {
            if (columns == mask) return 1;
            unsigned free = mask & ~(columns | left | right);
            int total = 0;
            while (free) {
                // 隔出最右的可用列，余下位留给同一行后续分支。
                const unsigned choice = free & (0u - free);
                free ^= choice;
                // 下一行的两种斜线攻击方向相反，列占用则保持原位。
                total += self(self, columns | choice, (left | choice) << 1, (right | choice) >> 1);
            }
            return total;
        };
        return place(place, 0, 0, 0);
    }
};
```

时间复杂度为 **O(n!)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

8 皇后应统计到 92 种布局。1 皇后只有 1 种。
