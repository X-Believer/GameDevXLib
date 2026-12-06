---
title: "25. K 个一组翻转链表"
subtitle: "每 k 个节点为一组反转链表，不足 k 的尾组保留。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Reverse Nodes in k-Group","K 个一组翻转链表","25","reverse-nodes-in-k-group","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/reverse-nodes-in-k-group/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

每 k 个节点为一组反转链表，不足 k 的尾组保留。

[力扣原题与用例](https://leetcode.cn/problems/reverse-nodes-in-k-group/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先探明整组的末尾，再在已知边界内逆转指针。反转后原组头成为新组尾，它必须接回下一组的起点。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {
        ListNode dummy(0, head);
        ListNode* before = &dummy;
        while (true) {
            ListNode* last = before;
            // 先找到完整的一组再改指针，尾部长度不足 k 时保持原顺序。
            for (int i = 0; i < k && last; ++i) last = last->next;
            if (!last) break;
            ListNode* stop = last->next;
            ListNode* current = before->next;
            ListNode* nextHead = stop;
            // 从后缀的头开始倒接，原组头会自然变成已接回后缀的新组尾。
            while (current != stop) {
                ListNode* following = current->next;
                current->next = nextHead;
                nextHead = current;
                current = following;
            }
            ListNode* tail = before->next;
            before->next = last;
            before = tail;
        }
        return dummy.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3,4,5] 以 3 为一组，仅调换前三项，结果为 [3,2,1,4,5]。
