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

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    int totalNQueens(int n) {
        const int full = (1 << n) - 1;
        auto count = [&](auto&& self, int cols, int left, int right) -> int {
            if (cols == full) return 1;
            int choices = full & ~(cols | left | right);
            int total = 0;
            while (choices) {
                int bit = choices & -choices;
                choices ^= bit;
                total += self(self, cols | bit, ((left | bit) << 1) & full, (right | bit) >> 1);
            }
            return total;
        };
        return count(count, 0, 0, 0);
    }
};
```
