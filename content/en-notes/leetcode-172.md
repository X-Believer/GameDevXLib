---
title: "172. Factorial Trailing Zeroes"
subtitle: "Count the trailing decimal zeros of n factorial."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Factorial Trailing Zeroes","阶乘后的零","172","factorial-trailing-zeroes","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/factorial-trailing-zeroes/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count the trailing decimal zeros of n factorial.

[LeetCode problem statement](https://leetcode.com/problems/factorial-trailing-zeroes/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Each zero needs a factor pair of two and five, and fives are scarcer. Sum n/5, n/25, and higher powers of five to count repeated factors.

## C++ implementation

```cpp
class Solution {
public:
    int trailingZeroes(int n) {
        int count = 0;
        while (n >= 5) {
            // Each division by five counts another factor. 25 contributes in two rounds and 125 in three.
            n /= 5;
            count += n;
        }
        return count;
    }
};
```

Time **O(log(n+1))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

25! includes five multiples of 5, and 25 contributes one extra factor, for six trailing zeros.
