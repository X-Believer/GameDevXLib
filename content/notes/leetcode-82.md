---
title: "82. 删除排序链表中的重复元素 II"
subtitle: "从排好序的链表中删除所有重复值的整段，只保留原本出现一次的值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted List II","删除排序链表中的重复元素 II","82","remove-duplicates-from-sorted-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-list-ii.cpp"}]
---

## 题意

从排好序的链表中删除所有重复值的整段，只保留原本出现一次的值。

[力扣原题与用例](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先用指针读完整段相同值，再决定保留一个节点还是直接绕过整段。哨兵统一了第一段重复时的新表头处理。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/remove-duplicates-from-sorted-list-ii.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
