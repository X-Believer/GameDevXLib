---
title: "162. Find Peak Element"
subtitle: "Find a local peak treating positions beyond the ends as negative infinity."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Peak Element","寻找峰值","162","find-peak-element","二分查找","Binary search","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-peak-element/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find a local peak treating positions beyond the ends as negative infinity.

[LeetCode problem statement](https://leetcode.com/problems/find-peak-element/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare the midpoint to its right neighbor. An uphill slope guarantees a candidate to the right, while a downhill slope keeps one at or left of the midpoint. Unequal adjacent values rule out plateaus.

## C++ implementation

```cpp
class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int lo = 0, hi = nums.size()-1;
        while (lo < hi) {
            int mid = lo + (hi-lo)/2;
            // The uphill direction guarantees a peak somewhere on that side of the interval.
            if (nums[mid] < nums[mid+1]) lo = mid+1;
            else hi = mid;
        }
        return lo;
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,2,3] rises to the end, where the outside sentinel makes index 2 a peak.
