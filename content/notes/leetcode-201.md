---
title: "201. 数字范围按位与"
subtitle: "求闭区间中所有整数按位与的结果。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Bitwise AND of Numbers Range","数字范围按位与","201","bitwise-and-of-numbers-range","位运算","Bit manipulation","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/bitwise-and-of-numbers-range/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/bitwise-and-of-numbers-range.cpp"}]
---

## 题意

求闭区间中所有整数按位与的结果。

[力扣原题与用例](https://leetcode.cn/problems/bitwise-and-of-numbers-range/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

端点的共同高位前缀在整个区间都固定。第一个不同位及其低位在跨界时会出现零，可逐步右移到端点一致，再把共同前缀移回。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/bitwise-and-of-numbers-range.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
