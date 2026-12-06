---
title: "79. 单词搜索"
subtitle: "在网格内从上下左右走出给定单词，同一路径不能重复使用格子。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Search","单词搜索","79","word-search","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-search/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在网格内从上下左右走出给定单词，同一路径不能重复使用格子。

[力扣原题与用例](https://leetcode.cn/problems/word-search/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先检查当前位置字符，再临时将此格标记为占用，向四邻接续。无论该分支是否成功，复用同一网格时都要恢复标记。

## C++ 实现

```cpp
class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        const int rows = board.size(), cols = board.front().size();
        auto search = [&](auto&& self, int r, int c, size_t index) -> bool {
            if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[index]) return false;
            if (index + 1 == word.size()) return true;
            const char saved = board[r][c];
            // 临时标记保证同一条路径内无法再次踏进此格。
            board[r][c] = '\0';
            const bool found = self(self, r+1, c, index+1) || self(self, r-1, c, index+1)
                            || self(self, r, c+1, index+1) || self(self, r, c-1, index+1);
            // 成功和失败都恢复棋盘，供后续查询或其它起点复用。
            board[r][c] = saved;
            return found;
        };
        for (int r = 0; r < rows; ++r)
            for (int c = 0; c < cols; ++c)
                if (search(search, r, c, 0)) return true;
        return false;
    }
};
```

时间复杂度为 **O(mn·3ᴸ)**，额外空间为 **O(L)**，返回结果的空间另计。 L 是待找单词的长度。首步之后，前一格已占用，每层至多向三个方向延伸。

## 用例走读

单行 AB 能拼出 AB，拼不出 ABA，因为最后一个 A 会重复使用起点。
