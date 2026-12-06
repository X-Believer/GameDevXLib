---
title: "19. 删除链表的倒数第 N 个结点"
subtitle: "从单链表删除倒数第 n 个节点并返回表头。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Nth Node From End of List","删除链表的倒数第 N 个结点","19","remove-nth-node-from-end-of-list","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-nth-node-from-end-of-list/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从单链表删除倒数第 n 个节点并返回表头。

[力扣原题与用例](https://leetcode.cn/problems/remove-nth-node-from-end-of-list/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

前指针先走 n 个节点，之后一起走。使用哨兵结点，使后指针最终能停在待删结点的前驱，删除头节点时也走同一条路径。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode sentinel(0, head);
        ListNode* lead = &sentinel;
        ListNode* before = &sentinel;
        for (int i = 0; i < n; ++i) lead = lead->next;
        // 两指针间隔 n 个节点，lead 到尾时 before 正好在待删节点前。
        while (lead->next) {
            lead = lead->next;
            before = before->next;
        }
        // 头节点也有哨兵作为前驱，只需调整同一条 next。
        before->next = before->next->next;
        return sentinel.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

从 [1,2] 删除倒数第二项时，返回的新头节点值为 2。
