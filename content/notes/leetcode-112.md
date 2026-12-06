---
title: "112. 路径总和"
subtitle: "判断是否存在根到叶路径，其节点值之和等于目标。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Path Sum","路径总和","112","path-sum","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/path-sum/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断是否存在根到叶路径，其节点值之和等于目标。

[力扣原题与用例](https://leetcode.cn/problems/path-sum/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

递归时从剩余值扣除当前节点，只在没有孩子时判断是否恰好满足。经过内部节点时即使已相等，也不能提前返回成功。

## C++ 实现

```cpp
class Solution {
public:
    bool hasPathSum(TreeNode* root, int targetSum) {
        if (!root) return false;
        const int remaining = targetSum - root->val;
        // 只有叶子代表完整的一条根到叶路径。内节点处即使余数为零也继续。
        if (!root->left && !root->right) return remaining == 0;
        return hasPathSum(root->left,remaining) || hasPathSum(root->right,remaining);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

根 1、左孩子 2 的树不存在和为 1 的根到叶路径，目标为 3 时才成功。
