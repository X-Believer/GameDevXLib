---
title: "637. 二叉树的层平均值"
subtitle: "求出二叉树从上到下每一层的节点均值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Average of Levels in Binary Tree","二叉树的层平均值","637","average-of-levels-in-binary-tree","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/average-of-levels-in-binary-tree/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/average-of-levels-in-binary-tree.cpp"}]
---

## 题意

求出二叉树从上到下每一层的节点均值。

[力扣原题与用例](https://leetcode.cn/problems/average-of-levels-in-binary-tree/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用 BFS 每轮取完同一深度的节点，累加总和，再除以该层的数量。总和用 64 位整数，额外空间随树的最大宽度增长。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/average-of-levels-in-binary-tree.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
// Space: O(h)

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Solution {
public:
    vector<double> averageOfLevels(TreeNode* root) {
        vector<double> result;
        vector<TreeNode *> q;
        q.emplace_back(root);
        while (!q.empty()) {
            long long sum = 0, count = 0;
            vector<TreeNode *> next_q;
            for (const auto& n : q) {
                sum += n->val;
                ++count;
                if (n->left) {
                    next_q.emplace_back(n->left);
                }
                if (n->right) {
                    next_q.emplace_back(n->right);
                }
            }
            swap(q, next_q);
            result.emplace_back(sum * 1.0 / count);
        }
        return result;
    }
};
```
