---
title: "543. Diameter of Binary Tree"
subtitle: "Find the maximum number of edges on a path in a binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Diameter of Binary Tree","二叉树的直径","543","diameter-of-binary-tree","二叉树","Binary trees","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/diameter-of-binary-tree/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/diameter-of-binary-tree.cpp"}]
---

## Problem

Find the maximum number of edges on a path in a binary tree.

[LeetCode problem statement](https://leetcode.com/problems/diameter-of-binary-tree/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Compute heights bottom-up. At each node, the sum of the two child heights gives a path turning there.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/diameter-of-binary-tree.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
// Space: O(h)

/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    int diameterOfBinaryTree(TreeNode* root) {
        return iter_dfs(root);
    }

private:
    int iter_dfs(TreeNode *node) {
        int result = 0;

        vector<function<void()>> stk;
        function<void(TreeNode*, int*)> divide;
        function<void(TreeNode*, shared_ptr<int>&, shared_ptr<int>&, int *)> conquer;
        divide = [&](TreeNode *node, int *ret) {
            if (!node) {
                return;
            }
            auto ret1 = make_shared<int>(), ret2 = make_shared<int>();
            stk.emplace_back(bind(conquer, node, ret1, ret2, ret));
            stk.emplace_back(bind(divide, node->right, ret2.get()));
            stk.emplace_back(bind(divide, node->left, ret1.get()));
        };
        conquer = [&](TreeNode *node, shared_ptr<int> ret1, shared_ptr<int> ret2, int *ret) {
            result = max(result, *ret1 + *ret2);
            *ret = 1 + max(*ret1, *ret2);
        };

        int max_h = 0;
        stk.emplace_back(bind(divide, node, &max_h));
        while (!stk.empty()) {
            auto cb = move(stk.back()); stk.pop_back();
            cb();
        }
        return result;
    }
};
```
