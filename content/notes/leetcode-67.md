---
title: "67. 二进制求和"
subtitle: "将两个二进制字符串相加并输出二进制字符串。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Add Binary","二进制求和","67","add-binary","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/add-binary/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将两个二进制字符串相加并输出二进制字符串。

[力扣原题与用例](https://leetcode.cn/problems/add-binary/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

对齐最低位逐列求和，低位写入答案，高位留作进位。循环条件除了两个输入未耗尽，还要包括可能存在的最终进位。

## C++ 实现

```cpp
class Solution {
public:
    string addBinary(string a, string b) {
        size_t i = a.size(), j = b.size();
        int carry = 0;
        string reversed;
        // 各位从右向左对齐。某串用完后，其还没提供的高位算作 0。
        while (i || j || carry) {
            int column = carry;
            if (i) column += a[--i] - '0';
            if (j) column += b[--j] - '0';
            reversed.push_back('0' + column % 2);
            carry = column / 2;
        }
        // 计算时先写低位，显示答案前统一调换顺序。
        reverse(reversed.begin(), reversed.end());
        return reversed;
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

111 加 1 会得到 1000，需要保留最后的进位。
