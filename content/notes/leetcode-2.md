---
title: "2. 两数相加"
subtitle: "两个链表以个位在前的顺序存储数字，输出相同表示形式的和。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Add Two Numbers","两数相加","2","add-two-numbers","链表","Linked lists","链表","Linked lists","力扣热题 100","LeetCode Hot 100","面试经典 150","Top Interview 150"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/add-two-numbers/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"面试经典 150","url":"https://leetcode.cn/studyplan/top-interview-150/"}]
---

## 题意

两个链表以个位在前的顺序存储数字，输出相同表示形式的和。

[力扣原题与用例](https://leetcode.cn/problems/add-two-numbers/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/) · [面试经典 150](https://leetcode.cn/studyplan/top-interview-150/)

## 解题思路

每轮从两条链各取一位，短的一边当作 0。把和对 10 取余写入结果，整除 10 后的值传给下一轮。两侧都耗尽后，还要检查最后的进位。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* addTwoNumbers(ListNode* first, ListNode* second) {
        ListNode result;
        ListNode* tail = &result;
        int carry = 0;
        // 链表从个位开始。较短的链走空后，其余位按 0 计算。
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
            // 两条输入链都结束后，carry 仍可能让循环再写一位。
            carry = column / 10;
        }
        return result.next;
    }
};
```

时间复杂度为 **O(m+n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

用按低位到高位存放的 [9,9] 和 [1] 相加。末尾的进位要独立生成节点，返回 [0,0,1]。
