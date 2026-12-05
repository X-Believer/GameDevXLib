---
title: "103. 二叉树的锯齿形层序遍历"
subtitle: "逐层遍历二叉树，相邻层交替输出方向。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Zigzag Level Order Traversal","二叉树的锯齿形层序遍历","103","binary-tree-zigzag-level-order-traversal","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

逐层遍历二叉树，相邻层交替输出方向。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

队列的孩子加入顺序保持一致，每层使用正向或倒序写入槽位。这样下一层分组不受当前层展示方向影响。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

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
