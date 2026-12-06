---
title: "226. Invert Binary Tree"
subtitle: "Mirror a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Invert Binary Tree","翻转二叉树","226","invert-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/invert-binary-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Mirror a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/invert-binary-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Swap the two children of every node and recurse. An empty subtree returns immediately.

## C++ implementation

```cpp
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        // Swap the children at this node, then mirror the interiors of both resulting subtrees.
        swap(root->left,root->right);
        invertTree(root->left);
        invertTree(root->right);
        return root;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

After inverting [1,2,3,4], 3 becomes the left child and 4 moves to the lower right.
