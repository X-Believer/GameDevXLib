---
title: "160. Intersection of Two Linked Lists"
subtitle: "Find the first node shared by two lists, comparing identity rather than values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Intersection of Two Linked Lists","相交链表","160","intersection-of-two-linked-lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/intersection-of-two-linked-lists/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/intersection-of-two-linked-lists.cpp"}]
---

## Problem

Find the first node shared by two lists, comparing identity rather than values.

[LeetCode problem statement](https://leetcode.com/problems/intersection-of-two-linked-lists/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

After reaching the end, switch each pointer to the other list. Their paths then cover equal total lengths before aligning at the intersection or at null.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/intersection-of-two-linked-lists.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(m + n)
// Space: O(1)

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {
        ListNode *curA = headA, *curB = headB;
        while (curA != curB) {
            curA = curA ? curA->next : headB;
            curB = curB ? curB->next : headA;
        }
        return curA;
    }
};
```
