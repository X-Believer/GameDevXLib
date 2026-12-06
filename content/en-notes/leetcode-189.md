---
title: "189. Rotate Array"
subtitle: "Rotate an array right by k positions."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate Array","轮转数组","189","rotate-array","普通数组","Arrays","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/rotate-array/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Rotate an array right by k positions.

[LeetCode problem statement](https://leetcode.com/problems/rotate-array/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Reduce k modulo array length. Reverse the whole array and then the two sections, or follow permutation cycles while preserving any value that has not moved yet.

## C++ implementation

```cpp
class Solution {
public:
    void rotate(vector<int>& nums, int k) {
        if (nums.empty()) return;
        const size_t shift = k % nums.size();
        if (!shift) return;
        // Reverse all elements to move the suffix to the front, temporarily reversing both groups.
        reverse(nums.begin(),nums.end());
        reverse(nums.begin(),nums.begin()+shift);
        reverse(nums.begin()+shift,nums.end());
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Seven right rotations of [1,2,3,4,5] equal two, giving [4,5,1,2,3].
