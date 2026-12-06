---
title: "1. Two Sum"
subtitle: "Find two indices whose values sum to a target, using each position at most once."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum","两数之和","1","two-sum","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/two-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find two indices whose values sum to a target, using each position at most once.

[LeetCode problem statement](https://leetcode.com/problems/two-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

At x, look up target−x among earlier indices before inserting x. This order permits equal values at different positions and prevents using the current position twice.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // The map holds earlier positions only, so a match always uses two indices.
        unordered_map<long long, int> seen;
        for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
            const long long need = static_cast<long long>(target) - nums[i];
            if (auto it = seen.find(need); it != seen.end()) return {it->second, i};
            // Record this value after the lookup so equal values at distinct positions can pair.
            seen.emplace(nums[i], i);
        }
        return {};
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result. n is the array length.

## Walk through a test

With `[3,3]` and target `6`, the second `3` finds its complement `3` at index `0` and returns `[0,1]`.
