---
title: "57. 插入区间"
subtitle: "在一组排序且互不交叠的区间中插入新区间并合并。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Insert Interval","插入区间","57","insert-interval","区间","Intervals","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/insert-interval/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在一组排序且互不交叠的区间中插入新区间并合并。

[力扣原题与用例](https://leetcode.cn/problems/insert-interval/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

从前往后先写出完全在新区间之前的部分，再扩大新区间吞掉所有交叠项。等下一项完全在它之后时写入合并段，并接上后缀。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        int low = newInterval[0], high = newInterval[1];
        size_t i = 0;
        vector<vector<int>> result;
        while (i < intervals.size() && intervals[i][1] < low) result.push_back(intervals[i++]);
        // 已越过左侧不相交的区间。合并时持续扩大右边界，再用新边界检查下一段。
        while (i < intervals.size() && intervals[i][0] <= high) {
            low = min(low, intervals[i][0]);
            high = max(high, intervals[i][1]);
            ++i;
        }
        result.push_back({low, high});
        result.insert(result.end(), intervals.begin() + i, intervals.end());
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

向 [[1,2],[5,6]] 插入 [2,5]，两个端点都相接，结果只有 [1,6]。
