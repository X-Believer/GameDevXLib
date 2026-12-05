---
title: "173. 二叉搜索树迭代器"
subtitle: "为二叉搜索树实现有序迭代器。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Search Tree Iterator","二叉搜索树迭代器","173","binary-search-tree-iterator","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-search-tree-iterator/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/binary-search-tree-iterator.cpp"}]
---

## 题意

为二叉搜索树实现有序迭代器。

[力扣原题与用例](https://leetcode.cn/problems/binary-search-tree-iterator/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

栈保存尚未访问的左链，每次弹出其顶并补入右子树的左链。每个节点各入栈出栈一次，迭代调用的摊还代价为常量。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/binary-search-tree-iterator.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(1), amortized
// Space: O(h)

/**
 * Definition for binary tree
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class BSTIterator {
public:
    BSTIterator(TreeNode* root) {
        traverseLeft(root);
    }

    bool hasNext() {
        return !empty(stk_);
    }

    int next() {
        TreeNode *node = stk_.back(); stk_.pop_back();
        traverseLeft(node->right);
        return node->val;
    }

private:
    void traverseLeft(TreeNode *node) {
        for (; node != nullptr; node = node->left) {
            stk_.emplace_back(node);
        }
    }

    vector<TreeNode *> stk_;
};

/**
 * Your BSTIterator will be called like this:
 * BSTIterator i = BSTIterator(root);
 * while (i.hasNext()) cout << i.next();
 */
```
