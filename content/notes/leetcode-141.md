---
title: "141. 环形链表"
subtitle: "判断单链表内是否有环。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle","环形链表","141","linked-list-cycle","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/linked-list-cycle/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

判断单链表内是否有环。

[力扣原题与用例](https://leetcode.cn/problems/linked-list-cycle/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

快指针每次两步，慢指针一步。无环时快指针会碰到空；有环时相对距离每轮改变量为一，最终会在同一节点相遇。

## C++ 实现

```cpp
class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
            // 环内的相对距离每轮变化一格，因此快指针迟早会追上慢指针。
            if (slow == fast) return true;
        }
        return false;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

一个节点的 next 指向自己时，第一次移动之后两指针立即相遇。
