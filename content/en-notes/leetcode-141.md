---
title: "141. Linked List Cycle"
subtitle: "Check whether a singly linked list has a cycle."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle","环形链表","141","linked-list-cycle","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/linked-list-cycle/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Check whether a singly linked list has a cycle.

[LeetCode problem statement](https://leetcode.com/problems/linked-list-cycle/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Move one pointer two steps and the other one step. The fast pointer reaches null in an acyclic list. In a cycle their relative offset changes by one until the nodes coincide.

## C++ implementation

```cpp
class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            // Their relative distance changes by one per round inside a cycle, so fast eventually catches slow.
            if (slow == fast) return true;
        }
        return false;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

A node linked to itself makes both pointers meet after their first move.
