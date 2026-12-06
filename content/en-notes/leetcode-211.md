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

```cpp
class WordDictionary {
    struct Entry {
        array<unique_ptr<Entry>,26> next{};
        bool terminal = false;
    };
    Entry root;

    static bool match(const Entry* entry,string_view word,size_t i) {
        if (!entry) return false;
        // After the entire pattern is consumed, only a terminal node makes it a word.
        if (i == word.size()) return entry->terminal;
        if (word[i] != '.') return match(entry->next[word[i]-'a'].get(),word,i+1);
        // A dot consumes exactly one character and tries existing branches.
        for (const auto& child : entry->next) if (child && match(child.get(),word,i+1)) return true;
        return false;
    }
public:
    void addWord(string word) {
        Entry* entry = &root;
        for (char ch : word) {
            auto& next = entry->next[ch-'a'];
            if (!next) next = make_unique<Entry>();
            entry = next.get();
        }
        entry->terminal = true;
    }

    bool search(string word) { return match(&root,word,0); }
};
```

Time **O(L) add, worst-case O(min(T, L·26ʷ)) search**. Auxiliary space **O(T+L)**, excluding the returned result. L is the query length, w its wildcard count, and T the trie node count. Existing branches also bound how many nodes a search can visit.

## Walk through a test

After adding badge, b.d.e matches, but b.d. consumes only four letters and fails.
