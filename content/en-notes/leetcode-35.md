---
title: "35. Search Insert Position"
subtitle: "Return the index of a target in a sorted array, or its insertion position."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search Insert Position","搜索插入位置","35","search-insert-position","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/search-insert-position/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the index of a target in a sorted array, or its insertion position.

[LeetCode problem statement](https://leetcode.com/problems/search-insert-position/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Search for the first element at least the target. A half-open search allows the end index as a result and covers both empty input and targets larger than every element.

## C++ implementation

```cpp
class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        int lo = 0;
        int hi = nums.size();
        // Use a half-open interval so the initial high bound also represents an append.
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;        // Keep mid when it equals the target.
        }
        return lo;
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [1,3,5], 6 belongs at index 3 and 3 already sits at index 1.
