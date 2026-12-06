---
title: "530. Minimum Absolute Difference in BST"
subtitle: "Find the minimum absolute gap between distinct nodes in a binary search tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Absolute Difference in BST","二叉搜索树的最小绝对差","530","minimum-absolute-difference-in-bst","二叉搜索树","Binary search trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-absolute-difference-in-bst/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the minimum absolute gap between distinct nodes in a binary search tree.

[LeetCode problem statement](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Inorder traversal gives sorted values. The minimum gap is adjacent, so keep only the previous value and best gap.

## C++ implementation

```cpp
class Solution {
public:
    int getMinimumDifference(TreeNode* root) {
        int best = INT_MAX;
        optional<int> previous;
        auto walk = [&](auto&& self,TreeNode* node) -> void {
            if (!node) return;
            self(self,node->left);
            // In sorted order, any gap spanning intermediate keys is at least an adjacent gap.
            if (previous) best = min(best,node->val-*previous);
            previous = node->val;
            self(self,node->right);
        };
        walk(walk,root);
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The minimum gap in [8,3,12,null,7] comes from keys 7 and 8.
