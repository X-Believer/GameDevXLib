---
title: "129. 求根节点到叶节点数字之和"
subtitle: "把每条根到叶路径的数字当十进制数，求所有这些数的和。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sum Root to Leaf Numbers","求根节点到叶节点数字之和","129","sum-root-to-leaf-numbers","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sum-root-to-leaf-numbers/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把每条根到叶路径的数字当十进制数，求所有这些数的和。

[力扣原题与用例](https://leetcode.cn/problems/sum-root-to-leaf-numbers/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每走一层把前缀乘 10 再加节点值，到叶子才提交整条路径。共享前缀可以作为递归参数传下去，无须拼接字符串。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    int sumNumbers(TreeNode* root) {
        auto visit = [&](auto&& self, TreeNode* node, int prefix) -> int {
            if (!node) return 0;
            int value = 10 * prefix + node->val;
            if (!node->left && !node->right) return value;
            return self(self, node->left, value) + self(self, node->right, value);
        };
        return visit(visit, root, 0);
    }
};
```
