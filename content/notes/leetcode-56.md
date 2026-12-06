---
title: "56. 合并区间"
subtitle: "把相交的闭区间合并，输出互不重叠的结果。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Intervals","合并区间","56","merge-intervals","普通数组","Arrays","区间","Intervals","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/merge-intervals/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把相交的闭区间合并，输出互不重叠的结果。

[力扣原题与用例](https://leetcode.cn/problems/merge-intervals/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按左端点排序后只需检查已合并结果的最后一段。若新区间从旧右端以内开始，就用更大的右端延展，否则开启新段。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());
        vector<vector<int>> merged;
        for (const auto& interval : intervals) {
            // 左端点有序，只需检查最后一个已合并区间。端点相等也算接触。
            if (merged.empty() || merged.back()[1] < interval[0]) merged.push_back(interval);
            else merged.back()[1] = max(merged.back()[1], interval[1]);
        }
        return merged;
    }
};
```

时间复杂度为 **O(n log n)**，额外空间为 **O(log n)**，返回结果的空间另计。

## 用例走读

[1,4] 与 [4,5] 在 4 处相交，应合为 [1,5]。
