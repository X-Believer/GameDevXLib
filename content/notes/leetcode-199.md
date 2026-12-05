---
title: "199. 二叉树的右视图"
subtitle: "从二叉树右侧看过去，记录每层最右节点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Right Side View","二叉树的右视图","199","binary-tree-right-side-view","二叉树","Binary trees","二叉树层次遍历","Binary tree BFS","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-right-side-view/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从二叉树右侧看过去，记录每层最右节点。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-right-side-view/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

按层处理时取该层的最右项；若用先右后左的深度遍历，则每次首次到达深度时记录。同一层只有一个输出位置。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
