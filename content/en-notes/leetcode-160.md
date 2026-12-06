---
title: "160. Intersection of Two Linked Lists"
subtitle: "Find the first node shared by two lists, comparing identity rather than values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Intersection of Two Linked Lists","相交链表","160","intersection-of-two-linked-lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/intersection-of-two-linked-lists/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## Problem

Find the first node shared by two lists, comparing identity rather than values.

[LeetCode problem statement](https://leetcode.com/problems/intersection-of-two-linked-lists/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

After reaching the end, switch each pointer to the other list. Their paths then cover equal total lengths before aligning at the intersection or at null.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        ListNode* a = headA;
        ListNode* b = headB;
        // Switch lists only after reaching null. Both pointers cover the combined length and align on a shared tail.
        while (a != b) {
            a = a ? a->next : headB;
            b = b ? b->next : headA;
        }
        return a;
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Two lists with prefixes of different lengths meet at a shared node, which must be returned by identity.
