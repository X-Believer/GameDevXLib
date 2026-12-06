---
title: "637. Average of Levels in Binary Tree"
subtitle: "Average the values at each depth of a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Average of Levels in Binary Tree","二叉树的层平均值","637","average-of-levels-in-binary-tree","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/average-of-levels-in-binary-tree/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Average the values at each depth of a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/average-of-levels-in-binary-tree/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Process one level per breadth-first round, sum its values in a 64-bit integer, and divide by the node count. Auxiliary space is proportional to the maximum level width.

## C++ implementation

```cpp
class Solution {
public:
    vector<double> averageOfLevels(TreeNode* root) {
        vector<double> average;
        if (!root) return average;
        queue<TreeNode*> queue;
        queue.push(root);
        while (!queue.empty()) {
            const size_t width = queue.size();
            long long sum = 0;
            for (size_t i = 0; i < width; ++i) {
                auto* node = queue.front();
                queue.pop();
                // Sum the whole level in 64 bits before dividing in floating point.
                sum += node->val;
                if (node->left) queue.push(node->left);
                if (node->right) queue.push(node->right);
            }
            average.push_back(static_cast<double>(sum)/width);
        }
        return average;
    }
};
```

Time **O(n)**. Auxiliary space **O(w)**, excluding the returned result. w is the tree's maximum level width.

## Walk through a test

[3,9,20] has a fractional second-level average of 14.5.
