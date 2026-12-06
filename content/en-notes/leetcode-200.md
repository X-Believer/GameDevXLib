---
title: "200. Number of Islands"
subtitle: "Count four-connected land components in a grid."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Number of Islands","岛屿数量","200","number-of-islands","图论","Graph theory","图","Graphs","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/number-of-islands/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count four-connected land components in a grid.

[LeetCode problem statement](https://leetcode.com/problems/number-of-islands/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Start one traversal per unseen land cell or merge neighboring land cells with disjoint-set union. Each connected component contributes once. Diagonals do not connect islands.

## C++ implementation

```cpp
class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        const int rows = grid.size(), cols = grid[0].size();
        int islands = 0;
        vector<pair<int,int>> stack;
        auto visit = [&](int r,int c) {
            if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') return;
            grid[r][c] = '0';                 // Mark on push so two neighbors cannot schedule the same cell.
            stack.emplace_back(r,c);
        };
        for (int r = 0; r < rows; ++r) for (int c = 0; c < cols; ++c) {
            if (grid[r][c] != '1') continue;
            ++islands;
            visit(r,c);
            // Drain the whole component before the outer scan looks for another island.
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

Time **O(mn)**. Auxiliary space **O(mn)**, excluding the returned result.

## Walk through a test

Two land cells touching at a corner form two islands under four-neighbor connectivity.
