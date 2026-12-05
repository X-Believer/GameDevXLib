---
title: "151. Reverse Words in a String"
subtitle: "Reverse the order of words and normalize whitespace."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Words in a String","反转字符串中的单词","151","reverse-words-in-a-string","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/reverse-words-in-a-string/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reverse the order of words and normalize whitespace.

[LeetCode problem statement](https://leetcode.com/problems/reverse-words-in-a-string/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Reverse the entire character sequence and then reverse each word to restore its internal order. Compact repeated spaces to one separator between adjacent words.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    string reverseWords(string s) {
        reverse(s.begin(), s.end());
        size_t write = 0, read = 0;
        while (read < s.size()) {
            while (read < s.size() && s[read] == ' ') ++read;
            if (read == s.size()) break;
            size_t start = read;
            while (read < s.size() && s[read] != ' ') ++read;
            reverse(s.begin() + start, s.begin() + read);
            if (write) s[write++] = ' ';
            while (start < read) s[write++] = s[start++];
        }
        s.resize(write);
        return s;
    }
};
```
