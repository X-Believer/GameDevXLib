---
title: "226. 翻转二叉树"
subtitle: "把二叉树的左右结构逐层镜像。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Invert Binary Tree","翻转二叉树","226","invert-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/invert-binary-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把二叉树的左右结构逐层镜像。

[力扣原题与用例](https://leetcode.cn/problems/invert-binary-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

在每个节点交换两个孩子，递归处理两个子树。空节点直接返回。

## C++ 实现

```cpp
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;
        // 当前位置左右换边后，两边自己的内部结构还需要分别镜像。
        swap(root->left,root->right);
        invertTree(root->left);
        invertTree(root->right);
        return root;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[1,2,3,4] 翻转后 3 成为左孩子，原来位于左下侧的 4 移到右下侧。
