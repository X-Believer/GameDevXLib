---
title: "101. 对称二叉树"
subtitle: "判断二叉树是否左右镜像。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Symmetric Tree","对称二叉树","101","symmetric-tree","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/symmetric-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断二叉树是否左右镜像。

[力扣原题与用例](https://leetcode.cn/problems/symmetric-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把左子树的左孩子和右子树的右孩子成对比较，再比较另一对。方向每层都交叉，空节点也需成对出现。

## C++ 实现

```cpp
class Solution {
    bool mirror(TreeNode* a, TreeNode* b) {
        if (!a || !b) return a == b;
        // 两棵子树朝相反方向比较，左外侧要和右外侧对上。
        return a->val == b->val && mirror(a->left,b->right) && mirror(a->right,b->left);
    }
public:
    bool isSymmetric(TreeNode* root) {
        return !root || mirror(root->left,root->right);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[1,2,2,3,null,null,3] 左右外侧对应，判为对称。
