---
title: "530. Minimum Absolute Difference in BST"
subtitle: "Find the minimum absolute gap between distinct nodes in a binary search tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Absolute Difference in BST","二叉搜索树的最小绝对差","530","minimum-absolute-difference-in-bst","二叉搜索树","Binary search trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/minimum-absolute-difference-in-bst/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-absolute-difference-in-bst.cpp"}]
---

## Problem

Find the minimum absolute gap between distinct nodes in a binary search tree.

[LeetCode problem statement](https://leetcode.com/problems/minimum-absolute-difference-in-bst/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Inorder traversal gives sorted values. The minimum gap is adjacent, so keep only the previous value and best gap.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-absolute-difference-in-bst.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(h)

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
    int getMinimumDifference(TreeNode* root) {
        int result = numeric_limits<int>::max();
        TreeNode *prev = nullptr;

        inorderTraversal(root, &prev, &result);

        return result;
    }

private:
    void inorderTraversal(TreeNode *root, TreeNode **prev, int *result) {
        if (!root) {
            return;
        }

        inorderTraversal(root->left, prev, result);

        if (*prev) {
            *result = min(*result, root->val - (*prev)->val);
        }
        *prev = root;

        inorderTraversal(root->right, prev, result);
    }
};
```
