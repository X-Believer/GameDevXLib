---
title: "222. 完全二叉树的节点个数"
subtitle: "利用完全二叉树最后一层从左向右填充的性质统计节点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Count Complete Tree Nodes","完全二叉树的节点个数","222","count-complete-tree-nodes","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/count-complete-tree-nodes/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

利用完全二叉树最后一层从左向右填充的性质统计节点。

[力扣原题与用例](https://leetcode.cn/problems/count-complete-tree-nodes/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

比较子树高度可确认一侧是满树，用位运算直接算出这一侧的数量，只进入不确定的一侧。

## C++ 实现

```cpp
class Solution {
    static int leftHeight(TreeNode* node) {
        int height = 0;
        for (; node; node = node->left) ++height;
        return height;
    }
public:
    int countNodes(TreeNode* root) {
        int count = 0;
        while (root) {
            const int left = leftHeight(root->left), right = leftHeight(root->right);
            // 高度相等时左子树已经填满。否则右子树缺少最底层，但以上每层都满。
            if (left == right) {
                count += 1 << left;    // 满子树节点数加当前根，正好是 2^height。
                root = root->right;
            } else {
                count += 1 << right;
                root = root->left;
            }
        }
        return count;
    }
};
```

时间复杂度为 **O(log²(n+1))**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3,4,5,6] 的最底层少最右一个节点，应返回 6。
