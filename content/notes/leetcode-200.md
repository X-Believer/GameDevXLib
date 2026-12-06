---
title: "200. 岛屿数量"
subtitle: "在网格上按四邻接统计陆地岛屿数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of Islands","岛屿数量","200","number-of-islands","图论","Graph theory","图","Graphs","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/number-of-islands/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在网格上按四邻接统计陆地岛屿数。

[力扣原题与用例](https://leetcode.cn/problems/number-of-islands/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每块未归组陆地启动一次遍历，或用并查集逐步合并已接触的相邻陆地。一个连通区域只应贡献一次，斜角接触默认不连通。

## C++ 实现

```cpp
class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        const int rows = grid.size(), cols = grid[0].size();
        int islands = 0;
        vector<pair<int,int>> stack;
        auto visit = [&](int r,int c) {
            if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') return;
            grid[r][c] = '0';                 // 入栈时标记，避免邻居重复安排同一格。
            stack.emplace_back(r,c);
        };
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            if (grid[r][c] != '1') continue;
            ++islands;
            visit(r,c);
            // 一次填满当前连通分量，其余格再从外层扫描找新岛。
            while (!stack.empty()) {
                auto [x,y] = stack.back();
                stack.pop_back();
                visit(x-1,y); visit(x+1,y); visit(x,y-1); visit(x,y+1);
            }
        }
        return islands;
    }
};
```

时间复杂度为 **O(mn)**，额外空间为 **O(mn)**，返回结果的空间另计。

## 用例走读

只有对角线两个格为陆地时，四邻规则判为两座岛。
