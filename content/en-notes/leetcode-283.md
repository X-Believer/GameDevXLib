---
title: "283. Move Zeroes"
subtitle: "Move zeros to the end while preserving the order of nonzero elements."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Move Zeroes","移动零","283","move-zeroes","双指针","Two pointers","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/move-zeroes/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Move zeros to the end while preserving the order of nonzero elements.

[LeetCode problem statement](https://leetcode.com/problems/move-zeroes/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Advance a write pointer for each nonzero element, then ensure the unused suffix contains zeros.

## C++ implementation

```cpp
class Solution {
public:
    void moveZeroes(vector<int>& nums) {
        size_t write = 0;
        for (int value : nums) {
            // Compact nonzero values in scan order to preserve their relative order.
            if (value) nums[write++] = value;
        }
        // Clear the unwritten suffix, which may still contain stale copies.
        fill(nums.begin()+write,nums.end(),0);
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[0,3,0,1,0] preserves 3 before 1 and moves all zeros to the end.
