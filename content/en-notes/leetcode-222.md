---
title: "222. Count Complete Tree Nodes"
subtitle: "Count nodes without traversing every node in a complete binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Count Complete Tree Nodes","完全二叉树的节点个数","222","count-complete-tree-nodes","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/count-complete-tree-nodes/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Count nodes without traversing every node in a complete binary tree.

[LeetCode problem statement](https://leetcode.com/problems/count-complete-tree-nodes/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare subtree heights to identify a perfect side. Count it arithmetically and continue on the other side.

## C++ implementation

```cpp
class Solution {
    static int leftHeight(TreeNode* node) {
        int height = 0;
        for (; node; node = node->left) ++height;
        return height;
    }
public:
    int countNodes(TreeNode* root) {
        int count = 0;
        while (root) {
            const int left = leftHeight(root->left), right = leftHeight(root->right);
            // Equal heights make the left subtree perfect. Otherwise the shorter right subtree is perfect.
            if (left == right) {
                count += 1 << left;    // A perfect subtree plus its parent contributes 2^height.
                root = root->right;
            } else {
                count += 1 << right;
                root = root->left;
            }
        }
        return count;
    }
};
```

Time **O(log²(n+1))**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,2,3,4,5,6] lacks only the bottom-right node and contains six nodes.
