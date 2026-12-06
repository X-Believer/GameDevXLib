---
title: "230. Kth Smallest Element in a BST"
subtitle: "Find the Kth smallest value of a binary search tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Kth Smallest Element in a BST","二叉搜索树中第 K 小的元素","230","kth-smallest-element-in-a-bst","二叉树","Binary trees","二叉搜索树","Binary search trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/kth-smallest-element-in-a-bst/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the Kth smallest value of a binary search tree.

[LeetCode problem statement](https://leetcode.com/problems/kth-smallest-element-in-a-bst/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Inorder traversal visits keys in sorted order. A stack holds the pending ancestors, so the traversal can stop after K visits.

## C++ implementation

```cpp
class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        vector<TreeNode*> pending;
        while (root || !pending.empty()) {
            while (root) {
                pending.push_back(root);
                root = root->left;
            }
            root = pending.back();
            pending.pop_back();
            // Inorder pops are in sorted order. Consume one rank for each node.
            if (--k == 0) return root->val;
            root = root->right;
        }
        return 0;
    }
};
```

Time **O(h+k)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The inorder sequence of [3,1,4,null,2] is 1,2,3,4, making 2 the second smallest.
