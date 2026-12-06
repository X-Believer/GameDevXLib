---
title: "153. 寻找旋转排序数组中的最小值"
subtitle: "找无重复的旋转升序数组里的最小值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find Minimum in Rotated Sorted Array","寻找旋转排序数组中的最小值","153","find-minimum-in-rotated-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找无重复的旋转升序数组里的最小值。

[力扣原题与用例](https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

将中点与右端比较。中点更大时最小值一定在右侧；否则中点所在区间可能含最小值，所以保留中点，直到区间收成一个元素。

## C++ 实现

```cpp
class Solution {
public:
    int findMin(vector<int>& nums) {
        int lo = 0, hi = nums.size()-1;
        while (lo < hi) {
            const int mid = lo + (hi-lo)/2;
            // 中值高过右端说明旋转断点在右侧，否则中值仍可能就是最小项。
            if (nums[mid] > nums[hi]) lo = mid+1;
            else hi = mid;
        }
        return nums[lo];
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[4,5,1,2,3] 的中点就是最小项，应保留下标 2。
