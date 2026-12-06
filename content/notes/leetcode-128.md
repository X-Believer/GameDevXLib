---
title: "128. 最长连续序列"
subtitle: "无序数组中求按值连续的一串整数的最长长度。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Longest Consecutive Sequence","最长连续序列","128","longest-consecutive-sequence","哈希","Hashing","哈希表","Hash maps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/longest-consecutive-sequence/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

无序数组中求按值连续的一串整数的最长长度。

[力扣原题与用例](https://leetcode.cn/problems/longest-consecutive-sequence/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把值放入集合，只从没有前驱 x−1 的 x 开始向上走。重复输入自然去重，每段只启动一次，避免从段内每个位置重新计数。

## C++ 实现

```cpp
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<long long> keys(nums.begin(), nums.end());
        int best = 0;
        for (long long start : keys) {
            // 只从连续段的首项出发，每个不同值至多被这一段数一次。
            if (keys.count(start - 1)) continue;
            long long next = start + 1;
            while (keys.count(next)) ++next;
            best = max(best, static_cast<int>(next - start));
        }
        return best;
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[100,4,2,1,3,2] 的连续段是 1 到 4，重复的 2 不增加长度。
