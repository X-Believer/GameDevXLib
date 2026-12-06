---
title: "138. 随机链表的复制"
subtitle: "复制链表，链中每个节点还有可指向其他节点的随机指针。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Copy List with Random Pointer","随机链表的复制","138","copy-list-with-random-pointer","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/copy-list-with-random-pointer/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

复制链表，链中每个节点还有可指向其他节点的随机指针。

[力扣原题与用例](https://leetcode.cn/problems/copy-list-with-random-pointer/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

把副本暂时插在原节点后，原 random 目标后面就是副本对应的目标。连接完随机指针后拆成两条链，原链也要恢复。

## C++ 实现

```cpp
class Solution {
public:
    Node* copyRandomList(Node* head) {
        for (Node* current = head; current;) {
            auto* copy = new Node(current->val);
            copy->next = current->next;
            current->next = copy;
            current = copy->next;
        }
        for (Node* current = head; current; current = current->next->next) {
            // 原节点的后继是自己的副本，random 的目标也可沿一步 next 找到对应副本。
            if (current->random) current->next->random = current->random->next;
        }
        Node stub;
        Node* tail = &stub;
        for (Node* current = head; current;) {
            // 拆分时同时修复两条链，原链与副本不再共享 next。
            Node* copy = current->next;
            current->next = copy->next;
            tail->next = copy;
            tail = copy;
            current = current->next;
        }
        return stub.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

a 的 random 指向 b，b 的 random 指向自己。复制链要保留这两个关系，a 的原 next 仍指向 b。
