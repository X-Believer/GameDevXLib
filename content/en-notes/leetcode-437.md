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

```cpp
class Solution {
public:
    int pathSum(TreeNode* root, int targetSum) {
        unordered_map<long long,int> frequency{{0,1}};
        auto count = [&](auto&& self,TreeNode* node,long long prefix) -> int {
            if (!node) return 0;
            prefix += node->val;
            // Look up the earlier prefix before registering the current one, so empty paths are excluded.
            auto earlier = frequency.find(prefix-targetSum);
            int result = earlier == frequency.end() ? 0 : earlier->second;
            ++frequency[prefix];
            result += self(self,node->left,prefix);
            result += self(self,node->right,prefix);
            // Undo the current prefix on return so sibling branches see only their own ancestors.
            if (--frequency[prefix] == 0) frequency.erase(prefix);
            return result;
        };
        return count(count,root,0);
    }
};
```

Time **O(n) expected**. Auxiliary space **O(h)**, excluding the returned result.

## Walk through a test

A root and two children all equal to 0 give five zero-sum paths: three singletons and two parent-child paths.
