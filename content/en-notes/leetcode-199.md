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

Use right-first DFS. The first node encountered at a depth is the rightmost existing node on that level. A deeper left subtree can still supply a visible value where the right side has ended.

## C++ implementation

```cpp
class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> visible;
        auto visit = [&](auto&& self, TreeNode* node, size_t depth) -> void {
            if (!node) return;
            // Visit the right subtree first, making the first node discovered at each depth the rightmost one.
            if (visible.size() == depth) visible.push_back(node->val);
            self(self,node->right,depth+1);
            self(self,node->left,depth+1);
        };
        visit(visit,root,0);
        return visible;
    }
};
```

Time **O(n)**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

[1,2,3,null,5] has right view [1,3,5], with its deepest node in the left subtree.
