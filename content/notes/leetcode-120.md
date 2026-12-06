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

```cpp
class Solution {
public:
    int minimumTotal(vector<vector<int>>& triangle) {
        vector<int> totals = triangle.back();
        for (int r = static_cast<int>(triangle.size()) - 2; r >= 0; --r) {
            // 从左往右写，右下子节点 totals[c+1] 尚未被本行覆盖。
            for (int c = 0; c <= r; ++c) totals[c] = triangle[r][c] + min(totals[c],totals[c+1]);
        }
        return totals[0];
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

[[2],[3,4],[6,5,7]] 的最小路径走 2→3→5，总和 10。
