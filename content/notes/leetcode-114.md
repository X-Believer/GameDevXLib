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

```cpp
class Solution {
public:
    void flatten(TreeNode* root) {
        for (TreeNode* current = root; current; current = current->right) {
            if (!current->left) continue;
            TreeNode* end = current->left;
            while (end->right) end = end->right;
            // 左子树应排在原右子树之前。先接住右子树，再把左子树搬到右指针。
            end->right = current->right;
            current->right = exchange(current->left, nullptr);
        }
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,5,3,4,null,6] 展平后右链依次为 1、2、3、4、5、6，所有左指针为空。
