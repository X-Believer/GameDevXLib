---
title: "637. 二叉树的层平均值"
subtitle: "求出二叉树从上到下每一层的节点均值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Average of Levels in Binary Tree","二叉树的层平均值","637","average-of-levels-in-binary-tree","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/average-of-levels-in-binary-tree/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求出二叉树从上到下每一层的节点均值。

[力扣原题与用例](https://leetcode.cn/problems/average-of-levels-in-binary-tree/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用 BFS 每轮取完同一深度的节点，累加总和，再除以该层的数量。总和用 64 位整数，额外空间随树的最大宽度增长。

## C++ 实现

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
                // 整层先用 64 位加总，再统一转换成浮点数求平均。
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

时间复杂度为 **O(n)**，额外空间为 **O(w)**，返回结果的空间另计。 w 为二叉树的最大层宽。

## 用例走读

[3,9,20] 的第二层均值为 14.5，应保留小数。
