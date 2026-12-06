---
title: "202. Happy Number"
subtitle: "Repeatedly sum squared digits and decide whether the sequence reaches one."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Happy Number","快乐数","202","happy-number","哈希表","Hash maps","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/happy-number/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Repeatedly sum squared digits and decide whether the sequence reaches one.

[LeetCode problem statement](https://leetcode.com/problems/happy-number/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Each value has one deterministic successor. A repeat before reaching one produces a cycle. Detect it with a visited set or two speeds of traversal.

## C++ implementation

```cpp
class Solution {
    static int next(int n) {
        int sum = 0;
        while (n) {
            const int digit = n%10;
            sum += digit*digit;
            n /= 10;
        }
        return sum;
    }
public:
    bool isHappy(int n) {
        int slow = n, fast = n;
        // The digit-square sum gives a unique successor, eventually reaching 1 or another cycle.
        do {
            slow = next(slow);
            fast = next(next(fast));
        } while (slow != fast);
        return slow == 1;
    }
};
```

Time **O(log(n+1))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The sequence starting at 19 reaches 1, while the one starting at 2 enters a different cycle.
