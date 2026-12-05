---
title: "58. Length of Last Word"
subtitle: "Return the length of the last word."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Length of Last Word","最后一个单词的长度","58","length-of-last-word","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/length-of-last-word/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/length-of-last-word.cpp"}]
---

## Problem

Return the length of the last word.

[LeetCode problem statement](https://leetcode.com/problems/length-of-last-word/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan backward past trailing spaces, then count until a space or the start. Only the suffix needed for the answer is inspected.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/length-of-last-word.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int lengthOfLastWord(string s) {
        const auto is_space = [](const char c) { return isspace(c); };
        const auto it = find_if_not(s.rbegin(), s.rend(), is_space);
        const auto jt = find_if(it, s.rend(), is_space);
        return distance(it, jt);
    }
};
```
