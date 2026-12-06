---
title: "106. 从中序与后序遍历序列构造二叉树"
subtitle: "由中序与后序遍历重建树。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Construct Binary Tree from Inorder and Postorder Traversal","从中序与后序遍历序列构造二叉树","106","construct-binary-tree-from-inorder-and-postorder-traversal","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

由中序与后序遍历重建树。

[力扣原题与用例](https://leetcode.cn/problems/construct-binary-tree-from-inorder-and-postorder-traversal/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

后序末尾是根。用根劈开中序区间，若从后序末尾往前读，就必须先建右子树，再建左子树。

## C++ 实现

```cpp
class Solution {
public:
    TreeNode* buildTree(vector<int>& inorder, vector<int>& postorder) {
        unordered_map<int,int> position;
        for (int i = 0; i < static_cast<int>(inorder.size()); ++i) position[inorder[i]] = i;
        size_t remaining = postorder.size();
        auto build = [&](auto&& self, int begin, int end) -> TreeNode* {
            if (begin == end) return nullptr;
            const int value = postorder[--remaining];
            const int split = position.at(value);
            auto* root = new TreeNode(value);
            // 倒着消费后序，顺序变成根、右、左，右子树必须先取得自己的根。
            root->right = self(self, split + 1, end);
            root->left = self(self, begin, split);
            return root;
        };
        return build(build,0,inorder.size());
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(n)**，返回结果的空间另计。

## 用例走读

中序 [1,2,3] 和后序 [1,3,2] 应还原为根 2，右孩子 3。
