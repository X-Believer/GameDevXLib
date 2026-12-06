---
title: "92. Reverse Linked List II"
subtitle: "Reverse only the specified inclusive range of a linked list."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Linked List II","反转链表 II","92","reverse-linked-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/reverse-linked-list-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reverse only the specified inclusive range of a linked list.

[LeetCode problem statement](https://leetcode.com/problems/reverse-linked-list-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Find the predecessor, then move each subsequent node of the range to the front. The original first node becomes the tail and remains connected to the suffix.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) {
        ListNode dummy(0, head);
        ListNode* before = &dummy;
        for (int i = 1; i < left; ++i) before = before->next;
        ListNode* tail = before->next;
        for (int i = left; i < right; ++i) {
            // The original first node stays as the new tail. Move its next node to the front each round.
            ListNode* moving = tail->next;
            tail->next = moving->next;
            moving->next = before->next;
            before->next = moving;
        }
        return dummy.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Reverse positions 2 through 4 of [1,2,3,4,5] to get [1,4,3,2,5].
