---
title: "124. Binary Tree Maximum Path Sum"
subtitle: "Find the maximum sum on a nonempty path in a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Maximum Path Sum","二叉树中的最大路径和","124","binary-tree-maximum-path-sum","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-tree-maximum-path-sum/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Find the maximum sum on a nonempty path in a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/binary-tree-maximum-path-sum/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Return only one downward branch to a parent, but evaluate a path through the current node using both sides. Clamp negative branch contributions to zero and still score real nodes in an all-negative tree.

## C++ implementation

```cpp
class Solution {
public:
    int maxPathSum(TreeNode* root) {
        int best = INT_MIN;
        auto gain = [&](auto&& self, TreeNode* node) -> int {
            if (!node) return 0;
            const int left = max(0,self(self,node->left)), right = max(0,self(self,node->right));
            // A path can turn here and use both positive branches, dropping any negative gain.
            best = max(best,node->val + left + right);
            // Return only one branch upward so extending the path cannot create a fork.
            return node->val + max(left,right);
        };
        gain(gain,root);
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The best path in [-10,9,20,null,null,15,7] is 15,20,7 and has sum 42.
