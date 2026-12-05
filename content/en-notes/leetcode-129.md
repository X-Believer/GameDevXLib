---
title: "129. Sum Root to Leaf Numbers"
subtitle: "Sum the decimal numbers spelled by all root-to-leaf paths."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sum Root to Leaf Numbers","求根节点到叶节点数字之和","129","sum-root-to-leaf-numbers","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sum-root-to-leaf-numbers/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Sum the decimal numbers spelled by all root-to-leaf paths.

[LeetCode problem statement](https://leetcode.com/problems/sum-root-to-leaf-numbers/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Append a digit by multiplying the prefix by ten and adding the node value. Commit a number only at a leaf, and pass the numeric prefix without building strings.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    int sumNumbers(TreeNode* root) {
        auto visit = [&](auto&& self, TreeNode* node, int prefix) -> int {
            if (!node) return 0;
            int value = 10 * prefix + node->val;
            if (!node->left && !node->right) return value;
            return self(self, node->left, value) + self(self, node->right, value);
        };
        return visit(visit, root, 0);
    }
};
```
