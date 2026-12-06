---
title: "103. 二叉树的锯齿形层序遍历"
subtitle: "逐层遍历二叉树，相邻层交替输出方向。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Binary Tree Zigzag Level Order Traversal","二叉树的锯齿形层序遍历","103","binary-tree-zigzag-level-order-traversal","二叉树层次遍历","Binary tree BFS","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

逐层遍历二叉树，相邻层交替输出方向。

[力扣原题与用例](https://leetcode.cn/problems/binary-tree-zigzag-level-order-traversal/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

队列的孩子加入顺序保持一致，每层使用正向或倒序写入槽位。这样下一层分组不受当前层展示方向影响。

## C++ 实现

```cpp
class Solution {
public:
    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {
        vector<vector<int>> result;
        if (!root) return result;
        vector<TreeNode*> layer{root};
        while (!layer.empty()) {
            vector<TreeNode*> next;
            vector<int> values(layer.size());
            for (size_t i = 0; i < layer.size(); ++i) {
                auto* node = layer[i];
                // 只翻转这一层写到结果的位置，下一层的左右遍历顺序保持一致。
                values[result.size() % 2 ? layer.size() - 1 - i : i] = node->val;
                if (node->left) next.push_back(node->left);
                if (node->right) next.push_back(node->right);
            }
            result.push_back(move(values));
            layer = move(next);
        }
        return result;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(w)**，返回结果的空间另计。 w 为树的最大层宽。当前层和待处理层均以节点指针保存。

## 用例走读

[1,2,3,4,5] 的第二层写为 [3,2]，第三层仍写 [4,5]。
