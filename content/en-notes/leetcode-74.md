---
title: "74. Search a 2D Matrix"
subtitle: "Search a matrix whose row-major traversal is sorted."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search a 2D Matrix","搜索二维矩阵","74","search-a-2d-matrix","二分查找","Binary search","二分查找","Binary search","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/search-a-2d-matrix/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Search a matrix whose row-major traversal is sorted.

[LeetCode problem statement](https://leetcode.com/problems/search-a-2d-matrix/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

View it as one sorted array and translate index i into row i/n and column i%n. This relies on row ranges being ordered relative to one another.

## C++ implementation

```cpp
class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        const size_t width = matrix.front().size();
        size_t low = 0, high = matrix.size() * width;
        // Every row starts above the previous row's last value, so the flattened ordering is sorted.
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

Time **O(log(mn))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

In [[1,4],[7,9]], find 7 at the start of the second row and reject the gap value 6.
