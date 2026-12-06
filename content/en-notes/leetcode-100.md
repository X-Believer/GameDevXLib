---
title: "100. Same Tree"
subtitle: "Decide whether binary trees have identical structure and values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Same Tree","相同的树","100","same-tree","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/same-tree/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Decide whether binary trees have identical structure and values.

[LeetCode problem statement](https://leetcode.com/problems/same-tree/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Compare the roots and recurse into corresponding child pairs. Two null children agree, while exactly one null child is already a structural mismatch.

## C++ implementation

```cpp
class Solution {
public:
    bool isSameTree(TreeNode* a, TreeNode* b) {
        // Corresponding empty nodes match. Exactly one empty node means the structures differ.
        if (!a || !b) return a == b;
        return a->val == b->val && isSameTree(a->left,b->left) && isSameTree(a->right,b->right);
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

Two roots of 1 with a child 2 on opposite sides are different trees.
