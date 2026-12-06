---
title: "199. 二叉树的右视图"
subtitle: "从二叉树右侧看过去，记录每层最右节点。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Right Side View","二叉树的右视图","199","binary-tree-right-side-view","二叉树","Binary trees","二叉树层次遍历","Binary tree BFS","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-right-side-view/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从二叉树右侧看过去，记录每层最右节点。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-right-side-view/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用先右后左的深度遍历。同一深度里，右侧节点会先被访问，第一次抵达该层时就把节点值写入答案。如果右子树没有伸到那么深，之后访问的左子树仍可为那一层补上可见节点。

## C++ 实现

```cpp
class Solution {
public:
    vector<int> rightSideView(TreeNode* root) {
        vector<int> visible;
        auto visit = [&](auto&& self, TreeNode* node, size_t depth) -> void {
            if (!node) return;
            // 先递归右侧。这里首次到达某个深度时，该节点就在该层最右侧。
            if (visible.size() == depth) visible.push_back(node->val);
            self(self,node->right,depth+1);
            self(self,node->left,depth+1);
        };
        visit(visit,root,0);
        return visible;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(h)**，返回结果的空间另计。

## 用例走读

[1,2,3,null,5] 的右边界为 [1,3,5]，第三层来自左子树。
