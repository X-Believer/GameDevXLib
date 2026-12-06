---
title: "153. Find Minimum in Rotated Sorted Array"
subtitle: "Find the minimum in a rotated sorted array with distinct values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Minimum in Rotated Sorted Array","寻找旋转排序数组中的最小值","153","find-minimum-in-rotated-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the minimum in a rotated sorted array with distinct values.

[LeetCode problem statement](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare the midpoint to the rightmost element. A larger midpoint puts the minimum strictly right. Otherwise keep the midpoint in the candidate interval until one element remains.

## C++ implementation

```cpp
class Solution {
public:
    int findMin(vector<int>& nums) {
        int lo = 0, hi = nums.size()-1;
        while (lo < hi) {
            const int mid = lo + (hi-lo)/2;
            // A midpoint above the right edge puts the rotation break to its right. Otherwise retain mid.
            if (nums[mid] > nums[hi]) lo = mid+1;
            else hi = mid;
        }
        return nums[lo];
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The midpoint of [4,5,1,2,3] is the minimum and must remain in the search.
