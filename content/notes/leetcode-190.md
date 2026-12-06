---
title: "190. 颠倒二进制位"
subtitle: "反转 32 位整数的位顺序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Bits","颠倒二进制位","190","reverse-bits","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-bits/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

反转 32 位整数的位顺序。

[力扣原题与用例](https://leetcode.cn/problems/reverse-bits/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

题目接口接收一个非负偶数，按固定的 32 位宽度解释它。扫描时转成无符号数，依次取出最低位并送入结果右侧。固定轮数会保留原输入高位的零。原最低位为零，翻转后最高位仍是零，结果能直接返回为 int。

## C++ 实现

```cpp
class Solution {
public:
    int reverseBits(int n) {
        uint32_t source = static_cast<uint32_t>(n);
        uint32_t reversed = 0;
        for (int i = 0; i < 32; ++i) {
            // 原数最低位依次进入结果的右端。固定 32 轮使前导零也参与反转。
            reversed = (reversed << 1) | (source & 1u);
            source >>= 1;
        }
        // 当前题目保证输入为偶数，原最低位变成最高位时为零，输出仍可由 int 表示。
        return static_cast<int>(reversed);
    }
};
```

时间复杂度为 **O(32)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

数值 2 的置位在下标 1，翻转 32 位后落在下标 30。
