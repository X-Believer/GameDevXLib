---
title: "148. 排序链表"
subtitle: "按升序排列单链表。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Sort List","排序链表","148","sort-list","链表","Linked lists","分治","Divide and conquer","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/sort-list/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

按升序排列单链表。

[力扣原题与用例](https://leetcode.cn/problems/sort-list/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

用快慢指针找中点并断链，递归排好前后两段，再用两路合并连接节点。分治的栈深度是对数级，可继续讨论自底向上的常量额外空间写法。

## C++ 实现

```cpp
class Solution {
    static ListNode* merge(ListNode* first, ListNode* second) {
        ListNode dummy, *tail = &dummy;
        while (first && second) {
            // 取走较小的表头并推进相应输入，节点本身无需复制。
            ListNode*& source = first->val <= second->val ? first : second;
            tail->next = source;
            tail = tail->next;
            source = source->next;
        }
        tail->next = first ? first : second;
        return dummy.next;
    }
public:
    ListNode* sortList(ListNode* head) {
        if (!head || !head->next) return head;
        ListNode* middle = head;
        // 快指针从第二项启程，让两节点链也能从第一个节点之后断开。
        for (ListNode* fast = head->next; fast && fast->next; fast = fast->next->next)
            middle = middle->next;
        ListNode* right = exchange(middle->next,nullptr);
        ListNode* sortedLeft = sortList(head);
        ListNode* sortedRight = sortList(right);
        return merge(sortedLeft,sortedRight);
    }
};
```

时间复杂度为 **O(n log n)**，额外空间为 **O(log n)**，返回结果的空间另计。

## 用例走读

[4,2,1,3] 两半各自排序后合并，得到 [1,2,3,4]。
