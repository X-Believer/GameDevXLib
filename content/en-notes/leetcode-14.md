---
title: "14. Longest Common Prefix"
subtitle: "Find the prefix shared by all strings in a collection."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Prefix","最长公共前缀","14","longest-common-prefix","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-common-prefix/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-prefix.cpp"}]
---

## Problem

Find the prefix shared by all strings in a collection.

[LeetCode problem statement](https://leetcode.com/problems/longest-common-prefix/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan one column at a time until a string ends or a character differs. The preceding columns form the answer. An empty string and a complete prefix of another string exercise the stopping rule.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/longest-common-prefix.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n * k), k is the length of the common prefix
// Space: O(1)

class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {
        if (strs.empty()) {
            return "";
        }

        for (int i = 0; i < strs[0].length(); ++i) {
            for (const auto& str : strs) {
                if (i >= str.length() || str[i] != strs[0][i]) {
                    return strs[0].substr(0, i);
                }
            }
        }
        return strs[0];
    }
};
```
