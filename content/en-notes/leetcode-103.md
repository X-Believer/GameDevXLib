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

```cpp
class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
        vector<vector<int>> result;
        if (!root) return result;
        vector<TreeNode*> layer{root};
        while (!layer.empty()) {
            vector<TreeNode*> next;
            vector<int> values(layer.size());
            for (size_t i = 0; i < layer.size(); ++i) {
                auto* node = layer[i];
                // Reverse where values are written, while collecting the next layer left to right.
                values[result.size() % 2 ? layer.size() - 1 - i : i] = node->val;
                if (node->left) next.push_back(node->left);
                if (node->right) next.push_back(node->right);
            }
            result.push_back(move(values));
            layer = move(next);
        }
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(w)**, excluding the returned result. w is the maximum tree width. Both active layers store node pointers.

## Walk through a test

The second level of [1,2,3,4,5] is written as [3,2]. The third is still [4,5].
