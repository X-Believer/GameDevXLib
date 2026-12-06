---
title: "82. Remove Duplicates from Sorted List II"
subtitle: "Delete every run of duplicate values from a sorted linked list, retaining only unique values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted List II","删除排序链表中的重复元素 II","82","remove-duplicates-from-sorted-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Delete every run of duplicate values from a sorted linked list, retaining only unique values.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Find the first node after each equal-value run before rewiring. Keep a single-node run by advancing the retained tail. Bypass a longer run entirely. The sentinel supplies a predecessor for runs at the front.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {
        ListNode stub(0, head);
        ListNode* previous = &stub;
        while (ListNode* first = previous->next) {
            ListNode* end = first->next;
            while (end && end->val == first->val) end = end->next;
            // Keep a run only when its length is one. Otherwise link around the entire run.
            if (end == first->next) previous = first;
            else previous->next = end;
        }
        return stub.next;
    }
};
```

Time **O(n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Remove the duplicated runs at both ends of [1,1,2,3,3], leaving only 2.
