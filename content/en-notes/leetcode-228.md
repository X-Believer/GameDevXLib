---
title: "228. Summary Ranges"
subtitle: "Summarize a sorted array of distinct integers as maximal consecutive ranges."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Summary Ranges","汇总区间","228","summary-ranges","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/summary-ranges/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Summarize a sorted array of distinct integers as maximal consecutive ranges.

[LeetCode problem statement](https://leetcode.com/problems/summary-ranges/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track each run's start and end, emitting at the next gap. Widen the comparison to avoid overflow at integer limits.

## C++ implementation

```cpp
class Solution {
public:
    vector<string> summaryRanges(vector<int>& nums) {
        vector<string> result;
        for (size_t begin = 0; begin < nums.size();) {
            size_t end = begin;
            // Widen before adding one so the endpoint comparison handles integer limits.
            while (end+1 < nums.size() && static_cast<long long>(nums[end])+1 == nums[end+1]) ++end;
            string range = to_string(nums[begin]);
            if (end != begin) range += "->" + to_string(nums[end]);
            result.push_back(move(range));
            begin = end+1;
        }
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[-2,-1,1,2,4] splits after -1 and 2, giving -2->-1, 1->2, and 4.
