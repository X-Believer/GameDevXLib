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

A two-dimensional prefix sum gives the number of ones in a square from its four corners. A zero or full-area sum makes it a leaf. Otherwise, process the four equal quadrants and attach them to an internal node.

## C++ implementation

```cpp
class Solution {
public:
    Node* construct(vector<vector<int>>& grid) {
        const int n = grid.size();
        vector<vector<int>> sum(n+1,vector<int>(n+1));
        for (int r = 0; r < n; ++r)
            for (int c = 0; c < n; ++c)
                sum[r+1][c+1] = grid[r][c]+sum[r][c+1]+sum[r+1][c]-sum[r][c];
        auto make = [&](auto&& self,int row,int col,int side) -> Node* {
            const int r = row+side, c = col+side;
            const int ones = sum[r][c]-sum[row][c]-sum[r][col]+sum[row][col];
            // A binary block is uniform when its sum is zero or its full area.
            if (!ones || ones == side*side) return new Node(ones != 0,true);
            const int h = side/2;
            return new Node(false,false,self(self,row,col,h),self(self,row,col+h,h),
                                        self(self,row+h,col,h),self(self,row+h,col+h,h));
        };
        return make(make,0,0,n);
    }
};
```

Time **O(n²)**. Auxiliary space **O(n²)**, excluding the returned result. n is the grid side length. The prefix table uses O(n²) auxiliary space.

## Walk through a test

A uniform 2×2 array becomes one true leaf. Changing the lower-right value to zero creates four children.
