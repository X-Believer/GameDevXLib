---
title: "102. 二叉树的层序遍历"
subtitle: "按从上到下的层输出树值，每层从左到右。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Level Order Traversal","二叉树的层序遍历","102","binary-tree-level-order-traversal","二叉树","Binary trees","二叉树层次遍历","Binary tree BFS","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-level-order-traversal/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

按从上到下的层输出树值，每层从左到右。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-level-order-traversal/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

队列中先保存待访问的一整层，循环开始记录当前长度。处理这些节点时追加孩子，新增项留到下一轮。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        if (!root) return {};
        queue<TreeNode*> pending;
        pending.push(root);
        vector<vector<int>> result;
        while (!pending.empty()) {
            // 每轮固定当前层节点数，后来入队的孩子留到下一层。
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

时间复杂度为 **O(n)**，额外空间为 **O(w)**，返回结果的空间另计。 w 为树的最大层宽。队列同时容纳相邻层的一部分。

## 用例走读

[1,2,3,null,4] 应分成三层 [1]、[2,3] 和 [4]。
