---
title: "236. 二叉树的最近公共祖先"
subtitle: "在普通二叉树中找两个指定节点的最低公共祖先。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Lowest Common Ancestor of a Binary Tree","二叉树的最近公共祖先","236","lowest-common-ancestor-of-a-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

在普通二叉树中找两个指定节点的最低公共祖先。

[力扣原题与用例](https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

递归把子树找到的目标向上报告。两侧各有一个目标时，当前节点就是分叉。一个目标也可以是另一个的祖先。

## C++ 实现

```cpp
class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        // 一个目标本身也可以是祖先，命中时让该节点直接随递归返回。
        if (!root || root == p || root == q) return root;
        auto* left = lowestCommonAncestor(root->left,p,q);
        auto* right = lowestCommonAncestor(root->right,p,q);
        // 两侧都有命中时，首次把目标分到不同子树的这个节点就是答案。
        if (left && right) return root;
        return left ? left : right;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

根 3 的左孩子 5 同时是节点 6 的父节点。查询 5 和 6 应返回 5。
