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

```cpp
class Solution {
public:
    int sumNumbers(TreeNode* root) {
        auto sum = [&](auto&& self, TreeNode* node, int prefix) -> int {
            if (!node) return 0;
            // 往下一层相当于在十进制数末尾补一位。只有到叶子才计入结果。
            const int value = 10 * prefix + node->val;
            if (!node->left && !node->right) return value;
            return self(self,node->left,value) + self(self,node->right,value);
        };
        return sum(sum,root,0);
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

根为 1、孩子为 2 和 3，得到两个数 12、13，总和是 25。
