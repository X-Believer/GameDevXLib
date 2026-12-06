---
title: "14. Longest Common Prefix"
subtitle: "Find the prefix shared by all strings in a collection."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Prefix","最长公共前缀","14","longest-common-prefix","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-common-prefix/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the prefix shared by all strings in a collection.

[LeetCode problem statement](https://leetcode.com/problems/longest-common-prefix/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan one column at a time until a string ends or a character differs. The preceding columns form the answer. An empty string and a complete prefix of another string exercise the stopping rule.

## C++ implementation

```cpp
class Solution {
public:
    string longestCommonPrefix(vector<string>& strings) {
        if (strings.empty()) return {};
        const auto& first = strings.front();
        for (size_t column = 0; column < first.size(); ++column) {
            for (size_t row = 1; row < strings.size(); ++row) {
                // Extend only after the whole column agrees, and stop at a shorter string's end.
                if (column >= strings[row].size() || strings[row][column] != first[column]) {
                    return first.substr(0, column);
                }
            }
        }
        return first;
    }
};
```

Time **O(kp)**. Auxiliary space **O(1)**, excluding the returned result. k is the string count and p is the length of the first string, which bounds the inspected columns.

## Walk through a test

The third column ends the scan for flow, flower, and fl. The common prefix is fl.
