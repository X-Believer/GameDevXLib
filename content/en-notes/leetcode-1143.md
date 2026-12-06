---
title: "1143. Longest Common Subsequence"
subtitle: "Find the longest common subsequence length of two strings."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Common Subsequence","最长公共子序列","1143","longest-common-subsequence","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/longest-common-subsequence/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the longest common subsequence length of two strings.

[LeetCode problem statement](https://leetcode.com/problems/longest-common-subsequence/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Use DP on aligned prefixes. Matching last characters extend the smaller prefixes, while different ones allow dropping either last character. Keep two rows.

## C++ implementation

```cpp
class Solution {
public:
    int longestCommonSubsequence(string first, string second) {
        if (first.size() < second.size()) swap(first,second);
        vector<int> lengths(second.size()+1);
        for (char a : first) {
            int diagonal = 0;
            for (size_t i = 1; i <= second.size(); ++i) {
                const int above = lengths[i];
                // A match extends the upper-left state. Otherwise take the better of dropping either final character.
                lengths[i] = a == second[i-1] ? diagonal+1 : max(above,lengths[i-1]);
                diagonal = above;
            }
        }
        return lengths.back();
    }
};
```

Time **O(mn)**. Auxiliary space **O(min(m,n))**, excluding the returned result.

## Walk through a test

abcde and ace share the subsequence ace of length 3.
