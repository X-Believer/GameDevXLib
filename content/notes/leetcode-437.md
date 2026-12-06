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

```cpp
class Solution {
public:
    int pathSum(TreeNode* root, int targetSum) {
        unordered_map<long long,int> frequency{{0,1}};
        auto count = [&](auto&& self,TreeNode* node,long long prefix) -> int {
            if (!node) return 0;
            prefix += node->val;
            // 当前前缀减去起点前的前缀等于目标。先查询再记自己，避免把空路径算进去。
            auto earlier = frequency.find(prefix-targetSum);
            int result = earlier == frequency.end() ? 0 : earlier->second;
            ++frequency[prefix];
            result += self(self,node->left,prefix);
            result += self(self,node->right,prefix);
            // 离开节点时撤销记录，使兄弟分支只能看到它们各自的祖先。
            if (--frequency[prefix] == 0) frequency.erase(prefix);
            return result;
        };
        return count(count,root,0);
    }
};
```

时间复杂度为 **O(n)（平均）**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

根和两个孩子都为 0 时，和为零的路径有三个单节点和两条父子路径，共 5 条。
