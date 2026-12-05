---
title: "427. Construct Quad Tree"
subtitle: "Build a quadtree representing a square binary grid."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Quad Tree","建立四叉树","427","construct-quad-tree","分治","Divide and conquer","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/construct-quad-tree/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Build a quadtree representing a square binary grid.

[LeetCode problem statement](https://leetcode.com/problems/construct-quad-tree/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Uniform regions become leaves. Build the four quadrants and collapse four equal leaves into a single one.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    Node* construct(vector<vector<int>>& grid) {
        auto visit = [&](auto&& self, int row, int col, int side) -> Node* {
            if (side == 1) return new Node(grid[row][col] == 1, true);
            int half = side / 2;
            auto* a = self(self, row, col, half);
            auto* b = self(self, row, col + half, half);
            auto* c = self(self, row + half, col, half);
            auto* d = self(self, row + half, col + half, half);
            if (a->isLeaf && b->isLeaf && c->isLeaf && d->isLeaf &&
                a->val == b->val && a->val == c->val && a->val == d->val) {
                delete b;
                delete c;
                delete d;
                return a;
            }
            return new Node(false, false, a, b, c, d);
        };
        return visit(visit, 0, 0, grid.size());
    }
};
```
