---
title: "125. Valid Palindrome"
subtitle: "Check for a palindrome after ignoring case and non-alphanumeric characters."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Valid Palindrome","验证回文串","125","valid-palindrome","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/valid-palindrome/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/valid-palindrome.cpp"}]
---

## Problem

Check for a palindrome after ignoring case and non-alphanumeric characters.

[LeetCode problem statement](https://leetcode.com/problems/valid-palindrome/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Skip irrelevant characters with two pointers and compare the normalized survivors. Recheck crossing after skipping, especially for a string made entirely of punctuation.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/valid-palindrome.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    bool isPalindrome(string s) {
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (!isalnum(s[i])) {
                ++i;
            } else if (!isalnum(s[j])) {
                --j;
            } else if (tolower(s[i]) != tolower(s[j])) {
                return false;
            } else {
                ++i, --j;
            }
        }
        return true;
    }
};
```
