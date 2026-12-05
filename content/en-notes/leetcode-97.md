---
title: "97. Interleaving String"
subtitle: "Decide whether one string interleaves two others while preserving their orders."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Interleaving String","交错字符串","97","interleaving-string","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/interleaving-string/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether one string interleaves two others while preserving their orders.

[LeetCode problem statement](https://leetcode.com/problems/interleaving-string/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

State (i,j) records how many characters are consumed from both sources. Reach it from a valid predecessor whose next character matches. Reject unequal total length and update a rolling row in the correct direction.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    bool isInterleave(string first, string second, string target) {
        if (first.size() + second.size() != target.size()) return false;
        vector<bool> match(second.size() + 1);
        match[0] = true;
        for (int j = 1; j <= second.size(); ++j)
            match[j] = match[j - 1] && second[j - 1] == target[j - 1];
        for (int i = 1; i <= first.size(); ++i) {
            match[0] = match[0] && first[i - 1] == target[i - 1];
            for (int j = 1; j <= second.size(); ++j) {
                char next = target[i + j - 1];
                match[j] = (match[j] && first[i - 1] == next) ||
                           (match[j - 1] && second[j - 1] == next);
            }
        }
        return match.back();
    }
};
```
