---
title: "142. 环形链表 II"
subtitle: "找链表环的入口，无环则返回空。"
kind: "算法题解"
group: "力扣题单"
status: "题解"
categories: ["algorithms"]
keywords: ["Linked List Cycle II","环形链表 II","142","linked-list-cycle-ii","链表","Linked lists","力扣热题 100","LeetCode Hot 100"]
sources: [{"label":"力扣原题与用例","url":"https://leetcode.cn/problems/linked-list-cycle-ii/"},{"label":"力扣热题 100","url":"https://leetcode.cn/studyplan/top-100-liked/"}]
---

## 题意

找链表环的入口，无环则返回空。

[力扣原题与用例](https://leetcode.cn/problems/linked-list-cycle-ii/) · [力扣热题 100](https://leetcode.cn/studyplan/top-100-liked/)

## 解题思路

快慢第一次相遇后，将一根放回头，两根都每次一步。相遇的路程关系说明它们离入口的剩余距离模环长相同，第二次相遇就是入口。

## C++ 实现

```cpp
class Solution {
public:
    ListNode* detectCycle(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head;
        do {
            if (!fast || !fast->next) return nullptr;
            slow = slow->next;
            fast = fast->next->next;
        } while (slow != fast);
        // 两指针累计步数之差为环长的倍数。相遇点到入口的剩余步数与头到入口同余。
        for (ListNode* entry = head; ; entry = entry->next, slow = slow->next)
            if (entry == slow) return entry;
    }
};
```

时间复杂度为 **O(n)**，额外空间为 **O(1)**，返回结果的空间另计。

## 用例走读

1→2→3 后从 3 接回 2，应返回节点 2，即使第一次相遇发生在 3。
