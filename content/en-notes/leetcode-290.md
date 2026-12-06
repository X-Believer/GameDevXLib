---
title: "290. Word Pattern"
subtitle: "Check whether pattern letters and words form a bijection."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Word Pattern","单词规律","290","word-pattern","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/word-pattern/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether pattern letters and words form a bijection.

[LeetCode problem statement](https://leetcode.com/problems/word-pattern/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Align the sequences and maintain a two-way association. Reject conflicts in either direction.

## C++ implementation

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
            // Matching last-seen positions enforce the association in both directions.
            if (letter != prior) return false;
            letter = prior = i+1;
        }
        return !(input >> word);
    }
};
```

Time **O(n+L) expected**. Auxiliary space **O(L)**, excluding the returned result. n is the pattern length and L is the full text length.

## Walk through a test

abba matches dog cat cat dog but fails the bijection for dog dog dog dog.
