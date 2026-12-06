---
title: "88. Merge Sorted Array"
subtitle: "Merge two sorted arrays into the spare capacity of the first."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Sorted Array","合并两个有序数组","88","merge-sorted-array","数组 / 字符串","Arrays and strings","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/merge-sorted-array/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Merge two sorted arrays into the spare capacity of the first.

[LeetCode problem statement](https://leetcode.com/problems/merge-sorted-array/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare the last unmerged values and write the larger one into the last free slot. Writing backward avoids overwriting unread input in the first array.

## C++ implementation

```cpp
class Solution {
public:
    void merge(vector<int>& a, int m, vector<int>& b, int n) {
        int write = m + n - 1;
        while (n > 0) {
            // Write the largest remaining value from the right to avoid overwriting the unread prefix of a.
            if (m > 0 && a[m - 1] > b[n - 1]) a[write--] = a[--m];
            else a[write--] = b[--n];
        }
        // Once b is exhausted, the surviving prefix of a is already in its final place.
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Merging [2,5] into the reserved space in [1,4,0,0] gives [1,2,4,5].
