---
title: "5. Longest Palindromic Substring"
subtitle: "Return a longest contiguous palindrome in a string."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Palindromic Substring","最长回文子串","5","longest-palindromic-substring","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-palindromic-substring/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return a longest contiguous palindrome in a string.

[LeetCode problem statement](https://leetcode.com/problems/longest-palindromic-substring/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Expand around every character and every gap between adjacent characters. The gap centers let cbbd expose its even-length palindrome bb. When a pair fails or crosses the input boundary, both endpoints sit outside the palindrome, so its length is right minus left minus one.

## C++ implementation

```cpp
class Solution {
public:
    string longestPalindrome(string s) {
        const int n = s.size();
        int start = 0;
        int bestLength = 0;
        auto expand = [&](int left, int right) {
            // Left and right identify the next pair to test before expanding.
            while (left >= 0 && right < n && s[left] == s[right]) {
                --left;
                ++right;
            }
            // Both endpoints are outside the palindrome, so it contains right-left-1 characters.
            const int length = right - left - 1;
            if (length > bestLength) {
                bestLength = length;
                start = left + 1;
            }
        };
        for (int i = 0; i < n; ++i) {
            expand(i, i);        // Odd lengths have a character at their center.
            expand(i, i + 1);    // Even lengths center on a gap.
        }
        return s.substr(start, bestLength);
    }
};
```

Time **O(n²)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In cbbd, the longest palindrome is bb, centered between the two b characters.
