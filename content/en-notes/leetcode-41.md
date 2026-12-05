---
title: "41. First Missing Positive"
subtitle: "Find the smallest missing positive in linear time and constant extra space."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["First Missing Positive","缺失的第一个正数","41","first-missing-positive","普通数组","Arrays","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/first-missing-positive/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/first-missing-positive.cpp"}]
---

## Problem

Find the smallest missing positive in linear time and constant extra space.

[LeetCode problem statement](https://leetcode.com/problems/first-missing-positive/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

The answer lies between 1 and n+1. Use the array as its own index table and place x at x−1 when valid. Stop swapping if the destination already holds x, then find the first mismatch.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/first-missing-positive.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        for (int i = 0; i < size(nums); ++i) {
            while (1 <= nums[i] && nums[i] <= size(nums) && nums[nums[i] - 1] != nums[i]) {
                swap(nums[nums[i] - 1], nums[i]);
            }
        }
        for (int i = 0; i < size(nums); ++i) {
            if (nums[i] != i + 1) {
                return i + 1;
            }
        }
        return size(nums) + 1;
    }
};
```
