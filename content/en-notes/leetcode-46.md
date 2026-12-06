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

```cpp
class Solution {
public:
    vector<vector<int>> permute(vector<int>& nums) {
        vector<vector<int>> result;
        auto visit = [&](auto&& self, size_t slot) -> void {
            if (slot == nums.size()) {
                result.push_back(nums);
                return;
            }
            // The prefix before slot is fixed, so choices come from the unused suffix.
            for (size_t i = slot; i < nums.size(); ++i) {
                swap(nums[slot], nums[i]);
                self(self, slot + 1);
                // Restore the old suffix before trying the next sibling.
                swap(nums[slot], nums[i]);
            }
        };
        visit(visit, 0);
        return result;
    }
};
```

Time **O(n·n!)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[1,2,3] produces six distinct permutations, and the input is restored.
