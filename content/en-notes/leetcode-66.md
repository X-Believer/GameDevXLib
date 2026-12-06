---
title: "66. Plus One"
subtitle: "Add one to a nonnegative integer given as a decimal digit array."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Plus One","加一","66","plus-one","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/plus-one/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Add one to a nonnegative integer given as a decimal digit array.

[LeetCode problem statement](https://leetcode.com/problems/plus-one/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Carry from the last digit, stopping at the first one below nine. If all digits become zero, prepend the remaining one.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> plusOne(vector<int>& digits) {
        // The first non-nine digit absorbs the carry.
        for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
            if (*it < 9) {
                ++*it;
                return digits;
            }
            *it = 0;
        }
        // If every digit rolled to zero, one new leading digit is required.
        digits.insert(digits.begin(), 1);
        return digits;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Both digits of [9,9] carry, giving [1,0,0].
