---
title: "114. Flatten Binary Tree to Linked List"
subtitle: "Flatten a binary tree in place into a right-only preorder chain."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Flatten Binary Tree to Linked List","二叉树展开为链表","114","flatten-binary-tree-to-linked-list","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/flatten-binary-tree-to-linked-list/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Flatten a binary tree in place into a right-only preorder chain.

[LeetCode problem statement](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

When a node has a left subtree, attach its old right subtree to the rightmost node of the left one. Move the left subtree to the right and continue along that chain, clearing left links.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    void flatten(TreeNode* root) {
        TreeNode* next = nullptr;
        auto visit = [&](auto&& self, TreeNode* node) -> void {
            if (!node) return;
            self(self, node->right);
            self(self, node->left);
            node->right = next;
            node->left = nullptr;
            next = node;
        };
        visit(visit, root);
    }
};
```
