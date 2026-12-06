---
title: "69. x 的平方根 "
subtitle: "返回非负整数平方根的整数部分。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sqrt(x)","x 的平方根 ","69","sqrtx","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sqrtx/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

返回非负整数平方根的整数部分。

[力扣原题与用例](https://leetcode.cn/problems/sqrtx/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用二分找最后一个平方不超过 x 的整数。比较时可以用 mid≤x/mid 避免乘法溢出；中点为零时先走零值分支。

## C++ 实现

```cpp
class Solution {
public:
    int mySqrt(int x) {
        if (!x) return 0;
        int low = 1, high = x, best = 0;
        while (low <= high) {
            const int mid = low + (high - low) / 2;
            // mid 为正，用整除代替平方比较可以避免 int 乘法溢出。
            if (mid <= x / mid) {
                best = mid;
                low = mid + 1;
            } else high = mid - 1;
        }
        return best;
    }
};
```

时间复杂度为 **O(log(x+1))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

INT_MAX 的平方根向下取整是 46340。0 直接返回 0。
