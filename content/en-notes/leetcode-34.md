---
title: "34. Find First and Last Position of Element in Sorted Array"
subtitle: "Find the first and last indices of a target in a sorted array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find First and Last Position of Element in Sorted Array","在排序数组中查找元素的第一个和最后一个位置","34","find-first-and-last-position-of-element-in-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the first and last indices of a target in a sorted array.

[LeetCode problem statement](https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Find the first value at least the target and the first value greater than it. Their half-open interval is the run of duplicates. Check that the lower bound actually hits before subtracting one from the upper bound.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        auto boundary = [&](bool skipEqual) {
            int lo = 0, hi = nums.size();
            while (lo < hi) {
                const int mid = lo + (hi - lo) / 2;
                // Both half-open searches agree except on whether to skip equal values.
                if (nums[mid] < target || (skipEqual && nums[mid] == target)) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        };
        const int begin = boundary(false);
        // The lower bound may be past the end or point to a greater value.
        if (begin == static_cast<int>(nums.size()) || nums[begin] != target) return {-1,-1};
        return {begin, boundary(true) - 1};
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Searching [1,2,2,2,3] for 2 yields [1,3]. Searching for 4 yields [-1,-1].
