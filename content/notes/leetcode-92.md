---
title: "92. 反转链表 II"
subtitle: "只反转链表给定的闭区间。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Linked List II","反转链表 II","92","reverse-linked-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-linked-list-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

只反转链表给定的闭区间。

[力扣原题与用例](https://leetcode.cn/problems/reverse-linked-list-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

定位到区间前驱后固定一根连接，将区间后续节点依次提到最前面。原区间首节点最终是尾部，应继续指向区间之后。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* reverseBetween(ListNode* head, int left, int right) {
        ListNode dummy(0, head);
        ListNode* before = &dummy;
        for (int i = 1; i < left; ++i) before = before->next;
        ListNode* tail = before->next;
        for (int i = left; i < right; ++i) {
            // tail 是区间原来的首节点，始终留作新尾。每轮把它后面一节提到 before 之后。
            ListNode* moving = tail->next;
            tail->next = moving->next;
            moving->next = before->next;
            before->next = moving;
        }
        return dummy.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

将 [1,2,3,4,5] 的第 2 到第 4 项反转，结果为 [1,4,3,2,5]。
