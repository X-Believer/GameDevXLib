---
title: "290. 单词规律"
subtitle: "判断模式字符与一句话中的单词是否形成一一对应。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Pattern","单词规律","290","word-pattern","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/word-pattern/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断模式字符与一句话中的单词是否形成一一对应。

[力扣原题与用例](https://leetcode.cn/problems/word-pattern/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

对齐字符和单词序列，用双向关联阻止两个字符抢占同一个词，也阻止一个字符换词。

## C++ 实现

```cpp
class Solution {
public:
    bool wordPattern(string pattern, string s) {
        istringstream input(s);
        array<size_t,256> lastLetter{};
        unordered_map<string,size_t> lastWord;
        string word;
        for (size_t i = 0; i < pattern.size(); ++i) {
            if (!(input >> word)) return false;
            auto& letter = lastLetter[static_cast<unsigned char>(pattern[i])];
            auto& prior = lastWord[word];
            // 上次同时出现才能继续沿用同一映射，另一方向的冲突也会在这里被发现。
            if (letter != prior) return false;
            letter = prior = i+1;
        }
        return !(input >> word);
    }
};
```

时间复杂度为 **O(n+L)（平均）**，额外空间为 **O(L)**，返回结果的空间另计。 n 为模式长度，L 为文本总长度。

## 用例走读

abba 与 dog cat cat dog 匹配，abba 与 dog dog dog dog 违反一一对应。
