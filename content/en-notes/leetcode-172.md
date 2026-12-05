---
title: "172. Factorial Trailing Zeroes"
subtitle: "Count the trailing decimal zeros of n factorial."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Factorial Trailing Zeroes","阶乘后的零","172","factorial-trailing-zeroes","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/factorial-trailing-zeroes/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/factorial-trailing-zeroes.cpp"}]
---

## Problem

Count the trailing decimal zeros of n factorial.

[LeetCode problem statement](https://leetcode.com/problems/factorial-trailing-zeroes/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Each zero needs a factor pair of two and five, and fives are scarcer. Sum n/5, n/25, and higher powers of five to count repeated factors.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/factorial-trailing-zeroes.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(logn) = O(1)
// Space: O(1)

class Solution {
public:
    int trailingZeroes(int n) {
        int number = 0;
        while (n > 0) {
            number += n / 5;
            n /= 5;
        }
        return number;
    }
};
```
