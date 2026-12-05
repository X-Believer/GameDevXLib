---
title: "211. Design Add and Search Words Data Structure"
subtitle: "Build a dictionary with wildcard lookups, where a dot matches one letter."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Design Add and Search Words Data Structure","添加与搜索单词 - 数据结构设计","211","design-add-and-search-words-data-structure","字典树","Tries","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/design-add-and-search-words-data-structure/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Build a dictionary with wildcard lookups, where a dot matches one letter.

[LeetCode problem statement](https://leetcode.com/problems/design-add-and-search-words-data-structure/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use a trie. A literal follows one edge and a dot tries existing children. A match must end at a terminal node.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class WordDictionary {
    struct Trie {
        array<unique_ptr<Trie>, 26> children;
        bool word = false;
    };
    Trie root;
public:
    void addWord(string word) {
        auto* node = &root;
        for (char c : word) {
            auto& child = node->children[c - 'a'];
            if (!child) child = make_unique<Trie>();
            node = child.get();
        }
        node->word = true;
    }

    bool search(string word) {
        auto match = [&](auto&& self, const Trie* node, int i) -> bool {
            if (!node) return false;
            if (i == word.size()) return node->word;
            if (word[i] != '.') return self(self, node->children[word[i] - 'a'].get(), i + 1);
            for (const auto& child : node->children)
                if (self(self, child.get(), i + 1)) return true;
            return false;
        };
        return match(match, &root, 0);
    }
};
```
