---
title: "274. H-Index"
subtitle: "Compute the largest H for which at least H papers have H or more citations each."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["H-Index","H 指数","274","h-index","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/h-index/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Compute the largest H for which at least H papers have H or more citations each.

[LeetCode problem statement](https://leetcode.com/problems/h-index/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Cap each citation count at the paper count. Accumulate frequency buckets from the top until the cumulative count reaches the index.

## C++ implementation

```cpp
class Solution {
public:
    int hIndex(vector<int>& citations) {
        const int n = citations.size();
        vector<int> frequency(n+1);
        // H cannot exceed the paper count, so larger citation counts are equivalent for this search.
        for (int c : citations) ++frequency[min(n,c)];
        int papers = 0;
        for (int h = n; h >= 0; --h) {
            papers += frequency[h];
            if (papers >= h) return h;
        }
        return 0;
    }
};
```

Time **O(n)**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

[3,0,6,1,5] has three papers with at least three citations but only two with at least four.
