---
title: "28. Find the Index of the First Occurrence in a String"
subtitle: "Locate the first complete occurrence of a pattern in a text."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find the Index of the First Occurrence in a String","找出字符串中第一个匹配项的下标","28","find-the-index-of-the-first-occurrence-in-a-string","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Locate the first complete occurrence of a pattern in a text.

[LeetCode problem statement](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

KMP uses a prefix table to choose which already matched prefix can survive a mismatch. The text index never backtracks, so repeated prefixes do not make the search quadratic.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int strStr(string text, string pattern) {
        if (pattern.empty()) return 0;
        vector<int> prefix(pattern.size());
        for (int i = 1, j = 0; i < pattern.size(); ++i) {
            while (j && pattern[i] != pattern[j]) j = prefix[j - 1];
            if (pattern[i] == pattern[j]) ++j;
            prefix[i] = j;
        }
        for (int i = 0, j = 0; i < text.size(); ++i) {
            while (j && text[i] != pattern[j]) j = prefix[j - 1];
            if (text[i] == pattern[j]) ++j;
            if (j == pattern.size()) return i - j + 1;
        }
        return -1;
    }
};
```
