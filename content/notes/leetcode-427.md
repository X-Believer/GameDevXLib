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

先建二维前缀和，让任意方块中有多少个 1 都能通过四个角算出。和等于零或方块面积时整块均匀，可以直接创建叶子。其他情况下分成四个等大的象限，各自处理后合成分支节点。

## C++ 实现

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
            // 二值区域的总和等于 0 或面积时已均匀，可以直接变成叶子。
            if (!ones || ones == side*side) return new Node(ones != 0,true);
            const int h = side/2;
            return new Node(false,false,self(self,row,col,h),self(self,row,col+h,h),
                                        self(self,row+h,col,h),self(self,row+h,col+h,h));
        };
        return make(make,0,0,n);
    }
};
```

时间复杂度为 **O(n²)**，额外空间为 **O(n²)**，返回结果的空间另计。 n 是网格边长，前缀和表占 O(n²) 额外空间。

## 用例走读

[[1,1],[1,1]] 应直接成为值为 1 的叶子。把右下改为 0 后应产生四个子节点。
