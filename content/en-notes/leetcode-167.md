---
title: "167. Two Sum II - Input Array Is Sorted"
subtitle: "Find a pair in a sorted array whose sum is the target, returning one-based indices."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum II - Input Array Is Sorted","两数之和 II - 输入有序数组","167","two-sum-ii-input-array-is-sorted","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find a pair in a sorted array whose sum is the target, returning one-based indices.

[LeetCode problem statement](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Move the left endpoint in when the sum is too low, and the right endpoint in when it is too high. Sorted order proves the discarded endpoint cannot pair with any remaining value.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int lo = 0, hi = numbers.size()-1;
        while (lo < hi) {
            const int sum = numbers[lo] + numbers[hi];
            if (sum == target) return {lo+1,hi+1};
            // A low sum rules out pairing lo with any smaller right endpoint. A high sum symmetrically rules out hi.
            if (sum < target) ++lo;
            else --hi;
        }
        return {};
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

With [2,7,11,15] and target 9, return the one-based indices [1,2].
