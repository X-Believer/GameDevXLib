---
title: "221. 最大正方形"
subtitle: "在 0/1 网格中求全为 1 的最大正方形面积。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximal Square","最大正方形","221","maximal-square","多维动态规划","Multidimensional DP","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximal-square/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximal-square.cpp"}]
---

## 题意

在 0/1 网格中求全为 1 的最大正方形面积。

[力扣原题与用例](https://leetcode.cn/problems/maximal-square/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把状态定义为以一格为右下角的最大边长。三个相邻位置中最短的边长决定能扩多大，并可用滚动行保存。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/maximal-square.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n^2)
// Space: O(n)

// DP with rolling window.
class Solution {
public:
    int maximalSquare(vector<vector<char>>& A) {
        if (A.empty()) {
            return 0;
        }
        const int m = A.size(), n = A[0].size();
        vector<vector<int>> size(2, vector<int>(n, 0));
        int max_size = 0;

        for (int j = 0; j < n; ++j) {
            size[0][j] = A[0][j] - '0';
            max_size = max(max_size, size[0][j]);
        }
        for (int i = 1; i < m; ++i) {
            size[i % 2][0] = A[i][0] - '0';
            for (int j = 1; j < n; ++j) {
                if (A[i][j] == '1') {
                    size[i % 2][j] = min(size[i % 2][j - 1],
                                         min(size[(i - 1) % 2][j],
                                             size[(i - 1) % 2][j - 1])) + 1;
                    max_size = max(max_size, size[i % 2][j]);
                } else {
                    size[i % 2][j] = 0;
                }
            }
        }
        return max_size * max_size;
    }
};
```
