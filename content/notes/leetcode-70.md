---
title: "70. 爬楼梯"
subtitle: "每次爬一阶或两阶，求到指定台阶的方法数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Climbing Stairs","爬楼梯","70","climbing-stairs","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/climbing-stairs/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每次爬一阶或两阶，求到指定台阶的方法数。

[力扣原题与用例](https://leetcode.cn/problems/climbing-stairs/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

到达第 i 阶的最后一步来自 i−1 或 i−2，所以状态满足斐波那契递推。滚动两状态足以线性求值；也可用矩阵或倍增跳过中间项。

## C++ 实现

```cpp
class Solution {
public:
    int climbStairs(int n) {
        // 到第 0 阶的空走法计 1，它正是直接踏上第 2 阶的那一种来源。
        int before = 1, current = 1;
        for (int step = 2; step <= n; ++step) {
            const int next = before + current;
            before = current;
            current = next;
        }
        return current;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

到第 3 阶可走 1+1+1、1+2、2+1，一共三种。
