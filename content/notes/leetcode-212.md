---
title: "212. 单词搜索 II"
subtitle: "从字符网格中找出词典里能用相邻格拼成的词，路径不能重复使用格子。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Search II","单词搜索 II","212","word-search-ii","字典树","Tries","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-search-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从字符网格中找出词典里能用相邻格拼成的词，路径不能重复使用格子。

[力扣原题与用例](https://leetcode.cn/problems/word-search-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把词典变成 Trie 后从每格搜索，没有对应前缀马上回退。找到一个词后移除它的终止标记，避免重复报告。

## C++ 实现

```cpp
class Solution {
    struct Prefix {
        array<unique_ptr<Prefix>,26> children{};
        int index = -1, remaining = 0;
    };
public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        Prefix root;
        for (int i = 0; i < static_cast<int>(words.size()); ++i) {
            Prefix* node = &root;
            ++node->remaining;
            for (char ch : words[i]) {
                auto& child = node->children[ch-'a'];
                if (!child) child = make_unique<Prefix>();
                node = child.get();
                ++node->remaining;
            }
            node->index = i;
        }
        vector<string> result;
        const int rows = board.size(), cols = board[0].size();
        auto visit = [&](auto&& self,int r,int c,Prefix& parent) -> int {
            if (r < 0 || r >= rows || c < 0 || c >= cols) return 0;
            char& cell = board[r][c];
            if (cell == '#') return 0;
            auto& child = parent.children[cell-'a'];
            if (!child || !child->remaining) return 0;
            int found = 0;
            if (child->index >= 0) {
                // 清除词尾记录，同一个词经另一条棋盘路径到达时也不会再次输出。
                result.push_back(words[exchange(child->index,-1)]);
                ++found;
            }
            const char saved = exchange(cell,'#');
            if (found < child->remaining) found += self(self,r+1,c,*child);
            if (found < child->remaining) found += self(self,r-1,c,*child);
            if (found < child->remaining) found += self(self,r,c+1,*child);
            if (found < child->remaining) found += self(self,r,c-1,*child);
            cell = saved;
            // 回退时扣掉找到的词。没有剩余单词的前缀可以直接跳过。
            child->remaining -= found;
            return found;
        };
        for (int r = 0; r < rows && root.remaining; ++r)
            for (int c = 0; c < cols && root.remaining; ++c) root.remaining -= visit(visit,r,c,root);
        return result;
    }
};
```

时间复杂度为 **O(D+mn·3ᴸ)**，额外空间为 **O(D+L)**，返回结果的空间另计。 D 为词典总字符数，L 为最长单词长度。深度达到当前前缀的尽头时停止搜索，已找完的前缀还会提前剪掉。

## 用例走读

棋盘一行 aba，ab 能从任一端拼出仍只输出一次，aba 也能输出。
