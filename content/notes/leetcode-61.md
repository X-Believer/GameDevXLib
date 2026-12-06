---
title: "61. 旋转链表"
subtitle: "将链表向右循环移动 k 步。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Rotate List","旋转链表","61","rotate-list","链表","Linked lists","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/rotate-list/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

将链表向右循环移动 k 步。

[力扣原题与用例](https://leetcode.cn/problems/rotate-list/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

先求长度并取 k 的余数，再把尾部临时连到首节点。找到新尾后断环，让紧随其后的节点成为新头。余数为零时还应正确保留顺序。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* rotateRight(ListNode* head, int k) {
        if (!head) return nullptr;
        int length = 1;
        ListNode* tail = head;
        while (tail->next) {
            tail = tail->next;
            ++length;
        }
        const int shift = k % length;
        if (!shift) return head;
        ListNode* newTail = head;
        // 右移 shift 节后，原链表的前 length-shift 节会变为新链表的末段。
        for (int i = 1; i < length - shift; ++i) newTail = newTail->next;
        ListNode* newHead = newTail->next;
        newTail->next = nullptr;
        tail->next = head;
        return newHead;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3] 右转 4 次等价于右转 1 次，得到 [3,1,2]。
