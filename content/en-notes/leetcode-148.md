---
title: "148. Sort List"
subtitle: "Sort a singly linked list."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort List","排序链表","148","sort-list","链表","Linked lists","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/sort-list/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Sort a singly linked list.

[LeetCode problem statement](https://leetcode.com/problems/sort-list/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Split with fast and slow pointers, sort the sublists, and merge by relinking nodes. The recursive stack is logarithmic; bottom-up merging can remove it.

## C++ implementation

```cpp
class Solution {
    static ListNode* merge(ListNode* first, ListNode* second) {
        ListNode dummy, *tail = &dummy;
        while (first && second) {
            // Append the smaller head and advance its input cursor without copying the node.
            ListNode*& source = first->val <= second->val ? first : second;
            tail->next = source;
            tail = tail->next;
            source = source->next;
        }
        tail->next = first ? first : second;
        return dummy.next;
    }
public:
    ListNode* sortList(ListNode* head) {
        if (!head || !head->next) return head;
        ListNode* middle = head;
        // Start fast at the second node so even a two-node list splits after the first.
        for (ListNode* fast = head->next; fast && fast->next; fast = fast->next->next)
            middle = middle->next;
        ListNode* right = exchange(middle->next,nullptr);
        ListNode* sortedLeft = sortList(head);
        ListNode* sortedRight = sortList(right);
        return merge(sortedLeft,sortedRight);
    }
};
```

Time **O(n log n)**. Auxiliary space **O(log n)**, excluding the returned result.

## Walk through a test

Sort each half of [4,2,1,3] and merge them into [1,2,3,4].
