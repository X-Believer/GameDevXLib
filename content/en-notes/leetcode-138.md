---
title: "138. Copy List with Random Pointer"
subtitle: "Clone a list with both next and arbitrary random pointers."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Copy List with Random Pointer","随机链表的复制","138","copy-list-with-random-pointer","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/copy-list-with-random-pointer/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Clone a list with both next and arbitrary random pointers.

[LeetCode problem statement](https://leetcode.com/problems/copy-list-with-random-pointer/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Interleave each clone after its original, so an original random target's next link leads to the target clone. Wire them, then separate both lists and restore all original next pointers.

## C++ implementation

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
            // Each original is followed by its clone, so a random target's next points to its copy.
            if (current->random) current->next->random = current->random->next;
        }
        Node stub;
        Node* tail = &stub;
        for (Node* current = head; current;) {
            // Restore the original links while attaching clones to their own chain.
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

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

For a pointing randomly to b and b pointing to itself, preserve both relations in the clone and restore a's original next link.
