---
title: "105. Construct Binary Tree from Preorder and Inorder Traversal"
subtitle: "Reconstruct a binary tree from preorder and inorder traversals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Binary Tree from Preorder and Inorder Traversal","从前序与中序遍历序列构造二叉树","105","construct-binary-tree-from-preorder-and-inorder-traversal","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reconstruct a binary tree from preorder and inorder traversals.

[LeetCode problem statement](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Preorder supplies the root first. Its inorder position splits the children. Use the section lengths or a moving cursor rather than copying slices, relying on distinct node values.

## C++ implementation

```cpp
class Solution {
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        unordered_map<int,int> position;
        for (int i = 0; i < static_cast<int>(inorder.size()); ++i) position[inorder[i]] = i;
        size_t cursor = 0;
        auto build = [&](auto&& self, int lo, int hi) -> TreeNode* {
            if (lo == hi) return nullptr;
            // Preorder supplies the next root. Its inorder index splits the half-open range.
            const int value = preorder[cursor++];
            const int split = position.at(value);
            TreeNode* root = new TreeNode(value);
            // Separate the assignments so the preorder cursor always visits the left side first.
            root->left = self(self, lo, split);
            root->right = self(self, split + 1, hi);
            return root;
        };
        return build(build,0,inorder.size());
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Preorder [2,1,3] and inorder [1,2,3] build a root 2 with children 1 and 3.
