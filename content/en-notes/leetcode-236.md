---
title: "236. Lowest Common Ancestor of a Binary Tree"
subtitle: "Find the lowest common ancestor of two nodes in a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Lowest Common Ancestor of a Binary Tree","二叉树的最近公共祖先","236","lowest-common-ancestor-of-a-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the lowest common ancestor of two nodes in a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Propagate matches up from each subtree. Two child matches identify a branch point. A target can also be the ancestor of the other.

## C++ implementation

```cpp
class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        // A target can itself be the ancestor, so return it directly when found.
        if (!root || root == p || root == q) return root;
        auto* left = lowestCommonAncestor(root->left,p,q);
        auto* right = lowestCommonAncestor(root->right,p,q);
        // A hit in both branches makes this node the first split and therefore the answer.
        if (left && right) return root;
        return left ? left : right;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

With 5 as the parent of 6, their lowest common ancestor is 5 itself.
