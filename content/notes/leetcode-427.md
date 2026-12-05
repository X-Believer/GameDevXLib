---
title: "427. 建立四叉树"
subtitle: "把二值正方形网格表示为递归四等分的四叉树。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Quad Tree","建立四叉树","427","construct-quad-tree","分治","Divide and conquer","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/construct-quad-tree/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把二值正方形网格表示为递归四等分的四叉树。

[力扣原题与用例](https://leetcode.cn/problems/construct-quad-tree/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

均匀区域可合成叶子。先从四个子区递归得到节点，若四个都为叶子且值相同，直接压缩为一个。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
