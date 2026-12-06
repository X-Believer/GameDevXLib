---
title: "67. Add Binary"
subtitle: "Add two binary strings and return a binary string."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Add Binary","二进制求和","67","add-binary","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/add-binary/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Add two binary strings and return a binary string.

[LeetCode problem statement](https://leetcode.com/problems/add-binary/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Work from their least significant ends, writing the low bit and carrying the high bit. Include a final carry even after both input strings are exhausted.

## C++ implementation

```cpp
class Solution {
public:
    string addBinary(string a, string b) {
        size_t i = a.size(), j = b.size();
        int carry = 0;
        string reversed;
        // Align the strings at the right, using zeros above the shorter input.
        while (i || j || carry) {
            int column = carry;
            if (i) column += a[--i] - '0';
            if (j) column += b[--j] - '0';
            reversed.push_back('0' + column % 2);
            carry = column / 2;
        }
        // The first digit computed is the least significant, so reverse the output once.
        reverse(reversed.begin(), reversed.end());
        return reversed;
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

111 plus 1 yields 1000 because the final carry becomes a new digit.
