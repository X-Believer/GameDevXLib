---
title: "39. Combination Sum"
subtitle: "Enumerate unique combinations of positive candidates that sum to a target, allowing reuse."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Combination Sum","组合总和","39","combination-sum","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/combination-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Enumerate unique combinations of positive candidates that sum to a target, allowing reuse.

[LeetCode problem statement](https://leetcode.com/problems/combination-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Carry the first allowed index into recursion and keep the index unchanged when reusing a candidate. Nondecreasing indices prevent permutations of one combination. Sorted values also permit early stopping.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& values, int target) {
        sort(values.begin(), values.end());
        vector<vector<int>> answers;
        vector<int> path;
        auto search = [&](auto&& self, int first, int remaining) -> void {
            if (remaining == 0) {
                answers.push_back(path);
                return;
            }
            for (int i = first; i < values.size() && values[i] <= remaining; ++i) {
                path.push_back(values[i]);
                self(self, i, remaining - values[i]);
                path.pop_back();
            }
        };
        search(search, 0, target);
        return answers;
    }
};
```
