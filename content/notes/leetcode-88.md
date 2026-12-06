---
title: "88. 合并两个有序数组"
subtitle: "把两个排序数组合并到第一个数组的预留空间。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Sorted Array","合并两个有序数组","88","merge-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/merge-sorted-array/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把两个排序数组合并到第一个数组的预留空间。

[力扣原题与用例](https://leetcode.cn/problems/merge-sorted-array/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

从两段有效部分的末尾选较大的元素，写到输出最右端。这样写入的位置始终在尚未读取的第一数组前缀之外。

## C++ 实现

```cpp
class Solution {
public:
    void merge(vector<int>& a, int m, vector<int>& b, int n) {
        int write = m + n - 1;
        while (n > 0) {
            // 最大的尚未写入值来自两个有序前缀的末端，从右写能避开 a 剩余输入。
            if (m > 0 && a[m - 1] > b[n - 1]) a[write--] = a[--m];
            else a[write--] = b[--n];
        }
        // b 用完后，a 剩下的那部分已经落在最终位置。
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

把 [2,5] 合进 [1,4,0,0] 的两个预留槽，结果为 [1,2,4,5]。
