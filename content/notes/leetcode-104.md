---
title: "104. 二叉树的最大深度"
subtitle: "计算二叉树中从根到最深叶子的节点数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Maximum Depth of Binary Tree","二叉树的最大深度","104","maximum-depth-of-binary-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/maximum-depth-of-binary-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

计算二叉树中从根到最深叶子的节点数。

[力扣原题与用例](https://leetcode.cn/problems/maximum-depth-of-binary-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

空节点深度为零。有节点时取左右子树深度较大的值再加一，递归栈的上限跟树高有关，退化链会走到最深。

## C++ 实现

```cpp
class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;
        // 两侧子树分别计算深度，当前节点只在较长那条路径上增加一层。
        return 1 + max(maxDepth(root->left),maxDepth(root->right));
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

树 [1,null,2,null,3] 只有右侧链，深度按节点数算为 3。
