---
title: "82. 删除排序链表中的重复元素 II"
subtitle: "从排好序的链表中删除所有重复值的整段，只保留原本出现一次的值。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Remove Duplicates from Sorted List II","删除排序链表中的重复元素 II","82","remove-duplicates-from-sorted-list-ii","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

从排好序的链表中删除所有重复值的整段，只保留原本出现一次的值。

[力扣原题与用例](https://leetcode.cn/problems/remove-duplicates-from-sorted-list-ii/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先用一根指针找到同值连续段之后的第一个节点，再根据整段长度决定怎么连。当段里只有一个节点时，把它变成下一个已保留节点。长度大于一时，直接让前驱跨过整段。哨兵让重复段恰好位于表头时也能这么处理。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {
        ListNode stub(0, head);
        ListNode* previous = &stub;
        while (ListNode* first = previous->next) {
            ListNode* end = first->next;
            while (end && end->val == first->val) end = end->next;
            // 只保留长度为一的段。若有第二个重复值，前驱直接接到这段之后。
            if (end == first->next) previous = first;
            else previous->next = end;
        }
        return stub.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,1,2,3,3] 的首尾重复段都应删除，只保留 2。
