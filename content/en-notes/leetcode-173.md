---
title: "173. Binary Search Tree Iterator"
subtitle: "Implement an ascending iterator over a binary search tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Search Tree Iterator","二叉搜索树迭代器","173","binary-search-tree-iterator","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-search-tree-iterator/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Implement an ascending iterator over a binary search tree.

[LeetCode problem statement](https://leetcode.com/problems/binary-search-tree-iterator/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Keep the next left spine on a stack. Pop its top and push the left spine of that node's right subtree. Each node is pushed and popped once, giving amortized constant work per step.

## C++ implementation

```cpp
class BSTIterator {
    vector<TreeNode*> pending;
    void descend(TreeNode* node) {
        // Push the left spine so the top is the next unvisited node in inorder.
        while (node) {
            pending.push_back(node);
            node = node->left;
        }
    }
public:
    explicit BSTIterator(TreeNode* root) { descend(root); }

    int next() {
        TreeNode* node = pending.back();
        pending.pop_back();
        // After popping the node, expose the next candidate from its right subtree or a saved ancestor.
        descend(node->right);
        return node->val;
    }

    bool hasNext() { return !pending.empty(); }
};
```

Time **O(h) construction, amortized O(1) next**. Auxiliary space **O(h)**, excluding the returned result. h is the tree height. A single next can push a left spine, but each node is pushed and popped only once overall.

## Walk through a test

Repeated next calls on [2,1,4,null,null,3] return 1,2,3,4.
