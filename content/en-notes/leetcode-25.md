---
title: "25. Reverse Nodes in k-Group"
subtitle: "Reverse a linked list in groups of k and keep a short final group intact."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Nodes in k-Group","K 个一组翻转链表","25","reverse-nodes-in-k-group","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/reverse-nodes-in-k-group/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Reverse a linked list in groups of k and keep a short final group intact.

[LeetCode problem statement](https://leetcode.com/problems/reverse-nodes-in-k-group/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Find the end of a complete group before changing links. Reverse only inside that boundary, then reconnect the old head, now the tail, to the next group.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode dummy(0, head);
        ListNode* before = &dummy;
        while (true) {
            ListNode* last = before;
            // Find a full group before changing pointers so a short tail stays intact.
            for (int i = 0; i < k && last; ++i) last = last->next;
            if (!last) break;
            ListNode* stop = last->next;
            ListNode* current = before->next;
            ListNode* nextHead = stop;
            // Seed reversal with the suffix head so the old first node becomes a connected tail.
            while (current != stop) {
                ListNode* following = current->next;
                current->next = nextHead;
                nextHead = current;
                current = following;
            }
            ListNode* tail = before->next;
            before->next = last;
            before = tail;
        }
        return dummy.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

With k=3, [1,2,3,4,5] reverses only its complete group, producing [3,2,1,4,5].
