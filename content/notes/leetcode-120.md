---
title: "120. 三角形最小路径和"
subtitle: "数字三角形里求从顶到底的最小相邻路径和。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Triangle","三角形最小路径和","120","triangle","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/triangle/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

数字三角形里求从顶到底的最小相邻路径和。

[力扣原题与用例](https://leetcode.cn/problems/triangle/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

从底行向上合并，每格只加下一行两个相邻子格中的较小值。处理完一行后，下方细节已经进入递推状态，可用一维缓冲。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) {
        vector<int> costs = triangle.back();
        for (int row = static_cast<int>(triangle.size()) - 2; row >= 0; --row) {
            for (int col = 0; col <= row; ++col)
                costs[col] = triangle[row][col] + min(costs[col], costs[col + 1]);
        }
        return costs[0];
    }
};
```
