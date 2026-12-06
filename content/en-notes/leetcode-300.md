---
title: "300. Longest Increasing Subsequence"
subtitle: "Find the length of the longest strictly increasing subsequence."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Increasing Subsequence","最长递增子序列","300","longest-increasing-subsequence","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-increasing-subsequence/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the length of the longest strictly increasing subsequence.

[LeetCode problem statement](https://leetcode.com/problems/longest-increasing-subsequence/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Store the smallest possible tail for each length. Use lower bound to replace the first tail at least as large as the new value.

## C++ implementation

```cpp
class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tail;
        for (int value : nums) {
            auto spot = lower_bound(tail.begin(),tail.end(),value);
            // tail[i] stores the least possible endpoint for length i+1. The whole array need not be one subsequence.
            if (spot == tail.end()) tail.push_back(value);
            else *spot = value;       // Replace an equal tail because equal values cannot extend a strictly increasing subsequence.
        }
        return tail.size();
    }
};
```

Time **O(n log n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Duplicate 2s do not increase the LIS length of [3,5,2,2,4,6], which is 3.
