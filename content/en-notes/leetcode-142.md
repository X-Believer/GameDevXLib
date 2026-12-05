---
title: "142. Linked List Cycle II"
subtitle: "Find the entry of a linked-list cycle, or return null."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle II","环形链表 II","142","linked-list-cycle-ii","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/linked-list-cycle-ii/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/linked-list-cycle-ii.cpp"}]
---

## Problem

Find the entry of a linked-list cycle, or return null.

[LeetCode problem statement](https://leetcode.com/problems/linked-list-cycle-ii/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/)

## Approach

After the slow and fast pointers meet, reset one to the head and move both one step. Their remaining distances to the entry agree modulo cycle length, so the next meeting is the entry.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/linked-list-cycle-ii.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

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
    ListNode *detectCycle(ListNode *head) {
        ListNode *slow = head, *fast = head;

        while (fast && fast->next) {
            slow = slow->next, fast = fast->next->next;
            if (slow == fast) {  // There is a cycle.
                slow = head;
                // Both pointers advance at the same time.
                while (slow != fast) {
                    slow = slow->next, fast = fast->next;
                }
                return slow;  // slow is the begin of cycle.
            }
        }
        return nullptr;  // No cycle.
    }
};
```
