---
title: "34. 在排序数组中查找元素的第一个和最后一个位置"
subtitle: "找升序数组中目标首次和末次出现的下标。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Find First and Last Position of Element in Sorted Array","在排序数组中查找元素的第一个和最后一个位置","34","find-first-and-last-position-of-element-in-sorted-array","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找升序数组中目标首次和末次出现的下标。

[力扣原题与用例](https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

分别二分第一个不小于目标的位置、以及第一个大于目标的位置。两边界之间就是出现区间，先判断下界是不是目标，才能安全返回末尾减一。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> searchRange(vector<int>& nums, int target) {
        auto boundary = [&](bool skipEqual) {
            int lo = 0, hi = nums.size();
            while (lo < hi) {
                const int mid = lo + (hi - lo) / 2;
                // 同一套半开区间规则，区别只在遇到等值时是否继续向右。
                if (nums[mid] < target || (skipEqual && nums[mid] == target)) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        };
        const int begin = boundary(false);
        // 下界可能落在数组范围之外，也可能只是下一个更大的值。
        if (begin == static_cast<int>(nums.size()) || nums[begin] != target) return {-1,-1};
        return {begin, boundary(true) - 1};
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

在 [1,2,2,2,3] 中查 2 应得到 [1,3]，查询不存在的 4 应返回 [-1,-1]。
