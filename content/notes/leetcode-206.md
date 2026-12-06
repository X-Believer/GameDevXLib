---
title: "206. 反转链表"
subtitle: "把单链表原地逆序并返回新表头。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Linked List","反转链表","206","reverse-linked-list","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-linked-list/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

把单链表原地逆序并返回新表头。

[力扣原题与用例](https://leetcode.cn/problems/reverse-linked-list/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

先缓存当前 next，再令当前节点指向已经反转的前缀。前缀头和待处理指针一起前移，当待处理为空时前缀头就是结果。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* previous = nullptr;
        while (head) {
            // 先保住剩余链再反接当前节点，previous 永远是已完成前缀的头。
            ListNode* after = head->next;
            head->next = previous;
            previous = head;
            head = after;
        }
        return previous;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3] 翻转为 [3,2,1]，原头节点 1 成为末尾。
