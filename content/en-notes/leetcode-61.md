---
title: "61. Rotate List"
subtitle: "Rotate a linked list right by k steps."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate List","旋转链表","61","rotate-list","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/rotate-list/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Rotate a linked list right by k steps.

[LeetCode problem statement](https://leetcode.com/problems/rotate-list/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Measure the length and reduce k modulo it. Link the tail to the head temporarily, locate the new tail, then break the ring so its next node becomes the head.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* rotateRight(ListNode* head, int k) {
        if (!head) return nullptr;
        int length = 1;
        ListNode* tail = head;
        while (tail->next) {
            tail = tail->next;
            ++length;
        }
        const int shift = k % length;
        if (!shift) return head;
        ListNode* newTail = head;
        // After shifting right, the first length-shift nodes become the final segment.
        for (int i = 1; i < length - shift; ++i) newTail = newTail->next;
        ListNode* newHead = newTail->next;
        newTail->next = nullptr;
        tail->next = head;
        return newHead;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Four right rotations of [1,2,3] equal one rotation and produce [3,1,2].
