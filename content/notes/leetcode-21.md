---
title: "21. 合并两个有序链表"
subtitle: "把两条升序链表合并为一条升序链表。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Merge Two Sorted Lists","合并两个有序链表","21","merge-two-sorted-lists","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/merge-two-sorted-lists/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

把两条升序链表合并为一条升序链表。

[力扣原题与用例](https://leetcode.cn/problems/merge-two-sorted-lists/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

比较两条链当前的头，摘下较小结点接到结果尾部，推进它所在的链。一条链耗尽后可直接接另一条的剩余部分。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* a, ListNode* b) {
        ListNode dummy;
        ListNode* tail = &dummy;
        while (a && b) {
            // 当前较小的表头就是尚未输出的最小值，直接复用那个节点。
            ListNode*& source = a->val <= b->val ? a : b;
            tail->next = source;
            tail = source;
            source = source->next;
        }
        // 剩余的一段已经有序，可以整体挂到结果后面。
        tail->next = a ? a : b;
        return dummy.next;
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

合并 [1,4] 和 [1,2] 时应保留两个 1，尾部仍是 4。
