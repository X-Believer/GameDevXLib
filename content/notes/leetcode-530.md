---
title: "530. 二叉搜索树的最小绝对差"
subtitle: "求任意两个不同二叉搜索树节点之间的最小绝对差。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Minimum Absolute Difference in BST","二叉搜索树的最小绝对差","530","minimum-absolute-difference-in-bst","二叉搜索树","Binary search trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/minimum-absolute-difference-in-bst/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

求任意两个不同二叉搜索树节点之间的最小绝对差。

[力扣原题与用例](https://leetcode.cn/problems/minimum-absolute-difference-in-bst/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

中序遍历形成有序序列，最小差必在相邻值之间。只存前一个值和当前最佳答案即可。

## C++ 实现

```cpp
class Solution {
public:
    int getMinimumDifference(TreeNode* root) {
        int best = INT_MAX;
        optional<int> previous;
        auto walk = [&](auto&& self,TreeNode* node) -> void {
            if (!node) return;
            self(self,node->left);
            // 升序中相邻键的差足以覆盖最小差，跨过中间项只会扩大差距。
            if (previous) best = min(best,node->val-*previous);
            previous = node->val;
            self(self,node->right);
        };
        walk(walk,root);
        return best;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

搜索树 [8,3,12,null,7] 的最小差来自 7 和 8，而非两个根孩子。
