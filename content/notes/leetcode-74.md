---
title: "74. 搜索二维矩阵"
subtitle: "在按行展开后整体有序的二维矩阵里搜索。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search a 2D Matrix","搜索二维矩阵","74","search-a-2d-matrix","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/search-a-2d-matrix/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在按行展开后整体有序的二维矩阵里搜索。

[力扣原题与用例](https://leetcode.cn/problems/search-a-2d-matrix/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把矩阵视作长度 m×n 的升序序列。下标 i 对应第 i/n 行和 i%n 列；只有各行的值域也依次递增时才能直接这么二分。

## C++ 实现

```cpp
class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        const size_t width = matrix.front().size();
        size_t low = 0, high = matrix.size() * width;
        // 后一行开头大于前一行结尾，因此按行展开后可以直接二分。
        while (low < high) {
            const size_t mid = low + (high - low) / 2;
            const int value = matrix[mid / width][mid % width];
            if (value == target) return true;
            if (value < target) low = mid + 1;
            else high = mid;
        }
        return false;
    }
};
```

时间复杂度为 **O(log(mn))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

在 [[1,4],[7,9]] 中能找到第二行首项 7，找不到两行之间的 6。
