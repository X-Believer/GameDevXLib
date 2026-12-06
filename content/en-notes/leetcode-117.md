---
title: "117. Populating Next Right Pointers in Each Node II"
subtitle: "Connect each node to its next neighbor on the same level in a general binary tree."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Populating Next Right Pointers in Each Node II","填充每个节点的下一个右侧节点指针 II","117","populating-next-right-pointers-in-each-node-ii","二叉树","Binary trees","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Connect each node to its next neighbor on the same level in a general binary tree.

[LeetCode problem statement](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Traverse the current level using its links and use a dummy head and tail to stitch the next level. Skip absent children and terminate the final child's link.

## C++ implementation

```cpp
class Solution {
public:
    Node* connect(Node* root) {
        for (Node* level = root; level;) {
            Node sentinel;
            Node* tail = &sentinel;
            for (Node* n = level; n; n = n->next) {
                // Follow the established links at this level and append existing children in order.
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

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Two grandchildren across missing slots become neighbors in the next chain.
