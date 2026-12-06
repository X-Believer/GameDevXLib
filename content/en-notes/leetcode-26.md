---
title: "26. Remove Duplicates from Sorted Array"
subtitle: "Compact a sorted array in place so each distinct value appears once in its valid prefix."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array","删除有序数组中的重复项","26","remove-duplicates-from-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-array/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Compact a sorted array in place so each distinct value appears once in its valid prefix.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The last position written is the previous accepted value. Advance the write index only when the reader finds a different value, and return the number written.

## C++ implementation

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int saved = 0;
        for (int value : nums) {
            // In sorted input equal values are adjacent, so the retained prefix's end is enough.
            if (saved == 0 || nums[saved - 1] != value) {
                nums[saved] = value;
                ++saved;
            }
        }
        // Return the prefix length. Writes never pass the current read position.
        return saved;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[0,0,1,1,2] returns 3 and leaves 0, 1, 2 as its valid prefix.
