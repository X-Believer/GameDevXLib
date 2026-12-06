---
title: "33. Search in Rotated Sorted Array"
subtitle: "Search for an index in a rotated sorted array with distinct values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search in Rotated Sorted Array","搜索旋转排序数组","33","search-in-rotated-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/search-in-rotated-sorted-array/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Search for an index in a rotated sorted array with distinct values.

[LeetCode problem statement](https://leetcode.com/problems/search-in-rotated-sorted-array/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

At least one half is in sorted order. Use that half's bounds to decide whether to keep it or discard it. Handle an exact midpoint match before testing the ranges.

## C++ implementation

```cpp
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int low = 0, high = static_cast<int>(nums.size()) - 1;
        while (low <= high) {
            const int mid = low + (high - low) / 2;
            if (nums[mid] == target) return mid;
            // With distinct elements, at least one half is sorted and its endpoints decide membership.
            if (nums[low] <= nums[mid]) {
                if (nums[low] <= target && target < nums[mid]) high = mid - 1;
                else low = mid + 1;
            } else {
                if (nums[mid] < target && target <= nums[high]) low = mid + 1;
                else high = mid - 1;
            }
        }
        return -1;
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [4,5,6,7,0,1,2], discard the left sorted segment when looking for 0 and return 4.
