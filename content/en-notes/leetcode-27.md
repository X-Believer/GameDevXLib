---
title: "27. Remove Element"
subtitle: "Remove a specified value from the valid array prefix and return the new length."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Element","移除元素","27","remove-element","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-element/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-element.cpp"}]
---

## Problem

Remove a specified value from the valid array prefix and return the new length.

[LeetCode problem statement](https://leetcode.com/problems/remove-element/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Only the valid prefix matters. Keep a write index for accepted elements, or swap unwanted values with the end and inspect any element swapped in before advancing.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-element.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int removeElement(vector<int>& nums, int val) {
        int left = 0, right = nums.size();
        while (left < right) {
            if (nums[left] != val) {
                ++left;
            } else {
                swap(nums[left],  nums[--right]);
            }
        }
        return right;
    }
};
```
