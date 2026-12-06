---
title: "27. Remove Element"
subtitle: "Remove a specified value from the valid array prefix and return the new length."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Element","移除元素","27","remove-element","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-element/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Remove a specified value from the valid array prefix and return the new length.

[LeetCode problem statement](https://leetcode.com/problems/remove-element/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan the array into its own prefix, advancing the write position only for retained values. Since writes never pass the current read position, in-place compaction preserves everything the scan has yet to visit.

## C++ implementation

```cpp
class Solution {
public:
    int removeElement(vector<int>& nums, int value) {
        int next = 0;
        for (const int item : nums) {
            // next is the first position after the retained prefix and advances only for kept values.
            if (item != value) nums[next++] = item;
        }
        // The caller reads only the returned prefix, so the unused suffix needs no clearing.
        return next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Removing 3 from [3,2,2,3] leaves a two-item prefix [2,2].
