---
title: "102. Binary Tree Level Order Traversal"
subtitle: "List binary-tree values level by level, left to right."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Level Order Traversal","二叉树的层序遍历","102","binary-tree-level-order-traversal","二叉树","Binary trees","二叉树层次遍历","Binary tree BFS","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-tree-level-order-traversal/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

List binary-tree values level by level, left to right.

[LeetCode problem statement](https://leetcode.com/problems/binary-tree-level-order-traversal/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Take the current queue size as the level boundary. Process exactly that many nodes and enqueue their children for the next round.

## C++ implementation

```cpp
class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if (!root) return {};
        queue<TreeNode*> pending;
        pending.push(root);
        vector<vector<int>> result;
        while (!pending.empty()) {
            // Snapshot the level size so newly enqueued children wait for the next round.
            size_t remaining = pending.size();
            vector<int>& row = result.emplace_back();
            while (remaining--) {
                auto* node = pending.front();
                pending.pop();
                row.push_back(node->val);
                if (node->left) pending.push(node->left);
                if (node->right) pending.push(node->right);
            }
        }
        return result;
    }
};
```

Time **O(n)**. Auxiliary space **O(w)**, excluding the returned result. w is the maximum tree width. The queue may briefly contain portions of adjacent levels.

## Walk through a test

[1,2,3,null,4] yields the three levels [1], [2,3], and [4].
