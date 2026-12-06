---
title: "72. Edit Distance"
subtitle: "Find the minimum inserts, deletions, and replacements needed to transform one string into another."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Edit Distance","编辑距离","72","edit-distance","多维动态规划","Multidimensional DP","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/edit-distance/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the minimum inserts, deletions, and replacements needed to transform one string into another.

[LeetCode problem statement](https://leetcode.com/problems/edit-distance/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Define distance between prefixes. Equal final characters use the diagonal unchanged. Otherwise add one to the least of the three predecessor states. An empty prefix costs the other prefix's length.

## C++ implementation

```cpp
class Solution {
public:
    int minDistance(string a, string b) {
        if (a.size() < b.size()) swap(a, b);
        vector<int> row(b.size() + 1);
        iota(row.begin(), row.end(), 0);
        for (size_t i = 1; i <= a.size(); ++i) {
            // dp[i][0]=i. Save the old first entry as the upper-left predecessor.
            int diagonal = row[0];
            row[0] = i;
            for (size_t j = 1; j <= b.size(); ++j) {
                const int above = row[j], left = row[j - 1];
                row[j] = min({above + 1, left + 1, diagonal + (a[i - 1] != b[j - 1])});
                diagonal = above;
            }
        }
        return row.back();
    }
};
```

Time **O(mn)**. Auxiliary space **O(min(m,n))**, excluding the returned result.

## Walk through a test

horse takes three edits to become ros, and an empty string needs three insertions to become abc.
