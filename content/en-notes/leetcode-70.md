---
title: "70. Climbing Stairs"
subtitle: "Count ways to reach a stair by taking steps of one or two."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Climbing Stairs","爬楼梯","70","climbing-stairs","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/climbing-stairs/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count ways to reach a stair by taking steps of one or two.

[LeetCode problem statement](https://leetcode.com/problems/climbing-stairs/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The last step starts at i−1 or i−2, giving a Fibonacci recurrence. Two rolling states suffice for a linear solution, while matrix powers or doubling can skip intermediate values.

## C++ implementation

```cpp
class Solution {
public:
    int climbStairs(int n) {
        // Count one empty way at stair zero, which supplies the direct two-step transition.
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

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Stair 3 has the routes 1+1+1, 1+2, and 2+1.
