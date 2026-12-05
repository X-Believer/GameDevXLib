---
title: "46. Permutations"
subtitle: "Generate every permutation of a list of distinct values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Permutations","全排列","46","permutations","回溯","Backtracking","回溯","Backtracking","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/permutations/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Generate every permutation of a list of distinct values.

[LeetCode problem statement](https://leetcode.com/problems/permutations/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Swap an unused value into the current position, recurse on the suffix, then undo the swap. Restoring the order lets sibling branches share the same array.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> answers;
        auto place = [&](auto&& self, int position) -> void {
            if (position == nums.size()) {
                answers.push_back(nums);
                return;
            }
            for (int i = position; i < nums.size(); ++i) {
                swap(nums[position], nums[i]);
                self(self, position + 1);
                swap(nums[position], nums[i]);
            }
        };
        place(place, 0);
        return answers;
    }
};
```
