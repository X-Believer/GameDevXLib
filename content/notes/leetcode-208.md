---
title: "208. 实现 Trie (前缀树)"
subtitle: "实现能插入单词、查询完整词和查询词前缀的字典树。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Implement Trie (Prefix Tree)","实现 Trie (前缀树)","208","implement-trie-prefix-tree","图论","Graph theory","字典树","Tries","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/implement-trie-prefix-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

实现能插入单词、查询完整词和查询词前缀的字典树。

[力扣原题与用例](https://leetcode.cn/problems/implement-trie-prefix-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

节点边代表下一字符，终止标志表示单词恰在此节点结束。查询前缀只需沿路存在，查询完整词还必须检查终止标志。

## C++ 实现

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
            // 已有的边直接复用，单词重叠的前缀只会存一份。
            if (!edge) edge = make_unique<Prefix>();
            node = edge.get();
        }
        node->word = true;
    }

    bool search(string word) {
        const Prefix* node = follow(word);
        // 路径存在只代表有同样的前缀，完整词还要看到终止标记。
        return node && node->word;
    }

    bool startsWith(string prefix) { return follow(prefix) != nullptr; }
};
```

时间复杂度为 **每次操作 O(L)**，额外空间为 **O(D)**，返回结果的空间另计。 L 是本次操作的单词或前缀长度，D 是字典中所有已插入词的总字符数上界。

## 用例走读

插入 apple 后，app 是前缀但还不是词。再插入 app 后完整词查询才成功。
