---
title: "117. 填充每个节点的下一个右侧节点指针 II"
subtitle: "给一般二叉树的每个节点设置同层的下一个指针。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Populating Next Right Pointers in Each Node II","填充每个节点的下一个右侧节点指针 II","117","populating-next-right-pointers-in-each-node-ii","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

给一般二叉树的每个节点设置同层的下一个指针。

[力扣原题与用例](https://leetcode.cn/problems/populating-next-right-pointers-in-each-node-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

利用已经接好的本层 next 逐个扫描孩子，用哨兵头尾搭出下一层链。孩子缺失时跳过，最后一个孩子的 next 保持为空。

## C++ 实现

```cpp
class Solution {
public:
    Node* connect(Node* root) {
        for (Node* level = root; level;) {
            Node sentinel;
            Node* tail = &sentinel;
            for (Node* n = level; n; n = n->next) {
                // 本层 next 已经接好。依次接孩子，跨过缺失的槽位。
                for (Node* child : {n->left, n->right}) {
                    if (!child) continue;
                    tail->next = child;
                    tail = child;
                }
            }
            tail->next = nullptr;
            level = sentinel.next;
        }
        return root;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

根的左右孩子各只有一个内侧子节点时，这两个孙节点应由 next 跨过空槽相连。
