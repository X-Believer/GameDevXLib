---
title: "125. Valid Palindrome"
subtitle: "Check for a palindrome after ignoring case and non-alphanumeric characters."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Palindrome","验证回文串","125","valid-palindrome","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/valid-palindrome/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check for a palindrome after ignoring case and non-alphanumeric characters.

[LeetCode problem statement](https://leetcode.com/problems/valid-palindrome/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Skip irrelevant characters with two pointers and compare the normalized survivors. Recheck crossing after skipping, especially for a string made entirely of punctuation.

## C++ implementation

```cpp
class Solution {
public:
    bool isPalindrome(string s) {
        size_t begin = 0, end = s.size();
        while (begin < end) {
            // Classify unsigned bytes and keep end exclusive while skipping punctuation.
            while (begin < end && !isalnum(static_cast<unsigned char>(s[begin]))) ++begin;
            while (begin < end && !isalnum(static_cast<unsigned char>(s[end - 1]))) --end;
            if (begin >= end) break;
            if (tolower(static_cast<unsigned char>(s[begin])) !=
                tolower(static_cast<unsigned char>(s[end - 1]))) return false;
            if (end - begin <= 1) break;
            ++begin;
            --end;
        }
        return true;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

A comma and spaces filter to the empty palindrome, whereas 0P is not a palindrome.
