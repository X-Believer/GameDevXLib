---
title: "3. Longest Substring Without Repeating Characters"
subtitle: "Find the length of the longest contiguous substring without repeated characters."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Substring Without Repeating Characters","无重复字符的最长子串","3","longest-substring-without-repeating-characters","滑动窗口","Sliding window","滑动窗口","Sliding window","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-substring-without-repeating-characters/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the length of the longest contiguous substring without repeated characters.

[LeetCode problem statement](https://leetcode.com/problems/longest-substring-without-repeating-characters/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Remember the most recent index of each character. On a repeat, advance the left edge past its previous index, and keep the edge monotone so an occurrence outside the window cannot move it backward.

## C++ implementation

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // after[c] is one past the last position of c, or zero before it appears.
        array<int, 256> after{};
        int left = 0;
        int best = 0;
        for (int right = 0; right < static_cast<int>(s.size()); ++right) {
            auto byte = static_cast<unsigned char>(s[right]);
            // The older occurrence may be outside the window, so left can only advance.
            left = max(left, after[byte]);
            best = max(best, right - left + 1);
            after[byte] = right + 1;
        }
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The last a in abba must not move the left boundary backward. The longest length is 2.
