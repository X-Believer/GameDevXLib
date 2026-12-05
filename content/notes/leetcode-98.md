---
title: "98. 验证二叉搜索树"
subtitle: "验证整棵树是否满足严格二叉搜索树条件。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Validate Binary Search Tree","验证二叉搜索树","98","validate-binary-search-tree","二叉树","Binary trees","二叉搜索树","Binary search trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/validate-binary-search-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/validate-binary-search-tree.cpp"}]
---

## 题意

验证整棵树是否满足严格二叉搜索树条件。

[力扣原题与用例](https://leetcode.cn/problems/validate-binary-search-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

中序遍历必须严格递增，等值也不允许。若用边界法，就将祖先给出的上下界一起传下去，只比父子会漏掉跨一层的违规。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/validate-binary-search-tree.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(1)

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */

// Morris Traversal
class Solution {
public:
    bool isValidBST(TreeNode* root) {
        TreeNode *prev = nullptr;
        TreeNode *curr = root;
        while (curr) {
            if (!curr->left) {
                if (prev && prev->val >= curr->val) {
                    return false;
                }
                prev = curr;
                curr = curr->right;
            } else {
                TreeNode *node = curr->left;
                while (node->right && node->right != curr) {
                    node = node->right;
                }
                if (!node->right) {
                    node->right = curr;
                    curr = curr->left;
                } else {
                    if (prev && prev->val >= curr->val) {
                        return false;
                    }
                    prev = curr;
                    node->right = nullptr;
                    curr = curr->right;
                }
            }
        }

        return true;
    }
};
```
