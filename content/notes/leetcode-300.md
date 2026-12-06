---
title: "300. 最长递增子序列"
subtitle: "求严格递增子序列能达到的最大长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Increasing Subsequence","最长递增子序列","300","longest-increasing-subsequence","动态规划","Dynamic programming","一维动态规划","1D dynamic programming","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-increasing-subsequence/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求严格递增子序列能达到的最大长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-increasing-subsequence/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

维护每个长度可达到的最小尾值。二分找到第一个大于等于新值的位置来替换，等值不会延长序列。

## C++ 实现

```cpp
class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> tail;
        for (int value : nums) {
            auto spot = lower_bound(tail.begin(),tail.end(),value);
            // tail[i] 是长度 i+1 的最小可达尾值，并不要求各槽拼成一条实际子序列。
            if (spot == tail.end()) tail.push_back(value);
            else *spot = value;       // 相等就替换，严格递增不接受等值延长。
        }
        return tail.size();
    }
};
```

时间复杂度为 **O(n log n)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[3,5,2,2,4,6] 中重复的 2 不增加长度，最长长度为 3。
