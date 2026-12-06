---
title: "543. 二叉树的直径"
subtitle: "求二叉树上两个节点之间最长路径的边数。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Diameter of Binary Tree","二叉树的直径","543","diameter-of-binary-tree","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/diameter-of-binary-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

求二叉树上两个节点之间最长路径的边数。

[力扣原题与用例](https://leetcode.cn/problems/diameter-of-binary-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

后序求子树高度。最长路径可能在某个节点连接两条子树边，检查所有节点的左右高度之和。

## C++ 实现

```cpp
class Solution {
public:
    int diameterOfBinaryTree(TreeNode* root) {
        int best = 0;
        auto height = [&](auto&& self,TreeNode* node) -> int {
            if (!node) return 0;
            const int left = self(self,node->left), right = self(self,node->right);
            // 子树的高度按节点数计算。把两边连到当前节点时，恰好对应 left+right 条边。
            best = max(best,left+right);
            return 1 + max(left,right);
        };
        height(height,root);
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[1,2,3,4,5] 可走 4→2→1→3，共三条边。
