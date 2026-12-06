---
title: "137. Single Number II"
subtitle: "Find the value occurring once when others occur three times."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Single Number II","只出现一次的数字 II","137","single-number-ii","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/single-number-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the value occurring once when others occur three times.

[LeetCode problem statement](https://leetcode.com/problems/single-number-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Track every bit in parallel with two masks. The first occurrence sets once, the second moves that bit to twice, and the third clears both. The sign bit follows the same transitions as any other bit.

## C++ implementation

```cpp
class Solution {
public:
    int singleNumber(vector<int>& nums) {
        int once = 0, twice = 0;
        for (int value : nums) {
            // Each bit cycles through states 00, 01, and 10. Bits seen once remain in once.
            const int newOnce = (once ^ value) & ~twice;
            // Use the updated once mask so a bit can never occupy both counts.
            twice = (twice ^ value) & ~newOnce;
            once = newOnce;
        }
        return once;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [-7,5,5,5], the sign bit participates like any other and the answer is -7.
