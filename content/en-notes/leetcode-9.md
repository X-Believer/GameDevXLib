---
title: "9. Palindrome Number"
subtitle: "Decide whether the decimal digits of an integer read the same in both directions."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Number","回文数","9","palindrome-number","数学","Math","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/palindrome-number/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether the decimal digits of an integer read the same in both directions.

[LeetCode problem statement](https://leetcode.com/problems/palindrome-number/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Reject negatives and nonzero numbers ending in zero. Reverse only the second half and compare the halves, dropping the middle digit in the odd-length case. Partial reversal avoids whole-number overflow.

## C++ implementation

```cpp
class Solution {
public:
    bool isPalindrome(int x) {
        // A minus sign or a nonzero number's trailing zero prevents a match.
        if (x < 0 || (x != 0 && x % 10 == 0)) return false;
        int reversed = 0;
        while (x > reversed) {
            reversed = reversed * 10 + x % 10;
            x /= 10;
        }
        // An odd digit count leaves the center digit in reversed. Drop it for that comparison.
        return x == reversed || x == reversed / 10;
    }
};
```

Time **O(log n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Ignore the center digit in 12321. Reject 10 because of its trailing zero.
