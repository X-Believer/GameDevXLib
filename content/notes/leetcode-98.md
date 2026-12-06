---
title: "98. 验证二叉搜索树"
subtitle: "验证整棵树是否满足严格二叉搜索树条件。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Validate Binary Search Tree","验证二叉搜索树","98","validate-binary-search-tree","二叉树","Binary trees","二叉搜索树","Binary search trees","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/validate-binary-search-tree/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

验证整棵树是否满足严格二叉搜索树条件。

[力扣原题与用例](https://leetcode.cn/problems/validate-binary-search-tree/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每个递归位置都带着祖先限定的开区间。进入左子树时收紧上界，进入右子树时收紧下界，两条边界必须一直传下去。这样即使某个节点满足与父节点的大小关系，只要越过更早的祖先限制，一样会被检出。

## C++ 实现

```cpp
class Solution {
public:
    bool isValidBST(TreeNode* root) {
        auto check = [&](auto&& self, TreeNode* node, long long low, long long high) -> bool {
            if (!node) return true;
            // 上下界来自祖先，节点即使和父节点关系正确，也可能越过更早的一条边界。
            if (node->val <= low || node->val >= high) return false;
            return self(self, node->left, low, node->val) && self(self, node->right, node->val, high);
        };
        // 使用更宽的开区间，允许合法节点本身取 INT_MIN 或 INT_MAX。
        return check(check,root,LLONG_MIN,LLONG_MAX);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[5,1,7,null,null,4,9] 中的 4 小于根 5，却落在其右子树，整棵树应判为非法。
