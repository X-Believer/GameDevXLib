---
title: "392. Is Subsequence"
subtitle: "Check whether one string is a subsequence of the other."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Is Subsequence","判断子序列","392","is-subsequence","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/is-subsequence/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/is-subsequence.cpp"}]
---

## Problem

Check whether one string is a subsequence of the other.

[LeetCode problem statement](https://leetcode.com/problems/is-subsequence/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan the longer string and greedily match the next required character. Choosing its earliest match leaves maximum room for the rest.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/is-subsequence.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

// Greedy solution.
class Solution {
public:
    bool isSubsequence(string s, string t) {
        if (s.empty()) {
            return true;
        }

        int i = 0;
        for (const auto& c : t) {
            if (c == s[i]) {
                ++i;
            }
            if (i == s.length()) {
                break;
            }
        }
        return i == s.length();
    }
};
```
