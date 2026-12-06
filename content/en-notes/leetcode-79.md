---
title: "79. Word Search"
subtitle: "Find a word by orthogonal moves on a board without reusing a cell in one path."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Search","单词搜索","79","word-search","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/word-search/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find a word by orthogonal moves on a board without reusing a cell in one path.

[LeetCode problem statement](https://leetcode.com/problems/word-search/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Check the current character, mark the cell for this path, and search its neighbors. Restore the mark when unwinding so other paths can use the same board.

## C++ implementation

```cpp
class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        const int rows = board.size(), cols = board.front().size();
        auto search = [&](auto&& self, int r, int c, size_t index) -> bool {
            if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] != word[index]) return false;
            if (index + 1 == word.size()) return true;
            const char saved = board[r][c];
            // Mark the cell so this path cannot revisit it.
            board[r][c] = '\0';
            const bool found = self(self, r+1, c, index+1) || self(self, r-1, c, index+1)
                            || self(self, r, c+1, index+1) || self(self, r, c-1, index+1);
            // Restore the board on success and failure so future starts see the original grid.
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

Time **O(mn·3ᴸ)**. Auxiliary space **O(L)**, excluding the returned result. L is the word length. After the first step, the preceding cell is occupied and leaves at most three directions.

## Walk through a test

The row AB can spell AB but cannot spell ABA without reusing the first cell.
