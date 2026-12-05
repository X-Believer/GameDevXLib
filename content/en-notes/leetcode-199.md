---
title: "199. Binary Tree Right Side View"
subtitle: "Return the rightmost visible node at each depth."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Right Side View","二叉树的右视图","199","binary-tree-right-side-view","二叉树","Binary trees","二叉树层次遍历","Binary tree BFS","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/binary-tree-right-side-view/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Return the rightmost visible node at each depth.

[LeetCode problem statement](https://leetcode.com/problems/binary-tree-right-side-view/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Record the rightmost member of each breadth-first level, or use right-first DFS and record only the first visit at each depth.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

```cpp
class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> seen;
        auto visit = [&](auto&& self, TreeNode* node, int depth) -> void {
            if (!node) return;
            if (depth == seen.size()) seen.push_back(node->val);
            self(self, node->right, depth + 1);
            self(self, node->left, depth + 1);
        };
        visit(visit, root, 0);
        return seen;
    }
};
```
