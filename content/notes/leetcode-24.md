---
title: "24. 两两交换链表中的节点"
subtitle: "交换单链表中每一对相邻节点，末尾单个节点保持原位。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Swap Nodes in Pairs","两两交换链表中的节点","24","swap-nodes-in-pairs","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/swap-nodes-in-pairs/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

交换单链表中每一对相邻节点，末尾单个节点保持原位。

[力扣原题与用例](https://leetcode.cn/problems/swap-nodes-in-pairs/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

以哨兵维护上一对的尾部，缓存当前两节点之后的后缀。调整三条连接，把后一个提到前面，再从本对新尾部继续。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy(0, head);
        ListNode* previous = &dummy;
        while (previous->next && previous->next->next) {
            ListNode* first = previous->next;
            ListNode* second = first->next;
            // 先把第一个节点接到剩余后缀，再把第二个插到前面，避免弄丢后缀。
            first->next = second->next;
            second->next = first;
            previous->next = second;
            previous = first;
        }
        // 余下一个节点时不动它到哨兵的现有连接。
        return dummy.next;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3] 只交换前两个节点，尾节点 3 留在原位。
