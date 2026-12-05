---
title: "69. x 的平方根 "
subtitle: "返回非负整数平方根的整数部分。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sqrt(x)","x 的平方根 ","69","sqrtx","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sqrtx/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sqrtx.cpp"}]
---

## 题意

返回非负整数平方根的整数部分。

[力扣原题与用例](https://leetcode.cn/problems/sqrtx/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用二分找最后一个平方不超过 x 的整数。比较时可以用 mid≤x/mid 避免乘法溢出；中点为零时先走零值分支。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/sqrtx.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(logn)
// Space: O(1)

class Solution {
public:
    int mySqrt(int x) {
        if (x < 2) {
            return x;
        }

        int left = 1, right = x / 2;
        while (left <= right) {
            const auto mid = left + (right - left) / 2;
            if (mid > x / mid) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return left - 1;
    }
};
```
