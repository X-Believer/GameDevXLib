---
title: "101. Symmetric Tree"
subtitle: "Check whether a binary tree is symmetric around its root."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Symmetric Tree","对称二叉树","101","symmetric-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/symmetric-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether a binary tree is symmetric around its root.

[LeetCode problem statement](https://leetcode.com/problems/symmetric-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare outer children as a pair and then inner children as a pair. The pairing crosses directions at each level, and null nodes must also match.

## C++ implementation

```cpp
class Solution {
    bool mirror(TreeNode* a, TreeNode* b) {
        if (!a || !b) return a == b;
        // Compare in opposite directions so the outer left aligns with the outer right.
        return a->val == b->val && mirror(a->left,b->right) && mirror(a->right,b->left);
    }
public:
    bool isSymmetric(TreeNode* root) {
        return !root || mirror(root->left,root->right);
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The outer children of [1,2,2,3,null,null,3] mirror each other, so the tree is symmetric.
