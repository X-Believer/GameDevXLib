---
title: "106. Construct Binary Tree from Inorder and Postorder Traversal"
subtitle: "Reconstruct a tree from inorder and postorder traversals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Binary Tree from Inorder and Postorder Traversal","从中序与后序遍历序列构造二叉树","106","construct-binary-tree-from-inorder-and-postorder-traversal","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reconstruct a tree from inorder and postorder traversals.

[LeetCode problem statement](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The root is last in postorder and splits the inorder range. A backward postorder cursor must build the right subtree before the left.

## C++ implementation

```cpp
class Solution {
public:
    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) {
        unordered_map<int,int> position;
        for (int i = 0; i < static_cast<int>(inorder.size()); ++i) position[inorder[i]] = i;
        size_t remaining = postorder.size();
        auto build = [&](auto&& self, int begin, int end) -> TreeNode* {
            if (begin == end) return nullptr;
            const int value = postorder[--remaining];
            const int split = position.at(value);
            auto* root = new TreeNode(value);
            // Reading postorder backward visits root, right, then left, so build the right subtree first.
            root->right = self(self, split + 1, end);
            root->left = self(self, begin, split);
            return root;
        };
        return build(build,0,inorder.size());
    }
};
```

Time **O(n) expected**. Auxiliary space **O(n)**, excluding the returned result.

## Walk through a test

Inorder [1,2,3] and postorder [1,3,2] reconstruct root 2 and right child 3.
