---
title: "136. Single Number"
subtitle: "Find the only value that occurs once when all others occur twice."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Single Number","只出现一次的数字","136","single-number","技巧","Techniques","位运算","Bit manipulation","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/single-number/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the only value that occurs once when all others occur twice.

[LeetCode problem statement](https://leetcode.com/problems/single-number/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

XOR is order-independent and cancels equal values in pairs. Folding the whole array leaves exactly the unpaired value.

## C++ implementation

```cpp
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int remaining = 0;
        // XOR is commutative. Each equal pair cancels to zero regardless of order.
        for (int value : nums) remaining ^= value;
        return remaining;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The two copies of 8 in [8,-4,8] cancel, leaving -4.
