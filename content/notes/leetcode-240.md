---
title: "240. 搜索二维矩阵 II"
subtitle: "在每行、每列分别递增的矩阵里寻找目标。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Search a 2D Matrix II","搜索二维矩阵 II","240","search-a-2d-matrix-ii","矩阵","Matrices","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/search-a-2d-matrix-ii/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

在每行、每列分别递增的矩阵里寻找目标。

[力扣原题与用例](https://leetcode.cn/problems/search-a-2d-matrix-ii/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从右上角比较。值太大就向左，值太小就向下，每次排除一整列或一整行。

## C++ 实现

```cpp
class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int row = 0, col = static_cast<int>(matrix[0].size())-1;
        while (row < static_cast<int>(matrix.size()) && col >= 0) {
            int current = matrix[row][col];
            if (current == target) return true;
            // 在候选区间右上角，过大可排除整列，过小可排除整行。
            if (current > target) --col;
            else ++row;
        }
        return false;
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[[1,4],[2,6]] 找 2 时先从 4 左移到 1，再向下命中。
