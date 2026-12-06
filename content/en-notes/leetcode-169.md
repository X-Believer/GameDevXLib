---
title: "169. Majority Element"
subtitle: "Find the element appearing more than half the time."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Majority Element","多数元素","169","majority-element","技巧","Techniques","数组 / 字符串","Arrays and strings","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/majority-element/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the element appearing more than half the time.

[LeetCode problem statement](https://leetcode.com/problems/majority-element/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Boyer–Moore cancels pairs of different values. A strict majority survives any such cancellation. If existence is not guaranteed, verify the candidate in a second pass.

## C++ implementation

```cpp
class Solution {
public:
    int majorityElement(vector<int>& nums) {
        int candidate = 0, balance = 0;
        for (int value : nums) {
            // A zero balance means the preceding pairs canceled, so the next element can start a new vote.
            if (!balance) candidate = value;
            balance += candidate == value ? 1 : -1;
        }
        return candidate;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[2,1,1,2,2] cancels early candidates before settling on the actual majority 2.
