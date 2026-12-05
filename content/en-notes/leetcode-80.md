---
title: "80. Remove Duplicates from Sorted Array II"
subtitle: "Compact a sorted array so each value remains at most twice in the valid prefix."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted Array II","删除有序数组中的重复项 II","80","remove-duplicates-from-sorted-array-ii","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array-ii.cpp"}]
---

## Problem

Compact a sorted array so each value remains at most twice in the valid prefix.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

After two values have been written, compare each candidate to the value two positions before the write head. Equality would introduce a third copy.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-array-ii.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int removeDuplicates(vector<int>& nums) {
        if (nums.empty()) {
            return 0;
        }

        const int k = 2; // At most k duplicated.

        int left = 0;
        int right = 1;

        while (right < nums.size()) {
            if (nums[left] != nums[right] ||
                (left - k + 1 < 0 || nums[left] != nums[left - k + 1])) {
                ++left;
                nums[left] = nums[right];
            }
            ++right;
        }

        return left + 1;
    }
};
```
