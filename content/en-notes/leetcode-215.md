---
title: "215. Kth Largest Element in an Array"
subtitle: "Find the value at rank K in descending order."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Kth Largest Element in an Array","数组中的第K个最大元素","215","kth-largest-element-in-an-array","堆","Heaps","堆","Heaps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/kth-largest-element-in-an-array/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the value at rank K in descending order.

[LeetCode problem statement](https://leetcode.com/problems/kth-largest-element-in-an-array/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Partition the active interval into values above, equal to, and below a random pivot. Return the pivot when the target rank lies inside its equal block, or keep just the block containing the rank. Random pivots give linear expected work, while repeatedly choosing extremes can still take quadratic time.

## C++ implementation

```cpp
class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        mt19937 random(random_device{}());
        int begin = 0, end = nums.size();
        const int rank = k-1;
        while (begin < end) {
            const int pivot = nums[uniform_int_distribution<int>(begin,end-1)(random)];
            int greaterEnd = begin, scan = begin, lessBegin = end;
            // Partition into greater, equal, and smaller blocks. The equality block avoids repeated work on duplicates.
            while (scan < lessBegin) {
                if (nums[scan] > pivot) swap(nums[greaterEnd++],nums[scan++]);
                else if (nums[scan] < pivot) swap(nums[scan],nums[--lessBegin]);
                else ++scan;
            }
            if (rank < greaterEnd) end = greaterEnd;
            else if (rank >= lessBegin) begin = lessBegin;
            else return pivot;
        }
        return nums[rank];
    }
};
```

Time **O(n) expected**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The third-largest element of [5,3,5,1,5] is 5, inside the equal block.
