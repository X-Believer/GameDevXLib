---
title: "24. 两两交换链表中的节点"
subtitle: "交换单链表中每一对相邻节点，末尾单个节点保持原位。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Swap Nodes in Pairs","两两交换链表中的节点","24","swap-nodes-in-pairs","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/swap-nodes-in-pairs/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"},{"label":"kamyu104 · C++","url":"https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/swap-nodes-in-pairs.cpp"}]
---

## 题意

交换单链表中每一对相邻节点，末尾单个节点保持原位。

[力扣原题与用例](https://leetcode.cn/problems/swap-nodes-in-pairs/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

以哨兵维护上一对的尾部，缓存当前两节点之后的后缀。调整三条连接，把后一个提到前面，再从本对新尾部继续。

## C++ 实现

C++ 参考实现来自 [kamyu104](https://github.com/kamyu104/LeetCode-Solutions/blob/59c79316b78700350de3f2099f42057a47fe653f/C%2B%2B/swap-nodes-in-pairs.cpp)，按 [MIT 许可](/licenses/LeetCode-Solutions.txt) 使用。

```cpp
// Time:  O(n)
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
    ListNode* swapPairs(ListNode* head) {
        ListNode dummy{0};
        dummy.next = head;
        auto curr = &dummy;
        while (curr->next && curr->next->next) {
            auto next_one = curr->next;
            auto next_two = next_one->next;
            auto next_three = next_two->next;
            curr->next = next_two;
            next_two->next = next_one;
            next_one->next = next_three;
            curr = next_one;
        }
        return dummy.next;
    }
};
```
