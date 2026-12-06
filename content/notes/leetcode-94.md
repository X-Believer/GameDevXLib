---
title: "94. 二叉树的中序遍历"
subtitle: "按中序访问二叉树，输出节点值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Inorder Traversal","二叉树的中序遍历","94","binary-tree-inorder-traversal","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-inorder-traversal/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

按中序访问二叉树，输出节点值。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-inorder-traversal/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

从根开始沿左边走，把暂时不能访问的祖先压入栈。走到空指针时，栈顶的左子树已经处理完，可以访问这个节点并改走它的右子树。这个过程只需要保存当前路径上的待访问节点。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        vector<int> ordered;
        vector<TreeNode*> pending;
        TreeNode* node = root;
        while (node || !pending.empty()) {
            // 左转时把还不能输出的祖先留在栈上。
            while (node) {
                pending.push_back(node);
                node = node->left;
            }
            // 左边走完后弹出祖先，输出它，然后才进入右边。
            node = pending.back();
            pending.pop_back();
            ordered.push_back(node->val);
            node = node->right;
        }
        return ordered;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。 h 为树高。沿一边退化的树会保留更长的待访问栈。

## 用例走读

根为 2，左孩子为 1、右孩子为 3，应依次得到 1、2、3。
