---
title: "22. Generate Parentheses"
subtitle: "Enumerate all valid sequences containing n pairs of parentheses."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Generate Parentheses","括号生成","22","generate-parentheses","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/generate-parentheses/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Enumerate all valid sequences containing n pairs of parentheses.

[LeetCode problem statement](https://leetcode.com/problems/generate-parentheses/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track available openers and unmatched opens while building the output. Add a closer only when an opener is available. Deciding one character at each branch generates each valid sequence once.

## C++ implementation

```cpp
class Solution {
public:
    vector<string> generateParenthesis(int n) {
        vector<string> result;
        string path;
        auto build = [&](auto&& self, int openingsLeft, int unmatched) -> void {
            // The path holds exactly n completed pairs when both counts are exhausted.
            if (!openingsLeft && !unmatched) {
                result.push_back(path);
                return;
            }
            if (openingsLeft) {
                path.push_back('(');
                self(self, openingsLeft - 1, unmatched + 1);
                path.pop_back();
            }
            // Close only an existing opening so every prefix remains valid.
            if (unmatched) {
                path.push_back(')');
                self(self, openingsLeft, unmatched - 1);
                path.pop_back();
            }
        };
        build(build, n, 0);
        return result;
    }
};
```

Time **O(nCₙ)**. Auxiliary space **O(n)**, excluding the returned result. Cₙ is the n-th Catalan number, the count of valid bracket strings.

## Walk through a test

For n=2, the only results are (()) and ()(). A prefix with more closings than openings is never visited.
