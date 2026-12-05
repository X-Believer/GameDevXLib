---
title: "82. Remove Duplicates from Sorted List II"
subtitle: "Delete every run of duplicate values from a sorted linked list, retaining only unique values."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted List II","删除排序链表中的重复元素 II","82","remove-duplicates-from-sorted-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-list-ii.cpp"}]
---

## Problem

Delete every run of duplicate values from a sorted linked list, retaining only unique values.

[LeetCode problem statement](https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Scan a whole equal-valued run before deciding whether to link it or bypass it. A dummy head handles a duplicated first run without a special case.

## C++ implementation

C++ reference implementation by [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-list-ii.cpp), used under the [MIT License](/licenses/LeetCode-Solutions.txt).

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
    ListNode* deleteDuplicates(ListNode* head) {
        ListNode dummy{0};
        auto prev = &dummy;
        while (head) {
            if (head->next && head->next->val == head->val) {
                auto val = head->val;
                while (head && head->val == val) {
                    head = head->next;
                }
                prev->next = head;
            } else {
                prev->next = head;
                prev = head;
                head = head->next;
            }
        }
        return dummy.next;
    }
};
```
