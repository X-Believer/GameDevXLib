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

```cpp
class Solution {
public:
    int strStr(string text, string pattern) {
        if (pattern.empty()) return 0;
        vector<size_t> border(pattern.size());
        auto extend = [&](size_t matched, char ch) {
            // On a mismatch, preserve the longest usable prefix-suffix and retry the same character.
            while (matched && ch != pattern[matched]) matched = border[matched - 1];
            return matched + (ch == pattern[matched]);
        };
        for (size_t i = 1; i < pattern.size(); ++i) border[i] = extend(border[i - 1], pattern[i]);
        size_t matched = 0;
        for (size_t i = 0; i < text.size(); ++i) {
            // Searching the text uses the same failure transitions as building the table.
            matched = extend(matched, text[i]);
            if (matched == pattern.size()) return static_cast<int>(i + 1 - matched);
        }
        return -1;
    }
};
```

Time **O(n+m)**. Auxiliary space **O(m)**, excluding the returned result.

## Walk through a test

Searching ababac for abac reuses an overlap after a mismatch and finds index 2.
