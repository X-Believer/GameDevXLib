---
title: "104. Maximum Depth of Binary Tree"
subtitle: "Compute the number of nodes on a longest root-to-leaf path."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Depth of Binary Tree","二叉树的最大深度","104","maximum-depth-of-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/maximum-depth-of-binary-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Compute the number of nodes on a longest root-to-leaf path.

[LeetCode problem statement](https://leetcode.com/problems/maximum-depth-of-binary-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

A null subtree has depth zero. For a real node, add one to the larger child depth. Recursive stack usage follows tree height, including the skewed case.

## C++ implementation

```cpp
class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        // Take the longer child depth and count the current node once.
        return 1 + max(maxDepth(root->left),maxDepth(root->right));
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The right-hand chain [1,null,2,null,3] has depth 3 measured in nodes.
