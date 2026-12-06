---
title: "543. Diameter of Binary Tree"
subtitle: "Find the maximum number of edges on a path in a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Diameter of Binary Tree","二叉树的直径","543","diameter-of-binary-tree","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/diameter-of-binary-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the maximum number of edges on a path in a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/diameter-of-binary-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Compute heights bottom-up. At each node, the sum of the two child heights gives a path turning there.

## C++ implementation

```cpp
class Solution {
public:
    int diameterOfBinaryTree(TreeNode* root) {
        int best = 0;
        auto height = [&](auto&& self,TreeNode* node) -> int {
            if (!node) return 0;
            const int left = self(self,node->left), right = self(self,node->right);
            // Child heights count nodes. Joining both paths at the current node gives exactly left+right edges.
            best = max(best,left+right);
            return 1 + max(left,right);
        };
        height(height,root);
        return best;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

The path 4 to 2 to 1 to 3 in [1,2,3,4,5] has three edges.
