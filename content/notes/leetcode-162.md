---
title: "162. 寻找峰值"
subtitle: "找一个严格高于相邻项的峰值下标，数组两端外侧视作负无穷。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Peak Element","寻找峰值","162","find-peak-element","二分查找","Binary search","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-peak-element/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找一个严格高于相邻项的峰值下标，数组两端外侧视作负无穷。

[力扣原题与用例](https://leetcode.cn/problems/find-peak-element/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

比较中点和下一项，上坡则在右侧保留一个可能的峰，下坡则在左侧含中点保留峰。题目给出的相邻不等条件避免了平台。

## C++ 实现

```cpp
class Solution {
public:
    int findPeakElement(vector<int>& nums) {
        int lo = 0, hi = nums.size()-1;
        while (lo < hi) {
            int mid = lo + (hi-lo)/2;
            // 往上坡的方向至少有一个峰，区间只保留保证含有峰的一侧。
            if (nums[mid] < nums[mid+1]) lo = mid+1;
            else hi = mid;
        }
        return lo;
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3] 一路上升，最后一项因外部边界视为负无穷而是峰，返回 2。
