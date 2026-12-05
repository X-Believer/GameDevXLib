---
title: "131. Palindrome Partitioning"
subtitle: "Return every partition of a string into contiguous palindromes."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Partitioning","分割回文串","131","palindrome-partitioning","回溯","Backtracking","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/palindrome-partitioning/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Return every partition of a string into contiguous palindromes.

[LeetCode problem statement](https://leetcode.com/problems/palindrome-partitioning/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Try each segment end from the current start and recurse only through palindromes. A precomputed interval table reuses palindrome checks. Emit the path when no suffix remains.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<string>> partition(string s) {
        int n = s.size();
        vector<vector<bool>> pal(n, vector<bool>(n));
        for (int left = n - 1; left >= 0; --left) {
            for (int right = left; right < n; ++right)
                pal[left][right] = s[left] == s[right] &&
                                   (right - left <= 1 || pal[left + 1][right - 1]);
        }
        vector<string> path;
        vector<vector<string>> answers;
        auto split = [&](auto&& self, int left) -> void {
            if (left == n) {
                answers.push_back(path);
                return;
            }
            for (int end = left; end < n; ++end) {
                if (!pal[left][end]) continue;
                path.push_back(s.substr(left, end - left + 1));
                self(self, end + 1);
                path.pop_back();
            }
        };
        split(split, 0);
        return answers;
    }
};
```
