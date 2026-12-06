---
title: "21. Merge Two Sorted Lists"
subtitle: "Merge two sorted linked lists into one sorted list."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Two Sorted Lists","合并两个有序链表","21","merge-two-sorted-lists","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/merge-two-sorted-lists/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Merge two sorted linked lists into one sorted list.

[LeetCode problem statement](https://leetcode.com/problems/merge-two-sorted-lists/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Append the smaller current head and advance only the list it came from. Once one list is exhausted, attach the other list's remaining suffix in one operation.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* a, ListNode* b) {
        ListNode dummy;
        ListNode* tail = &dummy;
        while (a && b) {
            // The smaller head is the least remaining value, so reuse that node.
            ListNode*& source = a->val <= b->val ? a : b;
            tail->next = source;
            tail = source;
            source = source->next;
        }
        // The surviving suffix is already sorted and can be attached in one step.
        tail->next = a ? a : b;
        return dummy.next;
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Merging [1,4] with [1,2] keeps both 1s and ends with 4.
