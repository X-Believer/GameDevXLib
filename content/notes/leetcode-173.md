---
title: "173. 二叉搜索树迭代器"
subtitle: "为二叉搜索树实现有序迭代器。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Search Tree Iterator","二叉搜索树迭代器","173","binary-search-tree-iterator","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-search-tree-iterator/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

为二叉搜索树实现有序迭代器。

[力扣原题与用例](https://leetcode.cn/problems/binary-search-tree-iterator/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

栈保存尚未访问的左链，每次弹出其顶并补入右子树的左链。每个节点各入栈出栈一次，迭代调用的摊还代价为常量。

## C++ 实现

```cpp
class BSTIterator {
    vector<TreeNode*> pending;
    void descend(TreeNode* node) {
        // 将左链压栈，栈顶总是下一次中序访问的最小待处理节点。
        while (node) {
            pending.push_back(node);
            node = node->left;
        }
    }
public:
    explicit BSTIterator(TreeNode* root) { descend(root); }

    int next() {
        TreeNode* node = pending.back();
        pending.pop_back();
        // 当前节点已输出，下一候选来自其右子树的最左分支或栈中的祖先。
        descend(node->right);
        return node->val;
    }

    bool hasNext() { return !pending.empty(); }
};
```

时间复杂度为 **构造 O(h)，next 摊还 O(1)**，额外空间为 **O(h)**，返回结果的空间另计。 h 为树高。虽然单次 next 最多压入一条左链，完整遍历中每个节点仅入栈、出栈各一次。

## 用例走读

对 [2,1,4,null,null,3] 连续调用 next 应依次返回 1、2、3、4。
