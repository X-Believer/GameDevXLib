---
title: "57. Insert Interval"
subtitle: "Insert an interval into a sorted disjoint list and merge any overlap."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Insert Interval","插入区间","57","insert-interval","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/insert-interval/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/insert-interval.cpp"}]
---

## Problem

Insert an interval into a sorted disjoint list and merge any overlap.

[LeetCode problem statement](https://leetcode.com/problems/insert-interval/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Emit intervals entirely before the insertion, then grow the new interval through the overlapping run. Emit it once and append the remaining suffix.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/insert-interval.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(1)

class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        size_t i = 0;
        vector<vector<int>> result;
        // Insert intervals appeared before newInterval.
        while (i < size(intervals) && newInterval[0] > intervals[i][1]) {
            result.emplace_back(intervals[i++]);
        }

        // Merge intervals that overlap with newInterval.
        while (i < size(intervals) && newInterval[1] >= intervals[i][0]) {
            newInterval = {min(newInterval[0], intervals[i][0]),
                           max(newInterval[1], intervals[i][1])};
            ++i;
        }
        result.emplace_back(newInterval);

        // Insert intervals appearing after newInterval.
        copy(cbegin(intervals) + i, cend(intervals), back_inserter(result));
        return result;
    }
};
```
