---
title: "167. 两数之和 II - 输入有序数组"
subtitle: "两个下标从 1 开始，在有序数组中找和为目标的两数位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Two Sum II - Input Array Is Sorted","两数之和 II - 输入有序数组","167","two-sum-ii-input-array-is-sorted","双指针","Two pointers","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

两个下标从 1 开始，在有序数组中找和为目标的两数位置。

[力扣原题与用例](https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

左右端取和，太小则左端右移，太大则右端左移。因为数组有序，舍弃的一端与剩余元素配对也无法达到目标。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& numbers, int target) {
        int lo = 0, hi = numbers.size()-1;
        while (lo < hi) {
            const int sum = numbers[lo] + numbers[hi];
            if (sum == target) return {lo+1,hi+1};
            // 和偏小时，固定 lo 配更靠左的位置只会更小，所以可丢掉 lo。偏大时同理。
            if (sum < target) ++lo;
            else --hi;
        }
        return {};
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[2,7,11,15] 寻找和 9，应按从 1 开始的下标返回 [1,2]。
