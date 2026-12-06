---
title: "80. Remove Duplicates from Sorted Array II"
subtitle: "Compact a sorted array so each value remains at most twice in the valid prefix."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array II","删除有序数组中的重复项 II","80","remove-duplicates-from-sorted-array-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Compact a sorted array so each value remains at most twice in the valid prefix.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

After two values have been written, compare each candidate to the value two positions before the write head. Equality would introduce a third copy.

## C++ implementation

```cpp
class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int count = 0;
        for (int n : nums) {
            // If the second-to-last retained value equals n, the sorted prefix already ends in two copies.
            if (count < 2 || nums[count - 2] != n) nums[count++] = n;
        }
        return count;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,1,1,2,2,2] keeps the four-item prefix [1,1,2,2].
