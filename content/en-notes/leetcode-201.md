---
title: "201. Bitwise AND of Numbers Range"
subtitle: "Compute the bitwise AND over an inclusive integer range."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Bitwise AND of Numbers Range","数字范围按位与","201","bitwise-and-of-numbers-range","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/bitwise-and-of-numbers-range/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/bitwise-and-of-numbers-range.cpp"}]
---

## Problem

Compute the bitwise AND over an inclusive integer range.

[LeetCode problem statement](https://leetcode.com/problems/bitwise-and-of-numbers-range/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The endpoints' common high-bit prefix is fixed throughout the range. The first differing bit and the lower bits encounter zero at the boundary. Shift to the common prefix, then restore its position.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/bitwise-and-of-numbers-range.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(1)
// Space: O(1)

class Solution {
public:
    int rangeBitwiseAnd(int m, int n) {
        while (m < n) {  // Remove the last bit 1 until n <= m.
            n &= n - 1;
        }
        return n;
    }
};
```
