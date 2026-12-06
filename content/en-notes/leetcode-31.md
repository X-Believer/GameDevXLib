---
title: "31. Next Permutation"
subtitle: "Transform a permutation into its next lexicographic arrangement, wrapping at the maximum."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Next Permutation","下一个排列","31","next-permutation","技巧","Techniques","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/next-permutation/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Transform a permutation into its next lexicographic arrangement, wrapping at the maximum.

[LeetCode problem statement](https://leetcode.com/problems/next-permutation/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Find the rightmost ascent, swap its pivot with the smallest greater suffix value, and reverse the suffix into ascending order. This makes the increase as small as possible.

## C++ implementation

```cpp
class Solution {
public:
    void nextPermutation(vector<int>& nums) {
        int pivot = static_cast<int>(nums.size()) - 2;
        // The suffix after the rightmost ascent is already in its largest order.
        while (pivot >= 0 && nums[pivot] >= nums[pivot + 1]) --pivot;
        if (pivot >= 0) {
            int successor = nums.size() - 1;
            // The first strictly greater value from the end increases the prefix by the least amount.
            while (nums[successor] <= nums[pivot]) --successor;
            swap(nums[pivot], nums[successor]);
        }
        // Reversing the still-descending suffix gives the smallest possible tail.
        reverse(nums.begin() + pivot + 1, nums.end());
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The next permutation of [1,3,2] is [2,1,3], including the reordered suffix.
