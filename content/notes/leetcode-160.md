---
title: "160. 相交链表"
subtitle: "找两条链表首次共享的节点，按节点身份而非数值判断。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Intersection of Two Linked Lists","相交链表","160","intersection-of-two-linked-lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/intersection-of-two-linked-lists/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

找两条链表首次共享的节点，按节点身份而非数值判断。

[力扣原题与用例](https://leetcode.cn/problems/intersection-of-two-linked-lists/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

让两个指针各自走完一条后切到另一条。两者最终都走过相同的总前缀长度，因此能在交点对齐，无交点时都走到空。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
        ListNode* a = headA;
        ListNode* b = headB;
        // 走到空指针才换链。两者各走过 A+B 的总长度，因此会在共同后缀对齐。
        while (a != b) {
            a = a ? a->next : headB;
            b = b ? b->next : headA;
        }
        return a;
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

两条链分别经过一节和两节独立前缀后接到同一个节点，应按指针身份返回该节点。
