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

```cpp
class WordDictionary {
    struct Entry {
        array<unique_ptr<Entry>,26> next{};
        bool terminal = false;
    };
    Entry root;

    static bool match(const Entry* entry,string_view word,size_t i) {
        if (!entry) return false;
        // 必须消耗完整查询并到达词尾，恰好匹配前缀也无法安置更多字符。
        if (i == word.size()) return entry->terminal;
        if (word[i] != '.') return match(entry->next[word[i]-'a'].get(),word,i+1);
        // 点号恰好吃一个字符，只查看已经存在的分支。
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

时间复杂度为 **添加 O(L)，查询最坏遍历 O(min(T, L·26ʷ)) 个节点**，额外空间为 **O(T+L)**，返回结果的空间另计。 L 为查询长度，w 为其中点号数量，T 为 Trie 的节点数。实际访问数同时会被现有分支数量限制。

## 用例走读

加入 badge 后 b.d.e 匹配，但 b.d. 只消耗了四位，查询失败。
