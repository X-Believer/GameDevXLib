---
title: "92. 反转链表 II"
subtitle: "只反转链表给定的闭区间。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Linked List II","反转链表 II","92","reverse-linked-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-linked-list-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/reverse-linked-list-ii.cpp"}]
---

## 题意

只反转链表给定的闭区间。

[力扣原题与用例](https://leetcode.cn/problems/reverse-linked-list-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

定位到区间前驱后固定一根连接，将区间后续节点依次提到最前面。原区间首节点最终是尾部，应继续指向区间之后。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/reverse-linked-list-ii.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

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
    ListNode* reverseBetween(ListNode* head, int m, int n) {
        ListNode dummy{0};
        dummy.next = head;

        auto *prev = &dummy;

        for (int i = 0; i < m - 1; ++i) {
            prev = prev->next;
        }

        auto *head2 = prev;

        prev = prev->next;
        auto *cur = prev->next;

        for (int i = m; i < n; ++i) {
            prev->next = cur->next;  // Remove cur from the list.
            cur->next = head2->next; // Add cur to the head.
            head2->next = cur;       // Add cur to the head.
            cur = prev->next;        // Get next cur.
        }

        return dummy.next;
    }
};
```
