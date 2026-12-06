---
title: "142. Linked List Cycle II"
subtitle: "Find the entry of a linked-list cycle, or return null."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle II","环形链表 II","142","linked-list-cycle-ii","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/linked-list-cycle-ii/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the entry of a linked-list cycle, or return null.

[LeetCode problem statement](https://leetcode.com/problems/linked-list-cycle-ii/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

After the slow and fast pointers meet, reset one to the head and move both one step. Their remaining distances to the entry agree modulo cycle length, so the next meeting is the entry.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* detectCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        do {
            if (!fast || !fast->next) return nullptr;
            slow = slow->next;
            fast = fast->next->next;
        } while (slow != fast);
        // The distance difference is a multiple of the cycle length, aligning the meeting point and head modulo the cycle.
        for (ListNode* entry = head; ; entry = entry->next, slow = slow->next)
            if (entry == slow) return entry;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

For 1 to 2 to 3 with 3 linking back to 2, return node 2 even if the first meeting is at 3.
