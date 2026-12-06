---
title: "234. Palindrome Linked List"
subtitle: "Decide whether a singly linked list is palindromic."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Linked List","回文链表","234","palindrome-linked-list","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/palindrome-linked-list/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Decide whether a singly linked list is palindromic.

[LeetCode problem statement](https://leetcode.com/problems/palindrome-linked-list/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

Find the last node of the first half with two pointers and reverse the chain after it. Compare from the head and the reversed half together, skipping an odd-length center naturally. Reverse that half again afterward to restore the original links.

## C++ implementation

```cpp
class Solution {
    static ListNode* reverse(ListNode* node) {
        ListNode* previous = nullptr;
        while (node) {
            ListNode* next = node->next;
            node->next = previous;
            previous = node;
            node = next;
        }
        return previous;
    }
public:
    bool isPalindrome(ListNode* head) {
        if (!head || !head->next) return true;
        ListNode* firstTail = head;
        // For an odd length, firstTail stops at the center and reversal starts after it.
        for (ListNode* fast = head; fast->next && fast->next->next; fast = fast->next->next)
            firstTail = firstTail->next;
        ListNode* reversed = reverse(firstTail->next);
        bool matches = true;
        auto* left = head;
        for (auto* right = reversed; right; right = right->next, left = left->next) {
            if (right->val != left->val) matches = false;
        }
        // Restore the second half even after a mismatch so callers retain the input order.
        firstTail->next = reverse(reversed);
        return matches;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Skip the center of [1,2,3,2,1], report a palindrome, and leave the list in its original order.
