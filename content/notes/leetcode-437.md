---
title: "437. 路径总和 III"
subtitle: "统计二叉树中从任意祖先向下、总和等于目标值的路径。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Path Sum III","路径总和 III","437","path-sum-iii","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/path-sum-iii/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

统计二叉树中从任意祖先向下、总和等于目标值的路径。

[力扣原题与用例](https://leetcode.cn/problems/path-sum-iii/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

DFS 维护根到当前节点的前缀和频次。路径差等于目标时计数，离开分支时撤销当前前缀，避免串到兄弟分支。

## C++ 实现

这段 C++ 示例使用力扣提供的函数签名和数据类型。

```cpp
class Solution {
public:
    int pathSum(TreeNode* root, int target) {
        unordered_map<long long, int> prefixCounts{{0, 1}};
        auto visit = [&](auto&& self, TreeNode* node, long long prefix) -> int {
            if (!node) return 0;
            prefix += node->val;
            auto match = prefixCounts.find(prefix - target);
            int count = match == prefixCounts.end() ? 0 : match->second;
            ++prefixCounts[prefix];
            count += self(self, node->left, prefix);
            count += self(self, node->right, prefix);
            if (--prefixCounts[prefix] == 0) prefixCounts.erase(prefix);
            return count;
        };
        return visit(visit, root, 0);
    }
};
```
