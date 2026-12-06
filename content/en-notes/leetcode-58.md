---
title: "58. Length of Last Word"
subtitle: "Return the length of the last word."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Length of Last Word","最后一个单词的长度","58","length-of-last-word","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/length-of-last-word/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the length of the last word.

[LeetCode problem statement](https://leetcode.com/problems/length-of-last-word/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan backward past trailing spaces, then count until a space or the start. Only the suffix needed for the answer is inspected.

## C++ implementation

```cpp
class Solution {
public:
    int lengthOfLastWord(string s) {
        size_t end = s.size();
        // Use an exclusive endpoint and skip trailing spaces before measuring the word.
        while (end && s[end - 1] == ' ') --end;
        size_t begin = end;
        while (begin && s[begin - 1] != ' ') --begin;
        return static_cast<int>(end - begin);
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Trailing spaces after world leave its length at 5.
