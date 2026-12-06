---
title: "230. 二叉搜索树中第 K 小的元素"
subtitle: "找二叉搜索树里的第 K 小元素。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Kth Smallest Element in a BST","二叉搜索树中第 K 小的元素","230","kth-smallest-element-in-a-bst","二叉树","Binary trees","二叉搜索树","Binary search trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/kth-smallest-element-in-a-bst/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

找二叉搜索树里的第 K 小元素。

[力扣原题与用例](https://leetcode.cn/problems/kth-smallest-element-in-a-bst/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

中序遍历按值从小到大访问。栈里保留尚未访问的祖先，弹出到第 K 个即可停止。

## C++ 实现

```cpp
class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        vector<TreeNode*> pending;
        while (root || !pending.empty()) {
            while (root) {
                pending.push_back(root);
                root = root->left;
            }
            root = pending.back();
            pending.pop_back();
            // 中序弹栈对应升序名次，每弹出一个节点就消耗一个名次。
            if (--k == 0) return root->val;
            root = root->right;
        }
        return 0;
    }
};
```

时间复杂度为 **O(h+k)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

搜索树 [3,1,4,null,2] 的中序为 1、2、3、4，所以第 2 小是 2。
