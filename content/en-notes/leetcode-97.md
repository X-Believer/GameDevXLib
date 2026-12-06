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

```cpp
class Solution {
public:
    bool isInterleave(string first, string second, string target) {
        if (first.size() + second.size() != target.size()) return false;
        vector<bool> reachable(second.size() + 1);
        reachable[0] = true;
        for (size_t j = 1; j <= second.size(); ++j)
            reachable[j] = reachable[j - 1] && second[j - 1] == target[j - 1];
        for (size_t i = 1; i <= first.size(); ++i) {
            reachable[0] = reachable[0] && first[i - 1] == target[i - 1];
            for (size_t j = 1; j <= second.size(); ++j) {
                const char last = target[i + j - 1];
                // The current slot still belongs to the previous row. The left slot already belongs to the current row.
                reachable[j] = (reachable[j] && first[i - 1] == last) ||
                               (reachable[j - 1] && second[j - 1] == last);
            }
        }
        return reachable.back();
    }
};
```

Time **O(mn+m+n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

ab and cd interleave into acbd. adbc reverses the relative order of c and d.
