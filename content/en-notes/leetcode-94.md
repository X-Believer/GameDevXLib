---
title: "94. Binary Tree Inorder Traversal"
subtitle: "Return a binary tree's inorder traversal."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Inorder Traversal","二叉树的中序遍历","94","binary-tree-inorder-traversal","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-tree-inorder-traversal/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Return a binary tree's inorder traversal.

[LeetCode problem statement](https://leetcode.com/problems/binary-tree-inorder-traversal/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Follow left links while stacking ancestors that are not ready to emit. Once the left branch ends, pop its pending ancestor, emit it, and continue from its right child. The stack holds the pending nodes along one path.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> ordered;
        vector<TreeNode*> pending;
        TreeNode* node = root;
        while (node || !pending.empty()) {
            // Save ancestors as you descend left. Their left subtrees still need to be visited.
            while (node) {
                pending.push_back(node);
                node = node->left;
            }
            // Once the left branch is done, emit the ancestor and start its right subtree.
            node = pending.back();
            pending.pop_back();
            ordered.push_back(node->val);
            node = node->right;
        }
        return ordered;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result. h is the tree height, which can grow to n for a skewed tree.

## Walk through a test

A root 2 with children 1 and 3 visits them in the order 1,2,3.
