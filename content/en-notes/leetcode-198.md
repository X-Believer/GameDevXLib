---
title: "198. House Robber"
subtitle: "Maximize loot from a row without choosing adjacent houses."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["House Robber","打家劫舍","198","house-robber","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/house-robber/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Maximize loot from a row without choosing adjacent houses.

[LeetCode problem statement](https://leetcode.com/problems/house-robber/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Skipping the current house keeps the previous best. Taking it adds its value to the best two positions back. Initialize empty prefixes to zero and roll the two values.

## C++ implementation

```cpp
class Solution {
public:
    int rob(vector<int>& nums) {
        int previous = 0, beforePrevious = 0;
        for (int value : nums) {
            // Taking this house adds its value to the optimum two prefixes back.
            const int next = max(previous,beforePrevious+value);
            beforePrevious = previous;
            previous = next;
        }
        return previous;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Indices 0,2,4 give the optimal total 12 in [2,7,9,3,1].
