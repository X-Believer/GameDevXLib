---
title: "392. Is Subsequence"
subtitle: "Check whether one string is a subsequence of the other."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Is Subsequence","判断子序列","392","is-subsequence","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/is-subsequence/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether one string is a subsequence of the other.

[LeetCode problem statement](https://leetcode.com/problems/is-subsequence/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan the longer string and greedily match the next required character. Choosing its earliest match leaves maximum room for the rest.

## C++ implementation

```cpp
class Solution {
public:
    bool isSubsequence(string s, string t) {
        size_t matched = 0;
        for (char ch : t) {
            // Match at the earliest usable position to leave the longest possible suffix for the remaining letters.
            if (matched < s.size() && ch == s[matched]) ++matched;
        }
        return matched == s.size();
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

ace is a subsequence of abcde, while aec breaks relative order.
