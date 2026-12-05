---
title: "103. Binary Tree Zigzag Level Order Traversal"
subtitle: "Traverse levels of a binary tree, alternating the output direction."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Zigzag Level Order Traversal","二叉树的锯齿形层序遍历","103","binary-tree-zigzag-level-order-traversal","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Traverse levels of a binary tree, alternating the output direction.

[LeetCode problem statement](https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Use a normal breadth-first queue and choose which end of the level buffer to write from. The direction of output does not disturb how the next level is formed.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
        if (!root) return {};
        queue<TreeNode*> pending;
        pending.push(root);
        vector<vector<int>> levels;
        while (!pending.empty()) {
            int size = pending.size();
            bool reverseOrder = levels.size() % 2;
            vector<int> values(size);
            for (int i = 0; i < size; ++i) {
                auto* node = pending.front();
                pending.pop();
                values[reverseOrder ? size - 1 - i : i] = node->val;
                if (node->left) pending.push(node->left);
                if (node->right) pending.push(node->right);
            }
            levels.push_back(move(values));
        }
        return levels;
    }
};
```
