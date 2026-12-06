---
title: "201. Bitwise AND of Numbers Range"
subtitle: "Compute the bitwise AND over an inclusive integer range."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Bitwise AND of Numbers Range","数字范围按位与","201","bitwise-and-of-numbers-range","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/bitwise-and-of-numbers-range/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Compute the bitwise AND over an inclusive integer range.

[LeetCode problem statement](https://leetcode.com/problems/bitwise-and-of-numbers-range/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Repeatedly clear the highest endpoint's lowest set bit. While the reduced endpoint exceeds left, each cleared bit varies somewhere in the original interval. Once the endpoints meet or cross, the retained bits are their common high prefix.

## C++ implementation

```cpp
class Solution {
public:
    int rangeBitwiseAnd(int left, int right) {
        // Clear the low set bit while the right endpoint is still above left, converging on the shared high prefix.
        while (right > left) right &= right - 1;
        // After clearing varying low bits, only the common high prefix remains.
        return right;
    }
};
```

Time **O(b)**. Auxiliary space **O(1)**, excluding the returned result. b is the integer bit width. Each iteration clears a bit.

## Walk through a test

In [5,7], only the bit at value 4 is set throughout.
