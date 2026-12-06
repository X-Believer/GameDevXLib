---
title: "98. Validate Binary Search Tree"
subtitle: "Validate strict BST ordering for an entire tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Validate Binary Search Tree","验证二叉搜索树","98","validate-binary-search-tree","二叉树","Binary trees","二叉搜索树","Binary search trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/validate-binary-search-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Validate strict BST ordering for an entire tree.

[LeetCode problem statement](https://leetcode.com/problems/validate-binary-search-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Carry the open interval permitted by all ancestors. Descending left tightens the upper bound and descending right tightens the lower one. This catches violations of earlier ancestors even when the immediate parent comparison looks valid.

## C++ implementation

```cpp
class Solution {
public:
    bool isValidBST(TreeNode* root) {
        auto check = [&](auto&& self, TreeNode* node, long long low, long long high) -> bool {
            if (!node) return true;
            // Bounds come from all ancestors. Passing the parent comparison alone is insufficient.
            if (node->val <= low || node->val >= high) return false;
            return self(self, node->left, low, node->val) && self(self, node->right, node->val, high);
        };
        // A wider open interval allows INT_MIN and INT_MAX as actual keys.
        return check(check,root,LLONG_MIN,LLONG_MAX);
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

In [5,1,7,null,null,4,9], the 4 breaks the root's lower bound on the right subtree.
