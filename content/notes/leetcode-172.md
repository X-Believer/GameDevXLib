---
title: "172. 阶乘后的零"
subtitle: "求 n! 的十进制尾部零的个数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Factorial Trailing Zeroes","阶乘后的零","172","factorial-trailing-zeroes","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/factorial-trailing-zeroes/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/factorial-trailing-zeroes.cpp"}]
---

## 题意

求 n! 的十进制尾部零的个数。

[力扣原题与用例](https://leetcode.cn/problems/factorial-trailing-zeroes/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每个零来自一个 2 和一个 5，因子 5 更少。累加 floor(n/5)、floor(n/25) 等，正好计入 25、125 这类数所贡献的额外 5。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/factorial-trailing-zeroes.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
