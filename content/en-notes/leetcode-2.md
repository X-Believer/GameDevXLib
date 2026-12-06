---
title: "2. Add Two Numbers"
subtitle: "Add two numbers represented by linked lists with least significant digits first."
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Add Two Numbers","两数相加","2","add-two-numbers","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"LeetCode problem statement","url":"https://leetcode.com/problems/add-two-numbers/"},{"label":"LeetCode Hot 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"Top Interview 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## Problem

Add two numbers represented by linked lists with least significant digits first.

[LeetCode problem statement](https://leetcode.com/problems/add-two-numbers/) · [LeetCode Hot 100](https://leetcode.cn/studyplan/top-100-liked/) · [Top Interview 150](https://leetcode.cn/studyplan/top-interview-150/)

## Approach

Take one digit from each list per iteration and treat an exhausted list as zero. Store the sum modulo ten and carry the quotient next. Check for a final carry after both lists end.

## C++ implementation

```cpp
class Solution {
public:
    ListNode* addTwoNumbers(ListNode* first, ListNode* second) {
        ListNode result;
        ListNode* tail = &result;
        int carry = 0;
        // Digits arrive least significant first. A finished list contributes zeros.
        while (first || second || carry) {
            int column = carry;
            if (first) {
                column += first->val;
                first = first->next;
            }
            if (second) {
                column += second->val;
                second = second->next;
            }
            tail->next = new ListNode(column % 10);
            tail = tail->next;
            // Carry may produce one more node after both lists end.
            carry = column / 10;
        }
        return result.next;
    }
};
```

Time **O(m+n)**. Auxiliary space **O(1)**, excluding the returned result.

## Walk through a test

Add [9,9] and [1] in reverse digit order. The final carry must produce [0,0,1].
