---
title: "141. Linked List Cycle"
subtitle: "Check whether a singly linked list has a cycle."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle","环形链表","141","linked-list-cycle","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/linked-list-cycle/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/linked-list-cycle.cpp"}]
---

## Problem

Check whether a singly linked list has a cycle.

[LeetCode problem statement](https://leetcode.com/problems/linked-list-cycle/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Move one pointer two steps and the other one step. The fast pointer reaches null in an acyclic list. In a cycle their relative offset changes by one until the nodes coincide.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/linked-list-cycle.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

```cpp
// Time:  O(n)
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
    bool hasCycle(ListNode *head) {
        ListNode *slow = head, *fast = head;

        while (fast && fast->next) {
            slow = slow->next, fast = fast->next->next;
            if (slow == fast) {  // There is a cycle.
                return true;
            }
        }
        return false;  // No cycle.
    }
};
```
