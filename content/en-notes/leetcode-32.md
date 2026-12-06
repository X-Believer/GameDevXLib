---
title: "32. Longest Valid Parentheses"
subtitle: "Find the length of the longest contiguous valid parentheses substring."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Valid Parentheses","最长有效括号","32","longest-valid-parentheses","动态规划","Dynamic programming","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-valid-parentheses/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the length of the longest contiguous valid parentheses substring.

[LeetCode problem statement](https://leetcode.com/problems/longest-valid-parentheses/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Count opens and closes from the left, resetting when closers dominate. Repeat from the right with the opposite reset condition so excess openers do not hide a valid suffix.

## C++ implementation

```cpp
class Solution {
public:
    int longestValidParentheses(string s) {
        const int n = s.size();
        int best = 0;
        auto scan = [&](int index, int step, char opening) {
            int openCount = 0, closeCount = 0;
            for (; index >= 0 && index < n; index += step) {
                if (s[index] == opening) ++openCount;
                else ++closeCount;
                // Too many closings invalidate any candidate spanning the current segment.
                if (closeCount > openCount) openCount = closeCount = 0;
                if (openCount == closeCount) best = max(best, 2 * closeCount);
            }
        };
        scan(0, 1, '(');
        // Scan backward with swapped roles to recover ranges masked by surplus openings.
        scan(n - 1, -1, ')');
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

The valid part of (() is the suffix. The reverse scan finds length 2.
