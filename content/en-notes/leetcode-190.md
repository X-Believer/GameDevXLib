---
title: "190. Reverse Bits"
subtitle: "Reverse the order of bits in a 32-bit word."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Bits","颠倒二进制位","190","reverse-bits","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/reverse-bits/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reverse the order of bits in a 32-bit word.

[LeetCode problem statement](https://leetcode.com/problems/reverse-bits/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The current interface takes a nonnegative even integer and interprets all 32 bits. Shift an unsigned copy to consume low bits and feed them into the result. The fixed iteration count retains leading zeros, and the old low zero becomes a zero sign bit in the result.

## C++ implementation

```cpp
class Solution {
public:
    int reverseBits(int n) {
        uint32_t source = static_cast<uint32_t>(n);
        uint32_t reversed = 0;
        for (int i = 0; i < 32; ++i) {
            // Feed each low input bit into the result. All 32 rounds are required to reverse leading zeros too.
            reversed = (reversed << 1) | (source & 1u);
            source >>= 1;
        }
        // The official input is even, so the old low bit becomes a zero sign bit in the result.
        return static_cast<int>(reversed);
    }
};
```

Time **O(32)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The set bit of 2 starts at position 1 and moves to position 30 when reversing all 32 bits.
