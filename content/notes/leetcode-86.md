---
title: "86. 分隔链表"
subtitle: "按枢轴切分链表，较小节点在前，两组之内保持相对顺序。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Partition List","分隔链表","86","partition-list","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/partition-list/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

按枢轴切分链表，较小节点在前，两组之内保持相对顺序。

[力扣原题与用例](https://leetcode.cn/problems/partition-list/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

分别给两组维护尾指针，按遇到的顺序追加，最后连接两条链。收尾时切断后一组尾节点的旧 next，避免旧链回绕。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* partition(ListNode* head, int x) {
        ListNode low, high;
        ListNode* lowTail = &low;
        ListNode* highTail = &high;
        while (head) {
            ListNode* next = head->next;
            // 逐个脱离原链再接到新分组尾部，保留组内遇到的先后顺序。
            head->next = nullptr;
            ListNode*& tail = head->val < x ? lowTail : highTail;
            tail->next = head;
            tail = head;
            head = next;
        }
        lowTail->next = high.next;
        return low.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

以 3 分隔 [1,4,3,2,5,2]，小的一组保持 [1,2,2]，后一组保持 [4,3,5]。
