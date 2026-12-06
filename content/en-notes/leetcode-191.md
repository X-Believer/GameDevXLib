---
title: "191. Number of 1 Bits"
subtitle: "Count set bits in an integer word."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of 1 Bits","位1的个数","191","number-of-1-bits","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/number-of-1-bits/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count set bits in an integer word.

[LeetCode problem statement](https://leetcode.com/problems/number-of-1-bits/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Clearing the lowest set bit with x &= x−1 counts one per iteration, while parallel bit groups can aggregate the same count. Work with the unsigned bit pattern.

## C++ implementation

```cpp
class Solution {
public:
    int hammingWeight(int n) {
        uint32_t bits = static_cast<uint32_t>(n);
        int count = 0;
        while (bits != 0) {
            // Subtracting one flips the lowest set bit and its suffix. AND clears exactly that set bit.
            bits &= bits-1;
            ++count;
        }
        return count;
    }
};
```

Time **O(b)**. Auxiliary space **O(1)**, excluding the returned result. b is the number of set bits in the input.

## Walk through a test

0b101100 has three set bits and each iteration removes one.
