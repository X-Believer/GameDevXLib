---
title: "160. 相交链表"
subtitle: "找两条链表首次共享的节点，按节点身份而非数值判断。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Intersection of Two Linked Lists","相交链表","160","intersection-of-two-linked-lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/intersection-of-two-linked-lists/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/intersection-of-two-linked-lists.cpp"}]
---

## 题意

找两条链表首次共享的节点，按节点身份而非数值判断。

[力扣原题与用例](https://leetcode.cn/problems/intersection-of-two-linked-lists/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

让两个指针各自走完一条后切到另一条。两者最终都走过相同的总前缀长度，因此能在交点对齐，无交点时都走到空。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/intersection-of-two-linked-lists.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(m + n)
// Space: O(1)

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode(int x) : val(x), next(NULL) {}
 * };
 */
class Solution {
public:
    ListNode *getIntersectionNode(ListNode *headA, ListNode *headB) {
        ListNode *curA = headA, *curB = headB;
        while (curA != curB) {
            curA = curA ? curA->next : headB;
            curB = curB ? curB->next : headA;
        }
        return curA;
    }
};
```
