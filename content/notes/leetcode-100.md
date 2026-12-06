---
title: "100. 相同的树"
subtitle: "判断两棵二叉树的结构和对应节点值是否完全相同。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Same Tree","相同的树","100","same-tree","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/same-tree/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断两棵二叉树的结构和对应节点值是否完全相同。

[力扣原题与用例](https://leetcode.cn/problems/same-tree/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

递归比较两个根，然后比较相应左右子树。两边同时为空表示该分支相同，只有一边为空表示结构已经不同。

## C++ 实现

```cpp
class Solution {
public:
    bool isSameTree(TreeNode* a, TreeNode* b) {
        // 比较对应位置，两个空节点匹配，只有一个为空则结构已经不同。
        if (!a || !b) return a == b;
        return a->val == b->val && isSameTree(a->left,b->left) && isSameTree(a->right,b->right);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

两棵树的根都是 1，一棵只有左孩子 2，另一棵只有右孩子 2，结果为 false。
