---
title: "124. 二叉树中的最大路径和"
subtitle: "求二叉树中任意非空连通路径的最大节点和。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Maximum Path Sum","二叉树中的最大路径和","124","binary-tree-maximum-path-sum","二叉树","Binary trees","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-maximum-path-sum/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求二叉树中任意非空连通路径的最大节点和。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-maximum-path-sum/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

可交给父节点的值只能包括一条向下分支，在当前节点结算的候选则可以合并左右分支。将负贡献截到零，同时仍以真实节点值更新全局答案。

## C++ 实现

```cpp
class Solution {
public:
    int maxPathSum(TreeNode* root) {
        int best = INT_MIN;
        auto gain = [&](auto&& self, TreeNode* node) -> int {
            if (!node) return 0;
            const int left = max(0,self(self,node->left)), right = max(0,self(self,node->right));
            // 在当前节点可结算跨越左右分支的一条路径，负收益分支直接丢弃。
            best = max(best,node->val + left + right);
            // 把贡献交给父节点时只能选一条分支，路径才不会变成岔路。
            return node->val + max(left,right);
        };
        gain(gain,root);
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[-10,9,20,null,null,15,7] 的最优路径走 15→20→7，不经过整棵树的根。
