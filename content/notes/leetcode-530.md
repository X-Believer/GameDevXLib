---
title: "530. 二叉搜索树的最小绝对差"
subtitle: "求任意两个不同二叉搜索树节点之间的最小绝对差。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Absolute Difference in BST","二叉搜索树的最小绝对差","530","minimum-absolute-difference-in-bst","二叉搜索树","Binary search trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-absolute-difference-in-bst/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-absolute-difference-in-bst.cpp"}]
---

## 题意

求任意两个不同二叉搜索树节点之间的最小绝对差。

[力扣原题与用例](https://leetcode.cn/problems/minimum-absolute-difference-in-bst/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

中序遍历形成有序序列，最小差必在相邻值之间。只存前一个值和当前最佳答案即可。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/minimum-absolute-difference-in-bst.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
