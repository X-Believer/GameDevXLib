---
title: "234. 回文链表"
subtitle: "判断单链表从两端读出的值是否一致。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Palindrome Linked List","回文链表","234","palindrome-linked-list","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/palindrome-linked-list/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

判断单链表从两端读出的值是否一致。

[力扣原题与用例](https://leetcode.cn/problems/palindrome-linked-list/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

用快慢指针找到前半段的最后一项，再反转它后面的链。对比时从头和反向半链同时向前，奇数长度的中间项自然不参与。比较结束以后，无论结果怎样，都把后半段翻回去接到原来的位置。

## C++ 实现

```cpp
class Solution {
    static ListNode* reverse(ListNode* node) {
        ListNode* previous = nullptr;
        while (node) {
            ListNode* next = node->next;
            node->next = previous;
            previous = node;
            node = next;
        }
        return previous;
    }
public:
    bool isPalindrome(ListNode* head) {
        if (!head || !head->next) return true;
        ListNode* firstTail = head;
        // 奇数长度时 firstTail 留在中央，反转从它后面的节点起步。
        for (ListNode* fast = head; fast->next && fast->next->next; fast = fast->next->next)
            firstTail = firstTail->next;
        ListNode* reversed = reverse(firstTail->next);
        bool matches = true;
        auto* left = head;
        for (auto* right = reversed; right; right = right->next, left = left->next) {
            if (right->val != left->val) matches = false;
        }
        // 比较失败也恢复半链，读完答案还能沿原顺序访问。
        firstTail->next = reverse(reversed);
        return matches;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

[1,2,3,2,1] 跳过中间的 3，比较结果为 true，原链仍保持同样顺序。
