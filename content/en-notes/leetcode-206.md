---
title: "206. Reverse Linked List"
subtitle: "Reverse a singly linked list in place."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Linked List","反转链表","206","reverse-linked-list","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/reverse-linked-list/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Reverse a singly linked list in place.

[LeetCode problem statement](https://leetcode.com/problems/reverse-linked-list/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Save the current next link before pointing the node at the reversed prefix. Advance both the prefix head and unread pointer. The prefix head is the result when no nodes remain.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* previous = nullptr;
        while (head) {
            // Preserve the unread suffix before rewiring the node. previous stays at the head of the reversed prefix.
            ListNode* after = head->next;
            head->next = previous;
            previous = head;
            head = after;
        }
        return previous;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

[1,2,3] becomes [3,2,1], with the former head as the tail.
