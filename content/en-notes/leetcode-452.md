---
title: "452. Minimum Number of Arrows to Burst Balloons"
subtitle: "Find the fewest points that hit all closed intervals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Number of Arrows to Burst Balloons","用最少数量的箭引爆气球","452","minimum-number-of-arrows-to-burst-balloons","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the fewest points that hit all closed intervals.

[LeetCode problem statement](https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Place an arrow at the earliest finishing endpoint. A new arrow is needed only when a later interval begins strictly beyond it.

## C++ implementation

```cpp
class Solution {
public:
    int findMinArrowShots(vector<vector<int>>& points) {
        sort(points.begin(),points.end(),[](const auto& a,const auto& b) { return a[1] < b[1]; });
        int arrows = 0, position = 0;
        for (const auto& balloon : points) {
            if (arrows && balloon[0] <= position) continue;
            // Place the arrow at the earliest remaining end. Moving it left cannot cover any extra later interval.
            position = balloon[1];
            ++arrows;
        }
        return arrows;
    }
};
```

Time **O(n log n)**. Auxiliary space **O(log n)**, excluding the returned result.

## Walk through a test

[1,2] and [2,4] share an arrow at 2. [5,8] needs a second arrow.
