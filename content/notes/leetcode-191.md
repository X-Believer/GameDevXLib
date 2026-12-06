---
title: "191. 位1的个数"
subtitle: "数出整数二进制表示中为 1 的位数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of 1 Bits","位1的个数","191","number-of-1-bits","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/number-of-1-bits/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

数出整数二进制表示中为 1 的位数。

[力扣原题与用例](https://leetcode.cn/problems/number-of-1-bits/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

一种做法是反复执行 x &= x−1，每轮清掉最低的一个 1；也可按位组累加并行计数。应按无符号位模式计算，避免算术右移影响结果。

## C++ 实现

```cpp
class Solution {
public:
    int hammingWeight(int n) {
        uint32_t bits = static_cast<uint32_t>(n);
        int count = 0;
        while (bits != 0) {
            // 减一会翻转最低的 1 及其右侧位。再与原数按位与，只清除这个 1。
            bits &= bits-1;
            ++count;
        }
        return count;
    }
};
```

时间复杂度为 **O(b)**，额外空间为 **O(1)**，返回结果的空间另计。 b 为输入中置为 1 的位数。

## 用例走读

0b101100 共有三个 1，每次循环清除其中一个。
