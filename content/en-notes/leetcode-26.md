---
title: "26. Remove Duplicates from Sorted Array"
subtitle: "Compact a sorted array in place so each distinct value appears once in its valid prefix."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array","删除有序数组中的重复项","26","remove-duplicates-from-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-array/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array.cpp"}]
---

## Problem

Compact a sorted array in place so each distinct value appears once in its valid prefix.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-array/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The last position written is the previous accepted value. Advance the write index only when the reader finds a different value, and return the number written.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        int last = -1;
        for (const auto& num : nums) {
            if (last == -1 || nums[last] != num) {
                nums[++last] = num;
            }
        }
        return last + 1;
    }
};
```
