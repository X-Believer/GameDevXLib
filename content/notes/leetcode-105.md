---
title: "105. 从前序与中序遍历序列构造二叉树"
subtitle: "由前序与中序遍历序列重建二叉树。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Binary Tree from Preorder and Inorder Traversal","从前序与中序遍历序列构造二叉树","105","construct-binary-tree-from-preorder-and-inorder-traversal","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

由前序与中序遍历序列重建二叉树。

[力扣原题与用例](https://leetcode.cn/problems/construct-binary-tree-from-preorder-and-inorder-traversal/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

前序先给根，用中序中的根位置确定左右子树的范围。由子树长度推进前序游标，避免每次复制数组段；题目给定节点值可以唯一定位。

## C++ 实现

```cpp
class Solution {
public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        unordered_map<int,int> position;
        for (int i = 0; i < static_cast<int>(inorder.size()); ++i) position[inorder[i]] = i;
        size_t cursor = 0;
        auto build = [&](auto&& self, int lo, int hi) -> TreeNode* {
            if (lo == hi) return nullptr;
            // 前序先读根，中序里的根位置把半开区间拆成左右子树。
            const int value = preorder[cursor++];
            const int split = position.at(value);
            TreeNode* root = new TreeNode(value);
            // 显式分两句，让前序游标一定先被左边消费。
            root->left = self(self, lo, split);
            root->right = self(self, split + 1, hi);
            return root;
        };
        return build(build,0,inorder.size());
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

前序 [2,1,3] 和中序 [1,2,3] 应建出根 2、左 1、右 3。
