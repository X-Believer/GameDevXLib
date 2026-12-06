---
title: "86. Partition List"
subtitle: "Partition a linked list around a pivot while preserving relative order within each side."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition List","分隔链表","86","partition-list","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/partition-list/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Partition a linked list around a pivot while preserving relative order within each side.

[LeetCode problem statement](https://leetcode.com/problems/partition-list/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Append each encountered node to its side's tail, then join the lists. Terminate the second tail so an old next pointer cannot reconnect an earlier node.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* partition(ListNode* head, int x) {
        ListNode low, high;
        ListNode* lowTail = &low;
        ListNode* highTail = &high;
        while (head) {
            ListNode* next = head->next;
            // Detach each node and append it to its group, preserving encounter order.
            head->next = nullptr;
            ListNode*& tail = head->val < x ? lowTail : highTail;
            tail->next = head;
            tail = head;
            head = next;
        }
        lowTail->next = high.next;
        return low.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Partitioning [1,4,3,2,5,2] at 3 keeps [1,2,2] before [4,3,5], preserving both orders.
