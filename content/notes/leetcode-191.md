---
title: "191. 位1的个数"
subtitle: "数出整数二进制表示中为 1 的位数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of 1 Bits","位1的个数","191","number-of-1-bits","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/number-of-1-bits/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/number-of-1-bits.cpp"}]
---

## 题意

数出整数二进制表示中为 1 的位数。

[力扣原题与用例](https://leetcode.cn/problems/number-of-1-bits/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一种做法是反复执行 x &= x−1，每轮清掉最低的一个 1；也可按位组累加并行计数。应按无符号位模式计算，避免算术右移影响结果。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/number-of-1-bits.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(log(logn)) = O(5)
// Space: O(1)

class Solution {
public:
    int hammingWeight(uint32_t n) {
        n = (n & 0x55555555) + ((n >> 1) & 0x55555555);
        n = (n & 0x33333333) + ((n >> 2) & 0x33333333);
        n = (n & 0x0F0F0F0F) + ((n >> 4) & 0x0F0F0F0F);
        n = (n & 0x00FF00FF) + ((n >> 8) & 0x00FF00FF);
        n = (n & 0x0000FFFF) + ((n >> 16) & 0x0000FFFF);
        return n;
    }
};
```
