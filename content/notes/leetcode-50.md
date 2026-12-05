---
title: "50. Pow(x, n)"
subtitle: "计算浮点底数的整数次幂，指数可能为负。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Pow(x, n)","Pow(x, n)","50","powx-n","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/powx-n/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/powx-n.cpp"}]
---

## 题意

计算浮点底数的整数次幂，指数可能为负。

[力扣原题与用例](https://leetcode.cn/problems/powx-n/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

二进制拆分指数，每一轮平方底数，只在对应二进制位为 1 时乘入结果。负指数转成倒数，并先扩宽指数再取反，避免最小负整数溢出。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/powx-n.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(logn)
// Space: O(1)

// Iterative solution.
class Solution {
public:
    double myPow(double x, int n) {
        double result = 1;
        long long abs_n = abs(static_cast<long long>(n));
        while (abs_n > 0) {
            if (abs_n & 1) {
                result *= x;
            }
            abs_n >>= 1;
            x *= x;
        }
        return n < 0 ? 1 / result : result;
    }
};
```
