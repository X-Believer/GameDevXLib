---
title: "106. Construct Binary Tree from Inorder and Postorder Traversal"
subtitle: "Reconstruct a tree from inorder and postorder traversals."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Binary Tree from Inorder and Postorder Traversal","从中序与后序遍历序列构造二叉树","106","construct-binary-tree-from-inorder-and-postorder-traversal","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/construct-binary-tree-from-inorder-and-postorder-traversal.cpp"}]
---

## Problem

Reconstruct a tree from inorder and postorder traversals.

[LeetCode problem statement](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

The root is last in postorder and splits the inorder range. A backward postorder cursor must build the right subtree before the left.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/construct-binary-tree-from-inorder-and-postorder-traversal.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(n)

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) {
        unordered_map<int, size_t> in_entry_idx_map;
        for (size_t i = 0; i < inorder.size(); ++i) {
            in_entry_idx_map.emplace(inorder[i], i);
        }
        return ReconstructPostInOrdersHelper(postorder, 0, postorder.size(), inorder, 0, inorder.size(),
                                             in_entry_idx_map);
    }

    TreeNode * ReconstructPostInOrdersHelper(const vector<int>& postorder, size_t post_s, size_t post_e,
                                             const vector<int>& inorder, size_t in_s, size_t in_e,
                                             const unordered_map<int, size_t>& in_entry_idx_map) {
        if (post_s == post_e || in_s == in_e) {
            return nullptr;
        }

        auto idx = in_entry_idx_map.at(postorder[post_e - 1]);
        auto left_tree_size = idx - in_s;

        TreeNode *node = new TreeNode(postorder[post_e - 1]);
        // Recursively builds the left subtree.
        node->left =ReconstructPostInOrdersHelper(postorder, post_s, post_s + left_tree_size,
                                                  inorder, in_s, idx, in_entry_idx_map);
        // Recursively builds the right subtree.
        node->right = ReconstructPostInOrdersHelper(postorder, post_s + left_tree_size, post_e - 1,
                                                    inorder, idx + 1, in_e, in_entry_idx_map);
        return node;
    }
};
```
