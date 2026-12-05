---
title: "167. Two Sum II - Input Array Is Sorted"
subtitle: "Find a pair in a sorted array whose sum is the target, returning one-based indices."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum II - Input Array Is Sorted","两数之和 II - 输入有序数组","167","two-sum-ii-input-array-is-sorted","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum-ii-input-array-is-sorted.cpp"}]
---

## Problem

Find a pair in a sorted array whose sum is the target, returning one-based indices.

[LeetCode problem statement](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Move the left endpoint in when the sum is too low, and the right endpoint in when it is too high. Sorted order proves the discarded endpoint cannot pair with any remaining value.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/two-sum-ii-input-array-is-sorted.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int left = 0, right = numbers.size() - 1;

        while (left != right) {
            const auto sum = numbers[left] + numbers[right];
            if (sum > target) {
                --right;
            } else if (sum < target) {
                ++left;
            } else {
                return {left + 1, right + 1};
            }
        }

        return {0, 0};
    }
};
```
