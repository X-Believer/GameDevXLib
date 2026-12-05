---
title: "437. Path Sum III"
subtitle: "Count downward paths in a binary tree whose sum equals the target."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Path Sum III","路径总和 III","437","path-sum-iii","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/path-sum-iii/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Count downward paths in a binary tree whose sum equals the target.

[LeetCode problem statement](https://leetcode.com/problems/path-sum-iii/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Maintain prefix-sum frequencies along the current DFS path. Count matching differences and undo a prefix when leaving its branch.

## C++ implementation

This C++ example uses the function signature and data types supplied by LeetCode.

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
