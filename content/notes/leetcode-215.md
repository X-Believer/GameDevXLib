---
title: "215. 数组中的第K个最大元素"
subtitle: "找出数组降序排列后位于第 K 位的值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Kth Largest Element in an Array","数组中的第K个最大元素","215","kth-largest-element-in-an-array","堆","Heaps","堆","Heaps","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/kth-largest-element-in-an-array/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找出数组降序排列后位于第 K 位的值。

[力扣原题与用例](https://leetcode.cn/problems/kth-largest-element-in-an-array/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把数组视为按降序分组。挑一个轴值后，把当前区间划分成大于、等于和小于轴值三块。目标下标落在等值块时直接返回轴值，落在其余区域则只继续搜索其中一块。随机选轴让期望时间保持线性，连续选中极端轴值时最坏仍为平方级。

## C++ 实现

```cpp
class Solution {
public:
    int findKthLargest(vector<int>& nums, int k) {
        mt19937 random(random_device{}());
        int begin = 0, end = nums.size();
        const int rank = k-1;
        while (begin < end) {
            const int pivot = nums[uniform_int_distribution<int>(begin,end-1)(random)];
            int greaterEnd = begin, scan = begin, lessBegin = end;
            // 将区间分成大于、等于、小于三组。等值块可以整段跳过。
            while (scan < lessBegin) {
                if (nums[scan] > pivot) swap(nums[greaterEnd++],nums[scan++]);
                else if (nums[scan] < pivot) swap(nums[scan],nums[--lessBegin]);
                else ++scan;
            }
            if (rank < greaterEnd) end = greaterEnd;
            else if (rank >= lessBegin) begin = lessBegin;
            else return pivot;
        }
        return nums[rank];
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[5,3,5,1,5] 的第 3 大仍为 5，排名允许落在重复值所在的整段里。
