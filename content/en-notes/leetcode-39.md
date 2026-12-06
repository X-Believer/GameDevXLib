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

```cpp
class Solution {
public:
    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
        sort(candidates.begin(), candidates.end());
        vector<vector<int>> result;
        vector<int> path;
        auto visit = [&](auto&& self, int from, int remainder) -> void {
            if (remainder == 0) {
                result.push_back(path);
                return;
            }
            for (int i = from; i < static_cast<int>(candidates.size()); ++i) {
                const int value = candidates[i];
                // Once a sorted candidate exceeds the remainder, every later one does too.
                if (value > remainder) break;
                path.push_back(value);
                // Starting again at i permits reuse while preventing reordered duplicates.
                self(self, i, remainder - value);
                path.pop_back();
            }
        };
        visit(visit, 0, target);
        return result;
    }
};
```

Time **O(s log s + V + dR)**. Auxiliary space **O(d + log s)**, excluding the returned result. s is the candidate count, V the number of recursive visits, d the maximum depth, and R the number of results. Copying one result costs at most d steps.

## Walk through a test

For [2,3,6,7] and target 7, the answers are [2,2,3] and [7].
