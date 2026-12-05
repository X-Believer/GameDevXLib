---
title: "114. 二叉树展开为链表"
subtitle: "将二叉树原地展开成前序顺序的右链。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Flatten Binary Tree to Linked List","二叉树展开为链表","114","flatten-binary-tree-to-linked-list","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将二叉树原地展开成前序顺序的右链。

[力扣原题与用例](https://leetcode.cn/problems/flatten-binary-tree-to-linked-list/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

当前节点有左孩子时，找左子树沿右指针的尽头，把原右子树接过去，再将左子树移到右边。此后沿右链继续，左指针归空。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    void flatten(TreeNode* root) {
        TreeNode* next = nullptr;
        auto visit = [&](auto&& self, TreeNode* node) -> void {
            if (!node) return;
            self(self, node->right);
            self(self, node->left);
            node->right = next;
            node->left = nullptr;
            next = node;
        };
        visit(visit, root);
    }
};
```
