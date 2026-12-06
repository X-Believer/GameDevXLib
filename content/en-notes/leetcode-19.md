---
title: "19. Remove Nth Node From End of List"
subtitle: "Remove the n-th node from the end of a singly linked list."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Nth Node From End of List","删除链表的倒数第 N 个结点","19","remove-nth-node-from-end-of-list","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-nth-node-from-end-of-list/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Remove the n-th node from the end of a singly linked list.

[LeetCode problem statement](https://leetcode.com/problems/remove-nth-node-from-end-of-list/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Separate the pointers by n nodes, then advance them together. The dummy node lets the trailing pointer stop at the predecessor even when the head is removed.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode sentinel(0, head);
        ListNode* lead = &sentinel;
        ListNode* before = &sentinel;
        for (int i = 0; i < n; ++i) lead = lead->next;
        // The n-node gap leaves before just ahead of the target when lead reaches the tail.
        while (lead->next) {
            lead = lead->next;
            before = before->next;
        }
        // The sentinel gives even the first node a predecessor to rewire.
        before->next = before->next->next;
        return sentinel.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Removing the second node from the end of [1,2] makes 2 the head.
