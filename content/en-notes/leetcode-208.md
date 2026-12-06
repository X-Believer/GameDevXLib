---
title: "208. Implement Trie (Prefix Tree)"
subtitle: "Implement a trie supporting insertion, exact lookup, and prefix lookup."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Implement Trie (Prefix Tree)","实现 Trie (前缀树)","208","implement-trie-prefix-tree","图论","Graph theory","字典树","Tries","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/implement-trie-prefix-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Implement a trie supporting insertion, exact lookup, and prefix lookup.

[LeetCode problem statement](https://leetcode.com/problems/implement-trie-prefix-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Edges represent next characters and a terminal flag marks a complete word. Prefix lookup only needs the path to exist, while exact lookup also tests the flag.

## C++ implementation

```cpp
class Trie {
    struct Prefix {
        array<unique_ptr<Prefix>,26> next{};
        bool word = false;
    };
    Prefix root;
    const Prefix* follow(string_view text) const {
        const Prefix* node = &root;
        for (char ch : text) {
            node = node->next[ch-'a'].get();
            if (!node) return nullptr;
        }
        return node;
    }
public:
    void insert(string word) {
        Prefix* node = &root;
        for (char ch : word) {
            auto& edge = node->next[ch-'a'];
            // Reuse existing edges so overlapping prefixes share storage.
            if (!edge) edge = make_unique<Prefix>();
            node = edge.get();
        }
        node->word = true;
    }

    bool search(string word) {
        const Prefix* node = follow(word);
        // A path establishes a prefix. A full word also requires a terminal marker.
        return node && node->word;
    }

    bool startsWith(string prefix) { return follow(prefix) != nullptr; }
};
```

Time **O(L) per operation**. Auxiliary space **O(D)**, excluding the returned result. L is the current word or prefix length, and D bounds the total inserted character count.

## Walk through a test

After inserting apple, app is only a prefix. It becomes a word after its own insertion.
