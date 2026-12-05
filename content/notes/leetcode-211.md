---
title: "211. 添加与搜索单词 - 数据结构设计"
subtitle: "设计支持新增单词以及带点号查询的词典，每个点可匹配任一字母。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Design Add and Search Words Data Structure","添加与搜索单词 - 数据结构设计","211","design-add-and-search-words-data-structure","字典树","Tries","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/design-add-and-search-words-data-structure/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

设计支持新增单词以及带点号查询的词典，每个点可匹配任一字母。

[力扣原题与用例](https://leetcode.cn/problems/design-add-and-search-words-data-structure/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按字符建立 Trie。普通字母沿单边查找，点号尝试所有现有子树，最后仍须命中单词结束标记。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
