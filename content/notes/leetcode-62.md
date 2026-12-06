---
title: "62. 不同路径"
subtitle: "从网格左上到右下，只能向下或向右，求路径数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Unique Paths","不同路径","62","unique-paths","多维动态规划","Multidimensional DP","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/unique-paths/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

从网格左上到右下，只能向下或向右，求路径数。

[力扣原题与用例](https://leetcode.cn/problems/unique-paths/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

到达一格的最后一步只可能来自上或左。把首行和首列视作边界条件，逐格累加上方旧值和左方新值即可压缩为一行。

## C++ 实现

```cpp
class Solution {
public:
    int uniquePaths(int m, int n) {
        if (m < n) swap(m, n);
        // 首行只可一路向右，首列同理，因此缓冲区以 1 初始化。
        vector<int> paths(n, 1);
        for (int row = 1; row < m; ++row) {
            // 左边刚更新成当前行，上方仍存在当前槽里，保持从左向右更新。
            for (int col = 1; col < n; ++col) paths[col] += paths[col - 1];
        }
        return paths.back();
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(min(m,n))**，返回结果的空间另计。

## 用例走读

3×2 的网格需要两次向下、一次向右，三种排列对应三条路径。
