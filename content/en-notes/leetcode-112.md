---
title: "112. Path Sum"
subtitle: "Check for a root-to-leaf path whose values sum to a target."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Path Sum","路径总和","112","path-sum","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/path-sum/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check for a root-to-leaf path whose values sum to a target.

[LeetCode problem statement](https://leetcode.com/problems/path-sum/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Subtract the current node from the remaining target as you descend. Test for equality only at a leaf, even if an internal prefix happens to reach the target.

## C++ implementation

```cpp
class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        const int remaining = targetSum - root->val;
        // A complete root-to-leaf path ends at a leaf. A zero remainder at an internal node keeps searching.
        if (!root->left && !root->right) return remaining == 0;
        return hasPathSum(root->left,remaining) || hasPathSum(root->right,remaining);
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

A root 1 with left child 2 has no root-to-leaf sum of 1, while a target of 3 succeeds.
