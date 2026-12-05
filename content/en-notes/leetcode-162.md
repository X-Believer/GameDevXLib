---
title: "162. Find Peak Element"
subtitle: "Find a local peak treating positions beyond the ends as negative infinity."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Peak Element","寻找峰值","162","find-peak-element","二分查找","Binary search","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/find-peak-element/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-peak-element.cpp"}]
---

## Problem

Find a local peak treating positions beyond the ends as negative infinity.

[LeetCode problem statement](https://leetcode.com/problems/find-peak-element/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare the midpoint to its right neighbor. An uphill slope guarantees a candidate to the right, while a downhill slope keeps one at or left of the midpoint. Unequal adjacent values rule out plateaus.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/find-peak-element.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(logn)
// Space: O(1)

class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int left = 0, right = nums.size() - 1;

        while (left < right) {
            const auto mid = left + (right - left) / 2;
            if (nums[mid] > nums[mid + 1]) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }

        return left;
    }
};
```
