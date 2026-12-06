---
title: "56. Merge Intervals"
subtitle: "Merge intersecting closed intervals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Intervals","合并区间","56","merge-intervals","普通数组","Arrays","区间","Intervals","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/merge-intervals/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Merge intersecting closed intervals.

[LeetCode problem statement](https://leetcode.com/problems/merge-intervals/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Sort by start. A new interval can intersect only the current merged tail. Extend that tail if its end reaches the new start, or begin a separate interval.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> merged;
        for (const auto& interval : intervals) {
            // Sorted starts make the final merged interval the only candidate. Touching endpoints merge.
            if (merged.empty() || merged.back()[1] < interval[0]) merged.push_back(interval);
            else merged.back()[1] = max(merged.back()[1], interval[1]);
        }
        return merged;
    }
};
```

Time **O(n log n)**. Auxiliary space **O(log n)**, excluding the returned result.

## Walk through a test

[1,4] and [4,5] touch at 4 and merge into [1,5].
