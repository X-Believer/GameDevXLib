---
title: "35. 搜索插入位置"
subtitle: "求目标在有序数组中的位置，缺失时返回应插入的位置。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search Insert Position","搜索插入位置","35","search-insert-position","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/search-insert-position/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求目标在有序数组中的位置，缺失时返回应插入的位置。

[力扣原题与用例](https://leetcode.cn/problems/search-insert-position/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

寻找第一个大于等于目标的下标。用半开区间把末尾下标也纳入合法答案，空数组或目标比所有元素大时不用另写分支。

## C++ 实现

```cpp
class Solution {
public:
    int searchInsert(vector<int>& nums, int target) {
        int lo = 0;
        int hi = nums.size();
        // 维护半开区间。hi 起始可等于长度，对应插到全部元素之后。
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target) lo = mid + 1;
            else hi = mid;        // 相等时 mid 仍可能是答案。
        }
        return lo;
    }
};
```

时间复杂度为 **O(log n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

向 [1,3,5] 插入 6 时位置为 3，向同一数组插入 3 时位置为 1。
