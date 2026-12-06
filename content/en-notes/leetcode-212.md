---
title: "212. Word Search II"
subtitle: "Find dictionary words spelled by adjacent cells, with no cell reuse within a path."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Search II","单词搜索 II","212","word-search-ii","字典树","Tries","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/word-search-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find dictionary words spelled by adjacent cells, with no cell reuse within a path.

[LeetCode problem statement](https://leetcode.com/problems/word-search-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use a trie to reject impossible prefixes during DFS. Clear a terminal match once emitted.

## C++ implementation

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
                // Clear a reported terminal so alternate board paths cannot emit the word twice.
                result.push_back(words[exchange(child->index,-1)]);
                ++found;
            }
            const char saved = exchange(cell,'#');
            if (found < child->remaining) found += self(self,r+1,c,*child);
            if (found < child->remaining) found += self(self,r-1,c,*child);
            if (found < child->remaining) found += self(self,r,c+1,*child);
            if (found < child->remaining) found += self(self,r,c-1,*child);
            cell = saved;
            // Deduct emitted words on return so exhausted prefixes can be skipped.
            child->remaining -= found;
            return found;
        };
        for (int r = 0; r < rows && root.remaining; ++r)
            for (int c = 0; c < cols && root.remaining; ++c) root.remaining -= visit(visit,r,c,root);
        return result;
    }
};
```

Time **O(D+mn·3ᴸ)**. Auxiliary space **O(D+L)**, excluding the returned result. D is total dictionary length and L the longest word. The search stops at missing or exhausted prefixes.

## Walk through a test

The row aba spells ab from either end but emits it once, alongside aba.
